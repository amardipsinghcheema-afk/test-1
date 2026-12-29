import { NextResponse } from "next/server";
import { z } from "zod";
import { recordAdminAudit, requireAdminPermission } from "@/lib/auth/adminGuard";
import {
  buildTotpProvisioningUri,
  generateTotpSecret,
  verifyTotpCode,
} from "@/lib/auth/authService";
import { prisma } from "@/lib/prisma";

const twoFactorActionSchema = z.object({
  action: z.enum(["INITIATE", "VERIFY_ENABLE", "DISABLE"]),
  secret: z.string().optional(),
  totpCode: z.string().optional(),
});

/**
 * Optional Two-Factor Authentication (RFC 6238 TOTP) enrollment & management.
 */
export async function POST(request: Request) {
  const guard = await requireAdminPermission("OVERVIEW_VIEW");
  if (!guard.ok) return guard.response;

  try {
    const body = await request.json();
    const parsed = twoFactorActionSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ ok: false, error: "Invalid 2FA payload." }, { status: 400 });
    }

    if (parsed.data.action === "INITIATE") {
      const secret = generateTotpSecret();
      const otpauthUri = buildTotpProvisioningUri(guard.session.email, secret);
      return NextResponse.json({
        ok: true,
        secret,
        otpauthUri,
        note: "Scan or enter this secret in an authenticator app, then submit a 6-digit code with VERIFY_ENABLE.",
      });
    }

    if (parsed.data.action === "VERIFY_ENABLE") {
      if (!parsed.data.secret || !parsed.data.totpCode) {
        return NextResponse.json(
          { ok: false, error: "Secret and 6-digit authenticator code are required." },
          { status: 400 }
        );
      }
      if (!verifyTotpCode(parsed.data.secret, parsed.data.totpCode)) {
        return NextResponse.json(
          { ok: false, error: "Invalid 6-digit verification code." },
          { status: 400 }
        );
      }
      if (process.env.DATABASE_URL) {
        await prisma.administrator.update({
          where: { id: guard.session.sub },
          data: { twoFactorEnabled: true, twoFactorSecret: parsed.data.secret },
        });
        await recordAdminAudit({
          actorId: guard.session.sub,
          action: "ADMIN_2FA_ENABLED",
          entityType: "Administrator",
          entityId: guard.session.sub,
          summary: `Enabled optional TOTP 2FA for ${guard.session.email}.`,
        });
      }
      return NextResponse.json({ ok: true, twoFactorEnabled: true });
    }

    if (process.env.DATABASE_URL) {
      await prisma.administrator.update({
        where: { id: guard.session.sub },
        data: { twoFactorEnabled: false, twoFactorSecret: null },
      });
      await recordAdminAudit({
        actorId: guard.session.sub,
        action: "ADMIN_2FA_DISABLED",
        entityType: "Administrator",
        entityId: guard.session.sub,
        summary: `Disabled optional TOTP 2FA for ${guard.session.email}.`,
      });
    }
    return NextResponse.json({ ok: true, twoFactorEnabled: false });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to update two-factor authentication settings." },
      { status: 500 }
    );
  }
}
