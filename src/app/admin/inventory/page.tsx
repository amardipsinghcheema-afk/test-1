import type { Metadata } from "next";
import { AdminProtectedLayout } from "@/components/admin/AdminAuthGate";
import {
  InventoryManagerModule,
  type InventoryHistoryRow,
  type InventoryItemRow,
} from "@/components/admin/InventoryManagerModule";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Inventory Foundation", robots: { index: false, follow: false } };

export default async function AdminInventoryPage() {
  let items: InventoryItemRow[] = [];
  let adjustments: InventoryHistoryRow[] = [];
  let products: Array<{ id: string; nameEn: string }> = [];

  if (process.env.DATABASE_URL) {
    try {
      const [dbItems, dbAdj, dbProds] = await Promise.all([
        prisma.productInventory.findMany({
          include: { product: { select: { nameEn: true } } },
          orderBy: { updatedAt: "desc" },
        }),
        prisma.inventoryAdjustment.findMany({
          include: {
            inventory: { include: { product: { select: { nameEn: true } } } },
            actor: { select: { fullName: true } },
          },
          orderBy: { createdAt: "desc" },
          take: 30,
        }),
        prisma.dairyProduct.findMany({
          where: { isArchived: false },
          select: { id: true, nameEn: true },
          orderBy: { nameEn: "asc" },
        }),
      ]);

      items = dbItems.map((i) => ({
        id: i.id,
        productId: i.productId,
        productName: i.product.nameEn,
        packagingLabel: i.packagingLabel,
        quantityOnHand: i.quantityOnHand,
        lowStockThreshold: i.lowStockThreshold,
        isLowStock: i.isTrackingEnabled && i.quantityOnHand <= i.lowStockThreshold,
        isTrackingEnabled: i.isTrackingEnabled,
      }));
      adjustments = dbAdj.map((a) => ({
        id: a.id,
        productName: a.inventory.product.nameEn,
        packagingLabel: a.inventory.packagingLabel,
        delta: a.delta,
        previousQty: a.previousQty,
        newQty: a.newQty,
        reason: a.reason,
        actorName: a.actor?.fullName ?? "Administrator",
        createdAt: a.createdAt.toISOString(),
      }));
      products = dbProds;
    } catch {
      // Actual zero-record fallback
    }
  }

  return (
    <AdminProtectedLayout
      permission="INVENTORY_MANAGE"
      pageTitle="Dairy Product Inventory Foundation"
      pageSubtitle="Optional manual stock counts, low-stock alerts, and audited stock adjustment ledger."
    >
      {() => (
        <InventoryManagerModule
          initialItems={items}
          initialAdjustments={adjustments}
          products={products}
        />
      )}
    </AdminProtectedLayout>
  );
}
