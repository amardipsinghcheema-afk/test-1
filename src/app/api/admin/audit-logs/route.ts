import { NextResponse } from "next/server";
import { requireAdminPermission } from "@/lib/auth/adminGuard";
import { prisma } from "@/lib/prisma";

export async function GET(request: Request) {
  const guard = await requireAdminPermission("AUDIT_VIEW");
  if (!guard.ok) return guard.response;

  const { searchParams } = new URL(request.url);
  const entityType = searchParams.get("entityType") || undefined;
  const action = searchParams.get("action") || undefined;

  if (!process.env.DATABASE_URL) {
    return NextResponse.json({ ok: true, databaseConnected: false, logs: [] });
  }

  try {
    const logs = await prisma.adminAuditLog.findMany({
      where: {
        ...(entityType ? { entityType } : {}),
        ...(action ? { action: { contains: action, mode: "insensitive" } } : {}),
      },
      include: { actor: { select: { fullName: true, email: true } } },
      orderBy: { createdAt: "desc" },
      take: 120,
    });

    return NextResponse.json({
      ok: true,
      databaseConnected: true,
      logs: logs.map((l) => ({
        id: l.id,
        action: l.action,
        entityType: l.entityType,
        entityId: l.entityId,
        summary: l.summary,
        actorName: l.actor?.fullName ?? "System",
        actorEmail: l.actor?.email ?? null,
        createdAt: l.createdAt.toISOString(),
      })),
    });
  } catch {
    return NextResponse.json({ ok: false, error: "Unable to load audit logs." }, { status: 500 });
  }
}
