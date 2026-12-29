import { NextResponse } from "next/server";
import { z } from "zod";
import { recordAdminAudit, requireAdminPermission } from "@/lib/auth/adminGuard";
import { prisma } from "@/lib/prisma";

const bulkLivestockSchema = z.object({
  species: z.enum(["COW", "BUFFALO"]),
  ids: z.array(z.string().min(1)).min(1).max(100),
  operation: z.enum(["PUBLISH", "UNPUBLISH", "FEATURE", "UNFEATURE", "ARCHIVE"]),
});

/**
 * Approved bulk operations for Cow and Buffalo profiles with strict RBAC and audit logging.
 */
export async function POST(request: Request) {
  const guard = await requireAdminPermission("LIVESTOCK_MANAGE");
  if (!guard.ok) return guard.response;

  try {
    const body = await request.json();
    const parsed = bulkLivestockSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid bulk payload." },
        { status: 400 }
      );
    }

    if (!process.env.DATABASE_URL) {
      return NextResponse.json(
        { ok: false, error: "Database connection required for bulk livestock updates." },
        { status: 503 }
      );
    }

    const { species, ids, operation } = parsed.data;
    const now = new Date();
    const updateData =
      operation === "PUBLISH"
        ? { isPublished: true, publishedAt: now, isArchived: false }
        : operation === "UNPUBLISH"
          ? { isPublished: false }
          : operation === "FEATURE"
            ? { isFeatured: true }
            : operation === "UNFEATURE"
              ? { isFeatured: false }
              : { isArchived: true, isPublished: false, archivedAt: now };

    const result =
      species === "COW"
        ? await prisma.cowProfile.updateMany({ where: { id: { in: ids } }, data: updateData })
        : await prisma.buffaloProfile.updateMany({ where: { id: { in: ids } }, data: updateData });

    await recordAdminAudit({
      actorId: guard.session.sub,
      action: `BULK_${operation}_${species}`,
      entityType: species === "COW" ? "CowProfile" : "BuffaloProfile",
      entityId: ids.join(",").slice(0, 120),
      summary: `Executed bulk ${operation} on ${result.count} ${species.toLowerCase()} record(s).`,
      metadata: { count: result.count, operation, species },
    });

    return NextResponse.json({ ok: true, updatedCount: result.count });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to complete bulk livestock operation." },
      { status: 500 }
    );
  }
}
