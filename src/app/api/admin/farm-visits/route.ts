import { NextResponse } from "next/server";
import { requireAdminPermission } from "@/lib/auth/adminGuard";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const guard = await requireAdminPermission("ENQUIRY_MANAGE");
  if (!guard.ok) return guard.response;

  try {
    const visits = await prisma.farmVisitEnquiry.findMany({
      orderBy: { createdAt: "desc" },
      take: 100,
    });
    return NextResponse.json({ ok: true, visits });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Database connection required for farm visit enquiries." },
      { status: 503 }
    );
  }
}
