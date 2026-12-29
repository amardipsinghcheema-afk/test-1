import { NextResponse } from "next/server";
import { getCurrentAdminSession } from "@/lib/auth/session";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const session = await getCurrentAdminSession();
  if (!session) {
    return NextResponse.json(
      { ok: false, error: "Authentication required." },
      { status: 401 }
    );
  }

  let activeSessions: Array<{
    id: string;
    userAgent: string | null;
    ipAddress: string | null;
    createdAt: string;
    expiresAt: string;
    isCurrent: boolean;
  }> = [];

  if (process.env.DATABASE_URL) {
    try {
      const rows = await prisma.adminSessionRecord.findMany({
        where: {
          administratorId: session.sub,
          revokedAt: null,
          expiresAt: { gt: new Date() },
        },
        orderBy: { createdAt: "desc" },
        take: 10,
      });
      activeSessions = rows.map((r) => ({
        id: r.id,
        userAgent: r.userAgent,
        ipAddress: r.ipAddress,
        createdAt: r.createdAt.toISOString(),
        expiresAt: r.expiresAt.toISOString(),
        isCurrent: Boolean(session.jti && r.jti === session.jti),
      }));
    } catch {
      // Fallback empty session list
    }
  }

  return NextResponse.json({
    ok: true,
    session,
    activeSessions,
  });
}
