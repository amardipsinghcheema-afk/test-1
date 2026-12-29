"use client";

import { AlertTriangle, Plus, Warehouse } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { Modal } from "@/components/ui/Modal";

export interface InventoryItemRow {
  id: string;
  productId: string;
  productName: string;
  packagingLabel: string;
  quantityOnHand: number;
  lowStockThreshold: number;
  isLowStock: boolean;
  isTrackingEnabled: boolean;
}

export interface InventoryHistoryRow {
  id: string;
  productName: string;
  packagingLabel: string;
  delta: number;
  previousQty: number;
  newQty: number;
  reason: string;
  actorName: string;
  createdAt: string;
}

export function InventoryManagerModule({
  initialItems,
  initialAdjustments,
  products,
}: {
  initialItems: InventoryItemRow[];
  initialAdjustments: InventoryHistoryRow[];
  products: Array<{ id: string; nameEn: string }>;
}) {
  const [openAdjust, setOpenAdjust] = useState(false);
  const [productId, setProductId] = useState(products[0]?.id ?? "");
  const [packagingLabel, setPackagingLabel] = useState("1 Litre Natural Glass");
  const [delta, setDelta] = useState("0");
  const [threshold, setThreshold] = useState("5");
  const [reason, setReason] = useState("");
  const [notice, setNotice] = useState<string | null>(null);

  async function handleAdjust(e: FormEvent) {
    e.preventDefault();
    setNotice(null);
    const res = await fetch("/api/admin/inventory", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        productId,
        packagingLabel,
        delta: Number(delta) || 0,
        lowStockThreshold: Number(threshold) || 5,
        isTrackingEnabled: true,
        reason,
      }),
    });
    const data = await res.json();
    if (!res.ok || !data.ok) {
      setNotice(data.error || "Unable to record stock adjustment.");
      return;
    }
    setOpenAdjust(false);
    setReason("");
    setNotice("Recorded verified manual inventory adjustment.");
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-sm border border-gold/25 bg-charcoal/80 p-4 text-xs">
        <div className="flex items-start gap-2.5 text-ivory-muted">
          <Warehouse className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
          <p>
            Optional internal inventory tracking only. Stock adjustments require a verified reason
            and never infer daily milk yields or enable automated online purchasing.
          </p>
        </div>
        <Button type="button" variant="primary" size="sm" onClick={() => setOpenAdjust(true)}>
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Manual Stock Adjustment</span>
        </Button>
      </div>

      {notice && (
        <div role="status" className="rounded-sm border border-gold/30 bg-gold/10 px-4 py-2.5 text-xs text-ivory">
          {notice}
        </div>
      )}

      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-gold/20 bg-obsidian/70 text-[11px] tracking-[0.12em] text-ivory-subtle uppercase">
                <tr>
                  <th className="px-4 py-3">Dairy Product</th>
                  <th className="px-4 py-3">Packaging Variation</th>
                  <th className="px-4 py-3">Verified On-Hand</th>
                  <th className="px-4 py-3">Low-Stock Alert</th>
                  <th className="px-4 py-3 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gold/10">
                {initialItems.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-10 text-center text-ivory-muted">
                      No verified inventory rows recorded yet. Use Manual Stock Adjustment once
                      PostgreSQL is connected and products are confirmed.
                    </td>
                  </tr>
                ) : (
                  initialItems.map((item) => (
                    <tr key={item.id}>
                      <td className="px-4 py-3 font-medium text-ivory">{item.productName}</td>
                      <td className="px-4 py-3 text-ivory-muted">{item.packagingLabel}</td>
                      <td className="px-4 py-3 font-mono text-ivory">{item.quantityOnHand}</td>
                      <td className="px-4 py-3 text-ivory-subtle">≤ {item.lowStockThreshold}</td>
                      <td className="px-4 py-3 text-right">
                        {item.isLowStock ? (
                          <Badge variant="gold">
                            <AlertTriangle className="mr-1 inline h-3 w-3" />
                            Low Stock
                          </Badge>
                        ) : (
                          <Badge variant="emerald">Available</Badge>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="space-y-3 pt-6">
          <h2 className="font-serif text-lg text-ivory">Stock Adjustment Ledger</h2>
          {initialAdjustments.length === 0 ? (
            <p className="text-xs text-ivory-subtle">
              Every manual stock update is recorded with actor, delta, before/after quantities, and
              verified reason.
            </p>
          ) : (
            <div className="divide-y divide-gold/10 text-xs">
              {initialAdjustments.map((adj) => (
                <div key={adj.id} className="flex flex-wrap items-center justify-between gap-2 py-2.5">
                  <div>
                    <p className="font-medium text-ivory">
                      {adj.productName} ({adj.packagingLabel}) —{" "}
                      <span className="font-mono text-gold">
                        {adj.delta >= 0 ? `+${adj.delta}` : adj.delta}
                      </span>{" "}
                      ({adj.previousQty} → {adj.newQty})
                    </p>
                    <p className="text-[11px] text-ivory-subtle">
                      Reason: {adj.reason} • By {adj.actorName}
                    </p>
                  </div>
                  <span className="font-mono text-[11px] text-ivory-subtle">
                    {adj.createdAt.slice(0, 16).replace("T", " ")}
                  </span>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <Modal
        open={openAdjust}
        onClose={() => setOpenAdjust(false)}
        title="Record Manual Stock Adjustment"
        description="Updates are audited and never trigger public e-commerce or automated orders."
      >
        <form onSubmit={handleAdjust} className="space-y-4">
          <div>
            <label className="mb-1 block text-xs text-ivory-muted">Product</label>
            <select
              value={productId}
              onChange={(e) => setProductId(e.target.value)}
              className="w-full rounded-sm border border-gold/25 bg-obsidian px-3 py-2 text-xs text-ivory"
            >
              {products.length === 0 ? (
                <option value="unlinked">No database products seeded yet</option>
              ) : (
                products.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.nameEn}
                  </option>
                ))
              )}
            </select>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs text-ivory-muted">Packaging Variation</label>
              <input
                type="text"
                required
                value={packagingLabel}
                onChange={(e) => setPackagingLabel(e.target.value)}
                className="w-full rounded-sm border border-gold/25 bg-obsidian px-3 py-2 text-xs text-ivory"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-ivory-muted">Quantity Delta (+/-)</label>
              <input
                type="number"
                required
                value={delta}
                onChange={(e) => setDelta(e.target.value)}
                className="w-full rounded-sm border border-gold/25 bg-obsidian px-3 py-2 text-xs text-ivory"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-ivory-muted">Low-Stock Alert</label>
              <input
                type="number"
                min={0}
                value={threshold}
                onChange={(e) => setThreshold(e.target.value)}
                className="w-full rounded-sm border border-gold/25 bg-obsidian px-3 py-2 text-xs text-ivory"
              />
            </div>
          </div>
          <div>
            <label className="mb-1 block text-xs text-ivory-muted">Verified Adjustment Reason *</label>
            <input
              type="text"
              required
              minLength={3}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="e.g. Morning physical stock count verification"
              className="w-full rounded-sm border border-gold/25 bg-obsidian px-3 py-2 text-xs text-ivory"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="secondary" size="sm" onClick={() => setOpenAdjust(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="sm">
              Record Adjustment
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
