import { NextResponse } from "next/server";
import { z } from "zod";
import { recordAdminAudit, requireAdminPermission } from "@/lib/auth/adminGuard";
import { prisma } from "@/lib/prisma";

const updateMediaSchema = z.object({
  id: z.string().min(1),
  altTextEn: z.string().trim().min(2).max(240),
  altTextPa: z.string().trim().max(240).optional().nullable(),
  captionEn: z.string().trim().max(400).optional().nullable(),
  ownershipSource: z.string().trim().max(240).optional().nullable(),
  isPublished: z.boolean().optional(),
  isFeatured: z.boolean().optional(),
  isArchived: z.boolean().optional(),
});

export async function GET(request: Request) {
  const guard = await requireAdminPermission("MEDIA_MANAGE");
  if (!guard.ok) return guard.response;

  const { searchParams } = new URL(request.url);
  const folder = searchParams.get("folder");

  if (!process.env.DATABASE_URL) {
    return NextResponse.json({
      ok: true,
      databaseConnected: false,
      totalBytes: 0,
      assets: [],
    });
  }

  try {
    const assets = await prisma.mediaAsset.findMany({
      where: {
        isArchived: false,
        ...(folder ? { folder: folder as never } : {}),
      },
      orderBy: { createdAt: "desc" },
      take: 150,
    });
    const totalBytes = assets.reduce((acc, a) => acc + (a.sizeBytes ?? 0), 0);

    return NextResponse.json({
      ok: true,
      databaseConnected: true,
      totalBytes,
      assets,
    });
  } catch {
    return NextResponse.json({ ok: false, error: "Unable to load media library." }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  const guard = await requireAdminPermission("MEDIA_MANAGE");
  if (!guard.ok) return guard.response;

  try {
    const body = await request.json();
    const parsed = updateMediaSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid media update." },
        { status: 400 }
      );
    }

    if (!process.env.DATABASE_URL) {
      return NextResponse.json(
        { ok: false, error: "Database connection required to update media metadata." },
        { status: 503 }
      );
    }

    const updated = await prisma.mediaAsset.update({
      where: { id: parsed.data.id },
      data: {
        altTextEn: parsed.data.altTextEn,
        altTextPa: parsed.data.altTextPa ?? null,
        captionEn: parsed.data.captionEn ?? null,
        ownershipSource: parsed.data.ownershipSource ?? null,
        ...(parsed.data.isPublished !== undefined ? { isPublished: parsed.data.isPublished } : {}),
        ...(parsed.data.isFeatured !== undefined ? { isFeatured: parsed.data.isFeatured } : {}),
        ...(parsed.data.isArchived !== undefined
          ? { isArchived: parsed.data.isArchived, archivedAt: parsed.data.isArchived ? new Date() : null }
          : {}),
      },
    });

    await recordAdminAudit({
      actorId: guard.session.sub,
      action: "MEDIA_METADATA_UPDATED",
      entityType: "MediaAsset",
      entityId: updated.id,
      summary: `Updated media asset "${updated.storageKey}" metadata/publication state.`,
    });

    return NextResponse.json({ ok: true, asset: updated });
  } catch {
    return NextResponse.json({ ok: false, error: "Unable to update media asset." }, { status: 500 });
  }
}
