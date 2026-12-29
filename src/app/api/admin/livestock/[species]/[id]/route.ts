import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { recordAdminAudit, requireAdminPermission } from "@/lib/auth/adminGuard";
import { prisma } from "@/lib/prisma";
import { livestockUpdateSchema } from "@/lib/validation/livestock";

interface RouteContext {
  params: Promise<{ species: string; id: string }>;
}

export async function PATCH(request: Request, context: RouteContext) {
  const guard = await requireAdminPermission("LIVESTOCK_MANAGE");
  if (!guard.ok) return guard.response;

  const { species, id } = await context.params;
  const normalizedSpecies = species.toUpperCase();
  if (normalizedSpecies !== "COW" && normalizedSpecies !== "BUFFALO") {
    return NextResponse.json({ ok: false, error: "Invalid species parameter." }, { status: 400 });
  }

  try {
    const body = await request.json();
    const parsed = livestockUpdateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: "Validation failed.", fieldErrors: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const { mediaAssetIds, ...updates } = parsed.data;
    const now = new Date();
    const lifecycleData = {
      ...(typeof updates.isPublished === "boolean"
        ? { publishedAt: updates.isPublished ? now : null }
        : {}),
      ...(typeof updates.isArchived === "boolean"
        ? { archivedAt: updates.isArchived ? now : null }
        : {}),
    };

    const sanitizedUpdates = {
      ...updates,
      verifiedAttributes:
        updates.verifiedAttributes === null
          ? undefined
          : updates.verifiedAttributes,
      ...lifecycleData,
    };

    if (normalizedSpecies === "COW") {
      const updated = await prisma.cowProfile.update({
        where: { id },
        data: sanitizedUpdates,
      });

      if (mediaAssetIds) {
        await prisma.cowMedia.deleteMany({ where: { cowId: id } });
        if (mediaAssetIds.length > 0) {
          await prisma.cowMedia.createMany({
            data: mediaAssetIds.map((assetId, idx) => ({
              cowId: id,
              mediaAssetId: assetId,
              isPrimary: idx === 0,
              sortOrder: idx,
            })),
          });
        }
      }

      await recordAdminAudit({
        actorId: guard.session.sub,
        action: "UPDATE_COW_PROFILE",
        entityType: "CowProfile",
        entityId: id,
        summary: `Updated cow profile "${updated.nameEn}" (published=${updated.isPublished}, archived=${updated.isArchived})`,
      });

      revalidatePath("/");
      revalidatePath("/cows");
      revalidatePath(`/cows/${updated.slug}`);
      revalidatePath("/livestock");

      return NextResponse.json({ ok: true, animal: updated });
    }

    const updated = await prisma.buffaloProfile.update({
      where: { id },
      data: sanitizedUpdates,
    });

    if (mediaAssetIds) {
      await prisma.buffaloMedia.deleteMany({ where: { buffaloId: id } });
      if (mediaAssetIds.length > 0) {
        await prisma.buffaloMedia.createMany({
          data: mediaAssetIds.map((assetId, idx) => ({
            buffaloId: id,
            mediaAssetId: assetId,
            isPrimary: idx === 0,
            sortOrder: idx,
          })),
        });
      }
    }

    await recordAdminAudit({
      actorId: guard.session.sub,
      action: "UPDATE_BUFFALO_PROFILE",
      entityType: "BuffaloProfile",
      entityId: id,
      summary: `Updated buffalo profile "${updated.nameEn}" (published=${updated.isPublished}, archived=${updated.isArchived})`,
    });

    revalidatePath("/");
    revalidatePath("/buffaloes");
    revalidatePath(`/buffaloes/${updated.slug}`);
    revalidatePath("/livestock");

    return NextResponse.json({ ok: true, animal: updated });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to update livestock profile." },
      { status: 500 }
    );
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  const guard = await requireAdminPermission("LIVESTOCK_MANAGE");
  if (!guard.ok) return guard.response;

  const { species, id } = await context.params;
  const normalizedSpecies = species.toUpperCase();
  if (normalizedSpecies !== "COW" && normalizedSpecies !== "BUFFALO") {
    return NextResponse.json({ ok: false, error: "Invalid species parameter." }, { status: 400 });
  }

  try {
    if (normalizedSpecies === "COW") {
      const archived = await prisma.cowProfile.update({
        where: { id },
        data: { isArchived: true, isPublished: false, archivedAt: new Date() },
      });
      await recordAdminAudit({
        actorId: guard.session.sub,
        action: "ARCHIVE_COW_PROFILE",
        entityType: "CowProfile",
        entityId: id,
        summary: `Archived cow profile "${archived.nameEn}"`,
      });
      revalidatePath("/cows");
      revalidatePath("/livestock");
      return NextResponse.json({ ok: true, archived });
    }

    const archived = await prisma.buffaloProfile.update({
      where: { id },
      data: { isArchived: true, isPublished: false, archivedAt: new Date() },
    });
    await recordAdminAudit({
      actorId: guard.session.sub,
      action: "ARCHIVE_BUFFALO_PROFILE",
      entityType: "BuffaloProfile",
      entityId: id,
      summary: `Archived buffalo profile "${archived.nameEn}"`,
    });
    revalidatePath("/buffaloes");
    revalidatePath("/livestock");
    return NextResponse.json({ ok: true, archived });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to archive livestock profile." },
      { status: 500 }
    );
  }
}
