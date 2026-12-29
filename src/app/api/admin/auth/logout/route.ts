import { NextResponse } from "next/server";
import { recordAdminAudit } from "@/lib/auth/adminGuard";
import { clearAdminSessionCookie, getCurrentAdminSession } from "@/lib/auth/session";
import { prisma } from "@/lib/prisma";

export async function POST() {
  const session = await getCurrentAdminSession();

  if (session && process.env.DATABASE_URL) {
    try {
      if (session.jti) {
        await prisma.adminSessionRecord.updateMany({
          where: { jti: session.jti, revokedAt: null },
          data: { revokedAt: new Date() },
        });
      }
      await recordAdminAudit({
        actorId: session.sub,
        action: "ADMIN_LOGOUT",
        entityType: "Administrator",
        entityId: session.sub,
        summary: `Administrator ${session.email} signed out.`,
      });
    } catch {
      // Proceed to clear cookie even if DB record update fails
    }
  }

  await clearAdminSessionCookie();
  return NextResponse.json({ ok: true, message: "Signed out securely." });
}
