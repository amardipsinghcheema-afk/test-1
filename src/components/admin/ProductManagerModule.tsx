"use client";

import { Plus, Search } from "lucide-react";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { Modal } from "@/components/ui/Modal";

export interface AdminProductRow {
  id: string;
  slug: string;
  nameEn: string;
  namePa: string | null;
  categoryName: string;
  packagingType: string;
  availabilityStatus: string;
  variationsCount: number;
  priceDisplay: string;
  isFeatured: boolean;
  isPublished: boolean;
}

export function ProductManagerModule({
  initialProducts,
  categories,
}: {
  initialProducts: AdminProductRow[];
  categories: Array<{ id: string; nameEn: string }>;
}) {
  const [products, setProducts] = useState(initialProducts);
  const [search, setSearch] = useState("");
  const [openCreate, setOpenCreate] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const [nameEn, setNameEn] = useState("");
  const [namePa, setNamePa] = useState("");
  const [categoryId, setCategoryId] = useState(categories[0]?.id ?? "");
  const [packagingConceptType, setPackagingConceptType] = useState("GLASS_BOTTLE");
  const [availabilityStatus, setAvailabilityStatus] = useState("ON_ENQUIRY");
  const [shortSummaryEn, setShortSummaryEn] = useState("");
  const [isPublished, setIsPublished] = useState(false);

  const filtered = products.filter((p) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return `${p.nameEn} ${p.categoryName} ${p.availabilityStatus}`.toLowerCase().includes(q);
  });

  async function handleCreateProduct(e: FormEvent) {
    e.preventDefault();
    setFeedback(null);
    const slug = `${nameEn.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;
    const res = await fetch("/api/admin/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        slug,
        categoryId,
        nameEn,
        namePa: namePa || undefined,
        shortSummaryEn: shortSummaryEn || undefined,
        packagingConceptType,
        availabilityStatus,
        isPublished,
      }),
    });
    const data = await res.json();
    if (!res.ok || !data.ok) {
      setFeedback(data.error || "Unable to save dairy product.");
      return;
    }
    setProducts((prev) => [
      {
        id: data.product?.id ?? slug,
        slug,
        nameEn,
        namePa: namePa || null,
        categoryName: categories.find((c) => c.id === categoryId)?.nameEn ?? "Dairy",
        packagingType: packagingConceptType,
        availabilityStatus,
        variationsCount: 0,
        priceDisplay: "Confirmed on enquiry",
        isFeatured: false,
        isPublished,
      },
      ...prev,
    ]);
    setOpenCreate(false);
    setNameEn("");
    setNamePa("");
    setShortSummaryEn("");
    setFeedback(`Saved dairy product "${nameEn}".`);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-ivory-subtle" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search milk, paneer, curd, desi ghee..."
            className="w-72 rounded-sm border border-gold/25 bg-charcoal py-2 pr-3 pl-9 text-xs text-ivory placeholder:text-ivory-subtle focus:border-gold focus:outline-none"
          />
        </div>
        <div className="flex items-center gap-2">
          <Link href="/admin/packaging">
            <Button type="button" variant="secondary" size="sm">
              3D &amp; Packaging Studio
            </Button>
          </Link>
          <Button type="button" variant="primary" size="sm" onClick={() => setOpenCreate(true)}>
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Add Dairy Product</span>
          </Button>
        </div>
      </div>

      {feedback && (
        <div role="status" className="rounded-sm border border-gold/30 bg-gold/10 px-4 py-2.5 text-xs text-ivory">
          {feedback}
        </div>
      )}

      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-gold/20 bg-obsidian/70 text-[11px] tracking-[0.12em] text-ivory-subtle uppercase">
                <tr>
                  <th className="px-4 py-3">Product (EN / PA)</th>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3">Packaging Model</th>
                  <th className="px-4 py-3">Verified Price</th>
                  <th className="px-4 py-3">Availability</th>
                  <th className="px-4 py-3 text-right">Publication</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gold/10">
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-12 text-center text-ivory-muted">
                      No database product records yet. Publish only owner-confirmed dairy products
                      without inventing prices, nutrition figures, or certifications.
                    </td>
                  </tr>
                ) : (
                  filtered.map((p) => (
                    <tr key={p.id} className="hover:bg-charcoal-light/40">
                      <td className="px-4 py-3">
                        <p className="font-medium text-ivory">{p.nameEn}</p>
                        {p.namePa && <p className="text-[11px] text-ivory-subtle">{p.namePa}</p>}
                      </td>
                      <td className="px-4 py-3 text-ivory-muted">{p.categoryName}</td>
                      <td className="px-4 py-3 font-mono text-[11px] text-gold">{p.packagingType}</td>
                      <td className="px-4 py-3 text-ivory-muted">{p.priceDisplay}</td>
                      <td className="px-4 py-3">
                        <Badge variant={p.availabilityStatus === "AVAILABLE" ? "emerald" : "gold"}>
                          {p.availabilityStatus.replace(/_/g, " ")}
                        </Badge>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <Badge variant={p.isPublished ? "emerald" : "neutral"} showDot>
                          {p.isPublished ? "Published" : "Draft"}
                        </Badge>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <Modal
        open={openCreate}
        onClose={() => setOpenCreate(false)}
        title="Add Confirmed Dairy Product"
        description="Leave pricing unset until explicitly supplied by the farm owner. Zero fabricated nutritional claims."
      >
        <form onSubmit={handleCreateProduct} className="space-y-4">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs text-ivory-muted">Product Name (EN) *</label>
              <input
                type="text"
                required
                value={nameEn}
                onChange={(e) => setNameEn(e.target.value)}
                placeholder="e.g. Fresh Cow Milk"
                className="w-full rounded-sm border border-gold/25 bg-obsidian px-3 py-2 text-xs text-ivory"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-ivory-muted">Product Name (Punjabi)</label>
              <input
                type="text"
                value={namePa}
                onChange={(e) => setNamePa(e.target.value)}
                placeholder="ਤਾਜ਼ਾ ਗਾਂ ਦਾ ਦੁੱਧ"
                className="w-full rounded-sm border border-gold/25 bg-obsidian px-3 py-2 text-xs text-ivory"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-ivory-muted">Category</label>
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="w-full rounded-sm border border-gold/25 bg-obsidian px-3 py-2 text-xs text-ivory"
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.nameEn}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs text-ivory-muted">3D Packaging Concept</label>
              <select
                value={packagingConceptType}
                onChange={(e) => setPackagingConceptType(e.target.value)}
                className="w-full rounded-sm border border-gold/25 bg-obsidian px-3 py-2 text-xs text-ivory"
              >
                <option value="GLASS_BOTTLE">Natural Glass Milk Bottle</option>
                <option value="MILK_POUCH">Milk Pouch</option>
                <option value="GHEE_JAR">Natural Glass Ghee Jar</option>
                <option value="PANEER_PACK">Paneer Packaging</option>
                <option value="CURD_CONTAINER">Curd Container</option>
                <option value="BUTTER_PACK">Butter Packaging</option>
                <option value="LASSI_BOTTLE">Lassi Glass Bottle</option>
              </select>
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs text-ivory-muted">Availability Status</label>
            <select
              value={availabilityStatus}
              onChange={(e) => setAvailabilityStatus(e.target.value)}
              className="w-full rounded-sm border border-gold/25 bg-obsidian px-3 py-2 text-xs text-ivory"
            >
              <option value="ON_ENQUIRY">On Enquiry (Default until confirmed)</option>
              <option value="AVAILABLE">Available</option>
              <option value="LIMITED">Limited Batch</option>
              <option value="SEASONAL">Seasonal</option>
              <option value="UNAVAILABLE">Temporarily Unavailable</option>
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs text-ivory-muted">Verified Short Description</label>
            <textarea
              rows={3}
              value={shortSummaryEn}
              onChange={(e) => setShortSummaryEn(e.target.value)}
              placeholder="Producer-verified summary only..."
              className="w-full rounded-sm border border-gold/25 bg-obsidian px-3 py-2 text-xs text-ivory"
            />
          </div>

          <label className="flex items-center gap-2 text-xs text-ivory-muted">
            <input
              type="checkbox"
              checked={isPublished}
              onChange={(e) => setIsPublished(e.target.checked)}
              className="h-4 w-4 accent-gold"
            />
            Publish product to public Dairy Products catalogue
          </label>

          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="secondary" size="sm" onClick={() => setOpenCreate(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="sm">
              Save Product
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
