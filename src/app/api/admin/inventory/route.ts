import { NextResponse } from "next/server";
import { z } from "zod";
import { recordAdminAudit, requireAdminPermission } from "@/lib/auth/adminGuard";
import { prisma } from "@/lib/prisma";

const adjustInventorySchema = z.object({
  productId: z.string().min(1),
  packagingLabel: z.string().trim().min(1).max(80).default("Standard"),
  delta: z.number().int().min(-10000).max(10000),
  lowStockThreshold: z.number().int().min(0).max(10000).optional(),
  isTrackingEnabled: z.boolean().optional(),
  reason: z.string().trim().min(3, "Provide a brief verified adjustment reason.").max(240),
});

export async function GET() {
  const guard = await requireAdminPermission("INVENTORY_MANAGE");
  if (!guard.ok) return guard.response;

  if (!process.env.DATABASE_URL) {
    return NextResponse.json({ ok: true, databaseConnected: false, items: [], adjustments: [] });
  }

  try {
    const [items, adjustments] = await Promise.all([
      prisma.productInventory.findMany({
        include: { product: { select: { nameEn: true, slug: true } } },
        orderBy: { updatedAt: "desc" },
      }),
      prisma.inventoryAdjustment.findMany({
        include: {
          inventory: { include: { product: { select: { nameEn: true } } } },
          actor: { select: { fullName: true } },
        },
        orderBy: { createdAt: "desc" },
        take: 40,
      }),
    ]);

    return NextResponse.json({
      ok: true,
      databaseConnected: true,
      items: items.map((item) => ({
        id: item.id,
        productId: item.productId,
        productName: item.product.nameEn,
        packagingLabel: item.packagingLabel,
        quantityOnHand: item.quantityOnHand,
        lowStockThreshold: item.lowStockThreshold,
        isLowStock: item.isTrackingEnabled && item.quantityOnHand <= item.lowStockThreshold,
        isTrackingEnabled: item.isTrackingEnabled,
        updatedAt: item.updatedAt.toISOString(),
      })),
      adjustments: adjustments.map((adj) => ({
        id: adj.id,
        productName: adj.inventory.product.nameEn,
        packagingLabel: adj.inventory.packagingLabel,
        delta: adj.delta,
        previousQty: adj.previousQty,
        newQty: adj.newQty,
        reason: adj.reason,
        actorName: adj.actor?.fullName ?? "Administrator",
        createdAt: adj.createdAt.toISOString(),
      })),
    });
  } catch {
    return NextResponse.json({ ok: false, error: "Unable to load inventory records." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const guard = await requireAdminPermission("INVENTORY_MANAGE");
  if (!guard.ok) return guard.response;

  try {
    const body = await request.json();
    const parsed = adjustInventorySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid inventory adjustment." },
        { status: 400 }
      );
    }

    if (!process.env.DATABASE_URL) {
      return NextResponse.json(
        { ok: false, error: "Database connection required to record inventory adjustments." },
        { status: 503 }
      );
    }

    const existing = await prisma.productInventory.upsert({
      where: {
        productId_packagingLabel: {
          productId: parsed.data.productId,
          packagingLabel: parsed.data.packagingLabel,
        },
      },
      update: {},
      create: {
        productId: parsed.data.productId,
        packagingLabel: parsed.data.packagingLabel,
        quantityOnHand: 0,
        lowStockThreshold: parsed.data.lowStockThreshold ?? 5,
        isTrackingEnabled: parsed.data.isTrackingEnabled ?? true,
      },
    });

    const newQty = Math.max(0, existing.quantityOnHand + parsed.data.delta);
    const [updated] = await prisma.$transaction([
      prisma.productInventory.update({
        where: { id: existing.id },
        data: {
          quantityOnHand: newQty,
          lowStockThreshold: parsed.data.lowStockThreshold ?? existing.lowStockThreshold,
          isTrackingEnabled: parsed.data.isTrackingEnabled ?? existing.isTrackingEnabled,
        },
      }),
      prisma.inventoryAdjustment.create({
        data: {
          inventoryId: existing.id,
          delta: parsed.data.delta,
          previousQty: existing.quantityOnHand,
          newQty,
          reason: parsed.data.reason,
          actorId: guard.session.sub,
        },
      }),
    ]);

    await recordAdminAudit({
      actorId: guard.session.sub,
      action: "INVENTORY_ADJUSTED",
      entityType: "ProductInventory",
      entityId: updated.id,
      summary: `Adjusted inventory (${parsed.data.packagingLabel}) from ${existing.quantityOnHand} to ${newQty}.`,
      metadata: { delta: parsed.data.delta, reason: parsed.data.reason },
    });

    return NextResponse.json({ ok: true, inventory: updated });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to save manual inventory adjustment." },
      { status: 500 }
    );
  }
}
