import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { recordAdminAudit, requireAdminPermission } from "@/lib/auth/adminGuard";
import { prisma } from "@/lib/prisma";
import { dairyProductSchema } from "@/lib/validation/product";

export async function GET(request: Request) {
  const guard = await requireAdminPermission("PRODUCT_MANAGE");
  if (!guard.ok) return guard.response;

  const { searchParams } = new URL(request.url);
  const includeArchived = searchParams.get("includeArchived") === "true";

  try {
    const products = await prisma.dairyProduct.findMany({
      where: includeArchived ? {} : { isArchived: false },
      orderBy: [{ isFeatured: "desc" }, { displayOrder: "asc" }, { createdAt: "desc" }],
      include: {
        category: true,
        availability: true,
        packagingSizes: { orderBy: { displayOrder: "asc" } },
        media: { include: { mediaAsset: true }, orderBy: { sortOrder: "asc" } },
      },
    });

    return NextResponse.json({ ok: true, products });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Database connection required for administrative product management." },
      { status: 503 }
    );
  }
}

export async function POST(request: Request) {
  const guard = await requireAdminPermission("PRODUCT_MANAGE");
  if (!guard.ok) return guard.response;

  try {
    const body = await request.json();
    const parsed = dairyProductSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: "Validation failed.", fieldErrors: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const {
      availabilityStatus,
      availabilityNoteEn,
      availabilityNotePa,
      packagingSizes,
      mediaAssetIds,
      verifiedDetails,
      ...productData
    } = parsed.data;
    const now = new Date();

    const created = await prisma.dairyProduct.create({
      data: {
        ...productData,
        verifiedDetails: verifiedDetails ?? undefined,
        publishedAt: productData.isPublished ? now : null,
        archivedAt: productData.isArchived ? now : null,
        availability: {
          create: {
            status: availabilityStatus,
            noteEn: availabilityNoteEn ?? null,
            notePa: availabilityNotePa ?? null,
          },
        },
        packagingSizes: packagingSizes?.length
          ? {
              create: packagingSizes.map((sz, idx) => ({
                skuCode: sz.skuCode ?? null,
                labelEn: sz.labelEn,
                labelPa: sz.labelPa ?? null,
                sizeValue: sz.sizeValue ?? null,
                measurementUnit: sz.measurementUnit,
                variationType: sz.variationType ?? null,
                price: sz.price ?? null,
                currency: sz.currency,
                isDefault: sz.isDefault,
                isActive: sz.isActive,
                displayOrder: sz.displayOrder ?? idx,
              })),
            }
          : undefined,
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
      include: { availability: true, packagingSizes: true },
    });

    await recordAdminAudit({
      actorId: guard.session.sub,
      action: "CREATE_DAIRY_PRODUCT",
      entityType: "DairyProduct",
      entityId: created.id,
      summary: `Created dairy product "${created.nameEn}" (${created.slug})`,
    });

    revalidatePath("/");
    revalidatePath("/products");

    return NextResponse.json({ ok: true, product: created }, { status: 201 });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to create dairy product. Verify slug uniqueness and database status." },
      { status: 500 }
    );
  }
}
