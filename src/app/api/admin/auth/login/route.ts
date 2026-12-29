import { NextResponse } from "next/server";
import { z } from "zod";
import { recordAdminAudit } from "@/lib/auth/adminGuard";
import { checkAuthRateLimit, resetAuthRateLimit, verifyTotpCode } from "@/lib/auth/authService";
import { verifyPassword } from "@/lib/auth/password";
import { PERMISSION_CODES } from "@/lib/auth/rbac";
import { createAdminSessionToken, setAdminSessionCookie } from "@/lib/auth/session";
import { prisma } from "@/lib/prisma";

const loginSchema = z.object({
  email: z.string().trim().email("Please enter a valid administrator email."),
  password: z.string().min(8, "Password must be at least 8 characters."),
  totpCode: z.string().trim().optional(),
});

export async function POST(request: Request) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "local";

    const body = await request.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid login payload." },
        { status: 400 }
      );
    }

    const emailNormalized = parsed.data.email.toLowerCase();
    const rateKey = `${ip}:${emailNormalized}`;
    const rateCheck = checkAuthRateLimit(rateKey);
    if (!rateCheck.allowed) {
      return NextResponse.json(
        {
          ok: false,
          error: `Too many authentication attempts. Please wait ${rateCheck.retryAfterSec} seconds before retrying.`,
        },
        { status: 429 }
      );
    }

    if (!process.env.AUTH_SESSION_SECRET || process.env.AUTH_SESSION_SECRET.length < 32) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Server authentication secret (AUTH_SESSION_SECRET) is not configured. Configure a 32+ character secret before signing in.",
        },
        { status: 503 }
      );
    }

    // 1. Primary path: PostgreSQL Administrator verification (scrypt + optional TOTP 2FA)
    if (process.env.DATABASE_URL) {
      const admin = await prisma.administrator.findUnique({
        where: { email: emailNormalized },
        include: {
          role: {
            include: {
              permissions: {
                include: { permission: true },
              },
            },
          },
        },
      });

      if (!admin || !admin.isActive) {
        return NextResponse.json(
          { ok: false, error: "Invalid administrator email or password." },
          { status: 401 }
        );
      }

      if (admin.lockedUntil && admin.lockedUntil > new Date()) {
        return NextResponse.json(
          {
            ok: false,
            error: "Account temporarily locked due to repeated failed attempts. Try again later.",
          },
          { status: 423 }
        );
      }

      const validPassword = await verifyPassword(parsed.data.password, admin.passwordHash);
      if (!validPassword) {
        const nextFailed = admin.failedLoginAttempts + 1;
        await prisma.administrator.update({
          where: { id: admin.id },
          data: {
            failedLoginAttempts: nextFailed,
            lockedUntil: nextFailed >= 5 ? new Date(Date.now() + 15 * 60 * 1000) : null,
          },
        });
        return NextResponse.json(
          { ok: false, error: "Invalid administrator email or password." },
          { status: 401 }
        );
      }

      if (admin.twoFactorEnabled && admin.twoFactorSecret) {
        if (!parsed.data.totpCode) {
          return NextResponse.json(
            {
              ok: false,
              requires2FA: true,
              error: "Two-factor authentication code is required for this account.",
            },
            { status: 401 }
          );
        }
        if (!verifyTotpCode(admin.twoFactorSecret, parsed.data.totpCode)) {
          return NextResponse.json(
            { ok: false, requires2FA: true, error: "Invalid two-factor authentication code." },
            { status: 401 }
          );
        }
      }

      const permissions = admin.role.permissions.map((rp) => rp.permission.code);
      const { token, jti, expiresAt } = await createAdminSessionToken({
        sub: admin.id,
        email: admin.email,
        fullName: admin.fullName,
        roleCode: admin.role.code,
        permissions,
      });

      await prisma.$transaction([
        prisma.administrator.update({
          where: { id: admin.id },
          data: { failedLoginAttempts: 0, lockedUntil: null, lastLoginAt: new Date() },
        }),
        prisma.adminSessionRecord.create({
          data: {
            jti,
            administratorId: admin.id,
            userAgent: request.headers.get("user-agent")?.slice(0, 240) ?? null,
            ipAddress: ip,
            expiresAt,
          },
        }),
      ]);

      await setAdminSessionCookie(token);
      resetAuthRateLimit(rateKey);

      await recordAdminAudit({
        actorId: admin.id,
        action: "ADMIN_LOGIN",
        entityType: "Administrator",
        entityId: admin.id,
        summary: `Administrator ${admin.email} signed in (${admin.role.code}).`,
        metadata: { roleCode: admin.role.code, twoFactorUsed: admin.twoFactorEnabled },
      });

      return NextResponse.json({
        ok: true,
        admin: {
          id: admin.id,
          email: admin.email,
          fullName: admin.fullName,
          roleCode: admin.role.code,
          permissions,
        },
      });
    }

    // 2. Non-default, operator-configured scrypt hash fallback for local preview without PostgreSQL
    // Never uses hardcoded or shared default credentials.
    const envEmail = process.env.ADMIN_LOCAL_EMAIL?.trim().toLowerCase();
    const envHash = process.env.ADMIN_LOCAL_PASSWORD_SCRYPT?.trim();
    const envName = process.env.ADMIN_LOCAL_NAME?.trim() || "Farm Owner Administrator";

    if (!envEmail || !envHash) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "PostgreSQL DATABASE_URL is not provisioned. Provision PostgreSQL and run pnpm db:seed with your administrator credentials to sign in.",
        },
        { status: 503 }
      );
    }

    const emailMatches = emailNormalized === envEmail;
    const hashMatches = emailMatches ? await verifyPassword(parsed.data.password, envHash) : false;

    if (!emailMatches || !hashMatches) {
      return NextResponse.json(
        { ok: false, error: "Invalid administrator email or password." },
        { status: 401 }
      );
    }

    const allPermissions = Object.values(PERMISSION_CODES);
    const { token } = await createAdminSessionToken({
      sub: "local-super-admin",
      email: envEmail,
      fullName: envName,
      roleCode: "SUPER_ADMIN",
      permissions: allPermissions,
    });

    await setAdminSessionCookie(token);
    resetAuthRateLimit(rateKey);

    return NextResponse.json({
      ok: true,
      admin: {
        id: "local-super-admin",
        email: envEmail,
        fullName: envName,
        roleCode: "SUPER_ADMIN",
        permissions: allPermissions,
      },
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to process administrator authentication." },
      { status: 500 }
    );
  }
}
