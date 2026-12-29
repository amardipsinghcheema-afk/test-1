import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { recordAdminAudit, requireAdminPermission } from "@/lib/auth/adminGuard";
import { prisma } from "@/lib/prisma";
import { dairyProductUpdateSchema } from "@/lib/validation/product";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function PATCH(request: Request, context: RouteContext) {
  const guard = await requireAdminPermission("PRODUCT_MANAGE");
  if (!guard.ok) return guard.response;

  const { id } = await context.params;

  try {
    const body = await request.json();
    const parsed = dairyProductUpdateSchema.safeParse(body);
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
      ...updates
    } = parsed.data;
    const now = new Date();

    const updated = await prisma.dairyProduct.update({
      where: { id },
      data: {
        ...updates,
        verifiedDetails: verifiedDetails === null ? undefined : verifiedDetails,
        ...(typeof updates.isPublished === "boolean"
          ? { publishedAt: updates.isPublished ? now : null }
          : {}),
        ...(typeof updates.isArchived === "boolean"
          ? { archivedAt: updates.isArchived ? now : null }
          : {}),
      },
    });

    if (availabilityStatus || availabilityNoteEn !== undefined || availabilityNotePa !== undefined) {
      await prisma.productAvailability.upsert({
        where: { productId: id },
        update: {
          ...(availabilityStatus ? { status: availabilityStatus } : {}),
          ...(availabilityNoteEn !== undefined ? { noteEn: availabilityNoteEn } : {}),
          ...(availabilityNotePa !== undefined ? { notePa: availabilityNotePa } : {}),
        },
        create: {
          productId: id,
          status: availabilityStatus || "ON_ENQUIRY",
          noteEn: availabilityNoteEn ?? null,
          notePa: availabilityNotePa ?? null,
        },
      });
    }

    if (packagingSizes) {
      await prisma.productPackagingSize.deleteMany({ where: { productId: id } });
      if (packagingSizes.length > 0) {
        await prisma.productPackagingSize.createMany({
          data: packagingSizes.map((sz, idx) => ({
            productId: id,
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
        });
      }
    }

    if (mediaAssetIds) {
      await prisma.productMedia.deleteMany({ where: { productId: id } });
      if (mediaAssetIds.length > 0) {
        await prisma.productMedia.createMany({
          data: mediaAssetIds.map((assetId, idx) => ({
            productId: id,
            mediaAssetId: assetId,
            isPrimary: idx === 0,
            sortOrder: idx,
          })),
        });
      }
    }

    await recordAdminAudit({
      actorId: guard.session.sub,
      action: "UPDATE_DAIRY_PRODUCT",
      entityType: "DairyProduct",
      entityId: id,
      summary: `Updated dairy product "${updated.nameEn}" (published=${updated.isPublished}, archived=${updated.isArchived})`,
    });

    revalidatePath("/");
    revalidatePath("/products");
    revalidatePath(`/products/${updated.slug}`);

    return NextResponse.json({ ok: true, product: updated });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to update dairy product." },
      { status: 500 }
    );
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  const guard = await requireAdminPermission("PRODUCT_MANAGE");
  if (!guard.ok) return guard.response;

  const { id } = await context.params;
  try {
    const archived = await prisma.dairyProduct.update({
      where: { id },
      data: { isArchived: true, isPublished: false, archivedAt: new Date() },
    });

    await recordAdminAudit({
      actorId: guard.session.sub,
      action: "ARCHIVE_DAIRY_PRODUCT",
      entityType: "DairyProduct",
      entityId: id,
      summary: `Archived dairy product "${archived.nameEn}"`,
    });

    revalidatePath("/");
    revalidatePath("/products");

    return NextResponse.json({ ok: true, archived });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to archive dairy product." },
      { status: 500 }
    );
  }
}
