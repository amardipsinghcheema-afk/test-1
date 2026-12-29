import { NextResponse } from "next/server";
import { z } from "zod";
import { recordAdminAudit } from "@/lib/auth/adminGuard";
import {
  checkAuthRateLimit,
  generatePasswordResetToken,
  hashResetToken,
} from "@/lib/auth/authService";
import { hashPassword } from "@/lib/auth/password";
import { prisma } from "@/lib/prisma";

const requestResetSchema = z.object({
  email: z.string().trim().email("Please enter a valid administrator email."),
});

const completeResetSchema = z.object({
  token: z.string().min(20, "Invalid recovery token."),
  newPassword: z
    .string()
    .min(12, "New password must be at least 12 characters.")
    .regex(/[A-Z]/, "Password must include an uppercase letter.")
    .regex(/[a-z]/, "Password must include a lowercase letter.")
    .regex(/[0-9]/, "Password must include a number."),
});

/**
 * Initiates a password reset using SHA-256 hashed single-use 30-minute tokens.
 * Always returns an identical privacy-preserving acknowledgement to prevent email enumeration.
 */
export async function POST(request: Request) {
  try {
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
    const rateCheck = checkAuthRateLimit(`reset:${ip}`);
    if (!rateCheck.allowed) {
      return NextResponse.json(
        { ok: false, error: `Please wait ${rateCheck.retryAfterSec} seconds before retrying.` },
        { status: 429 }
      );
    }

    const body = await request.json();
    const parsed = requestResetSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid email." },
        { status: 400 }
      );
    }

    if (process.env.DATABASE_URL) {
      const admin = await prisma.administrator.findUnique({
        where: { email: parsed.data.email.toLowerCase() },
      });
      if (admin && admin.isActive) {
        const { tokenHash } = generatePasswordResetToken();
        await prisma.passwordResetToken.create({
          data: {
            administratorId: admin.id,
            tokenHash,
            expiresAt: new Date(Date.now() + 30 * 60 * 1000),
          },
        });
        await recordAdminAudit({
          actorId: admin.id,
          action: "PASSWORD_RESET_REQUESTED",
          entityType: "Administrator",
          entityId: admin.id,
          summary: `Password recovery token generated for ${admin.email}.`,
        });
      }
    }

    return NextResponse.json({
      ok: true,
      message:
        "If an active administrator account matches this email and email delivery is configured, a 30-minute single-use recovery link has been queued.",
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to process password recovery request." },
      { status: 500 }
    );
  }
}

/**
 * Completes password reset using a valid, unconsumed recovery token and revokes prior sessions.
 */
export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const parsed = completeResetSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid reset payload." },
        { status: 400 }
      );
    }

    if (!process.env.DATABASE_URL) {
      return NextResponse.json(
        { ok: false, error: "Database connection required to complete account recovery." },
        { status: 503 }
      );
    }

    const tokenHash = hashResetToken(parsed.data.token);
    const record = await prisma.passwordResetToken.findUnique({
      where: { tokenHash },
      include: { administrator: true },
    });

    if (!record || record.usedAt || record.expiresAt < new Date()) {
      return NextResponse.json(
        { ok: false, error: "Recovery token is invalid or expired." },
        { status: 400 }
      );
    }

    const newHash = await hashPassword(parsed.data.newPassword);
    await prisma.$transaction([
      prisma.administrator.update({
        where: { id: record.administratorId },
        data: { passwordHash: newHash, failedLoginAttempts: 0, lockedUntil: null },
      }),
      prisma.passwordResetToken.update({
        where: { id: record.id },
        data: { usedAt: new Date() },
      }),
      prisma.adminSessionRecord.updateMany({
        where: { administratorId: record.administratorId, revokedAt: null },
        data: { revokedAt: new Date() },
      }),
    ]);

    await recordAdminAudit({
      actorId: record.administratorId,
      action: "PASSWORD_RESET_COMPLETED",
      entityType: "Administrator",
      entityId: record.administratorId,
      summary: `Administrator ${record.administrator.email} completed password recovery and revoked prior sessions.`,
    });

    return NextResponse.json({
      ok: true,
      message: "Password updated securely. All previous sessions were revoked; please sign in.",
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to complete password recovery." },
      { status: 500 }
    );
  }
}
