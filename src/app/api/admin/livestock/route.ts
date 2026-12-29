import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { recordAdminAudit, requireAdminPermission } from "@/lib/auth/adminGuard";
import { prisma } from "@/lib/prisma";
import { livestockProfileSchema } from "@/lib/validation/livestock";

export async function GET(request: Request) {
  const guard = await requireAdminPermission("LIVESTOCK_MANAGE");
  if (!guard.ok) return guard.response;

  const { searchParams } = new URL(request.url);
  const includeArchived = searchParams.get("includeArchived") === "true";

  try {
    const whereClause = includeArchived ? {} : { isArchived: false };
    const [cows, buffaloes] = await Promise.all([
      prisma.cowProfile.findMany({
        where: whereClause,
        orderBy: [{ isFeatured: "desc" }, { createdAt: "desc" }],
        include: { breed: true, media: { include: { mediaAsset: true } } },
      }),
      prisma.buffaloProfile.findMany({
        where: whereClause,
        orderBy: [{ isFeatured: "desc" }, { createdAt: "desc" }],
        include: { breed: true, media: { include: { mediaAsset: true } } },
      }),
    ]);

    return NextResponse.json({ ok: true, cows, buffaloes });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Database connection required for administrative livestock queries." },
      { status: 503 }
    );
  }
}

export async function POST(request: Request) {
  const guard = await requireAdminPermission("LIVESTOCK_MANAGE");
  if (!guard.ok) return guard.response;

  try {
    const body = await request.json();
    const parsed = livestockProfileSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: "Validation failed.", fieldErrors: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const { species, mediaAssetIds, ...data } = parsed.data;
    const now = new Date();

    if (species === "COW") {
      const created = await prisma.cowProfile.create({
        data: {
          slug: data.slug,
          nameEn: data.nameEn,
          namePa: data.namePa ?? null,
          tagCode: data.tagCode ?? null,
          breedId: data.breedId ?? null,
          ageLabelEn: data.ageLabelEn ?? null,
          ageLabelPa: data.ageLabelPa ?? null,
          verifiedSummaryEn: data.verifiedSummaryEn ?? null,
          verifiedSummaryPa: data.verifiedSummaryPa ?? null,
          generalCharacteristicsEn: data.generalCharacteristicsEn ?? null,
          generalCharacteristicsPa: data.generalCharacteristicsPa ?? null,
          publicFarmNotesEn: data.publicFarmNotesEn ?? null,
          publicFarmNotesPa: data.publicFarmNotesPa ?? null,
          verifiedAttributes: data.verifiedAttributes ?? undefined,
          isFeatured: data.isFeatured,
          isPublished: data.isPublished,
          isArchived: data.isArchived,
          publishedAt: data.isPublished ? now : null,
          archivedAt: data.isArchived ? now : null,
          displayOrder: data.displayOrder,
          media: mediaAssetIds?.length
            ? {
                create: mediaAssetIds.map((assetId, idx) => ({
                  mediaAssetId: assetId,
                  isPrimary: idx === 0,
                  sortOrder: idx,
                })),
              }
            : undefined,
        },
      });

      await recordAdminAudit({
        actorId: guard.session.sub,
        action: "CREATE_COW_PROFILE",
        entityType: "CowProfile",
        entityId: created.id,
        summary: `Created cow profile "${created.nameEn}" (${created.slug})`,
      });

      revalidatePath("/");
      revalidatePath("/cows");
      revalidatePath("/livestock");

      return NextResponse.json({ ok: true, animal: created }, { status: 201 });
    }

    const created = await prisma.buffaloProfile.create({
      data: {
        slug: data.slug,
        nameEn: data.nameEn,
        namePa: data.namePa ?? null,
        tagCode: data.tagCode ?? null,
        breedId: data.breedId ?? null,
        ageLabelEn: data.ageLabelEn ?? null,
        ageLabelPa: data.ageLabelPa ?? null,
        verifiedSummaryEn: data.verifiedSummaryEn ?? null,
        verifiedSummaryPa: data.verifiedSummaryPa ?? null,
        generalCharacteristicsEn: data.generalCharacteristicsEn ?? null,
        generalCharacteristicsPa: data.generalCharacteristicsPa ?? null,
        publicFarmNotesEn: data.publicFarmNotesEn ?? null,
        publicFarmNotesPa: data.publicFarmNotesPa ?? null,
        verifiedAttributes: data.verifiedAttributes ?? undefined,
        isFeatured: data.isFeatured,
        isPublished: data.isPublished,
        isArchived: data.isArchived,
        publishedAt: data.isPublished ? now : null,
        archivedAt: data.isArchived ? now : null,
        displayOrder: data.displayOrder,
        media: mediaAssetIds?.length
          ? {
              create: mediaAssetIds.map((assetId, idx) => ({
                mediaAssetId: assetId,
                isPrimary: idx === 0,
                sortOrder: idx,
              })),
            }
          : undefined,
      },
    });

    await recordAdminAudit({
      actorId: guard.session.sub,
      action: "CREATE_BUFFALO_PROFILE",
      entityType: "BuffaloProfile",
      entityId: created.id,
      summary: `Created buffalo profile "${created.nameEn}" (${created.slug})`,
    });

    revalidatePath("/");
    revalidatePath("/buffaloes");
    revalidatePath("/livestock");

    return NextResponse.json({ ok: true, animal: created }, { status: 201 });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to create livestock profile. Verify slug uniqueness and database connection." },
      { status: 500 }
    );
  }
}
