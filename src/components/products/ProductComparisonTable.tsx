"use client";

import { ArrowRight, Plus, Scale, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import type { PublicDairyProduct } from "@/lib/products/queries";

export interface ProductComparisonTableProps {
  allProducts: PublicDairyProduct[];
  initialSlugs?: string[];
  onEnquire?: (product: PublicDairyProduct) => void;
}

/**
 * Responsive Dairy Product Comparison Table (Phase 6 Section 11).
 * Compares verified fields strictly—clearly identifying unavailable/unconfirmed
 * attributes with zero invented nutritional or health claims.
 */
export function ProductComparisonTable({
  allProducts,
  initialSlugs,
  onEnquire,
}: ProductComparisonTableProps) {
  const defaultSlugs =
    initialSlugs && initialSlugs.length > 0
      ? initialSlugs.slice(0, 3)
      : allProducts.slice(0, 3).map((p) => p.slug);

  const [selectedSlugs, setSelectedSlugs] = useState<string[]>(defaultSlugs);

  const selectedProducts = selectedSlugs
    .map((slug) => allProducts.find((p) => p.slug === slug))
    .filter((p): p is PublicDairyProduct => Boolean(p));

  const availableToAdd = allProducts.filter((p) => !selectedSlugs.includes(p.slug));

  const handleAddProduct = (slug: string) => {
    if (!slug || selectedSlugs.includes(slug) || selectedSlugs.length >= 3) return;
    setSelectedSlugs((prev) => [...prev, slug]);
  };

  const handleRemoveProduct = (slug: string) => {
    if (selectedSlugs.length <= 1) return;
    setSelectedSlugs((prev) => prev.filter((s) => s !== slug));
  };

  const rows: Array<{ label: string; render: (p: PublicDairyProduct) => React.ReactNode }> = [
    {
      label: "Product Category",
      render: (p) => <Badge variant="gold">{p.category.nameEn}</Badge>,
    },
    {
      label: "Availability Status",
      render: (p) => (
        <Badge variant={p.availabilityVariant} showDot>
          {p.availabilityLabel}
        </Badge>
      ),
    },
    {
      label: "Verified Price",
      render: (p) =>
        p.formattedStartingPrice ? (
          <span className="font-medium text-ivory">{p.formattedStartingPrice}</span>
        ) : (
          <span className="text-ivory-subtle">Supplied on Direct Farm Enquiry</span>
        ),
    },
    {
      label: "Packaging Options",
      render: (p) =>
        p.packagingSizes.length > 0 ? (
          <div className="flex flex-wrap gap-1.5">
            {p.packagingSizes.map((sz) => (
              <span
                key={sz.id}
                className="rounded-sm border border-gold/25 bg-obsidian px-2 py-0.5 text-[11px] text-ivory-muted"
              >
                {sz.labelEn} ({sz.measurementUnit})
              </span>
            ))}
          </div>
        ) : (
          <span className="text-ivory-subtle">Not Supplied</span>
        ),
    },
    {
      label: "Verified Ingredients",
      render: (p) =>
        p.ingredients ? (
          <span>{p.ingredients}</span>
        ) : (
          <span className="text-ivory-subtle">Confirmed Directly by Producer</span>
        ),
    },
    {
      label: "Allergen Information",
      render: (p) =>
        p.allergenInfo ? (
          <span>{p.allergenInfo}</span>
        ) : (
          <span className="text-ivory-subtle">Not Supplied</span>
        ),
    },
    {
      label: "Storage Guidance",
      render: (p) =>
        p.storageInstructions ? (
          <span>{p.storageInstructions}</span>
        ) : (
          <span className="text-ivory-subtle">Not Supplied</span>
        ),
    },
    {
      label: "Verified Shelf-Life",
      render: (p) =>
        p.shelfLifeInfo ? (
          <span>{p.shelfLifeInfo}</span>
        ) : (
          <span className="text-ivory-subtle">Confirmed on Enquiry</span>
        ),
    },
  ];

  return (
    <div className="space-y-5">
      {/* Selector Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-gold/20 bg-charcoal/85 p-4">
        <div className="flex items-center gap-2 text-xs text-ivory-muted">
          <Scale className="h-4 w-4 text-gold" aria-hidden="true" />
          <span>
            Comparing <strong className="text-ivory">{selectedProducts.length}</strong> of 3 max
            dairy products
          </span>
        </div>

        {selectedSlugs.length < 3 && availableToAdd.length > 0 && (
          <div className="flex items-center gap-2">
            <Plus className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            <select
              aria-label="Add a dairy product to comparison"
              defaultValue=""
              onChange={(e) => {
                handleAddProduct(e.target.value);
                e.target.value = "";
              }}
              className="h-9 rounded-sm border border-gold/30 bg-obsidian px-3 text-xs text-ivory focus:border-gold focus:outline-none"
            >
              <option value="" disabled>
                Add product to compare...
              </option>
              {availableToAdd.map((p) => (
                <option key={p.slug} value={p.slug}>
                  {p.nameEn} ({p.category.nameEn})
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Responsive Comparison Matrix */}
      <div className="overflow-hidden rounded-md border border-gold/25 bg-charcoal shadow-[0_18px_50px_rgba(0,0,0,0.5)]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-gold/20 bg-obsidian/80">
                <th className="w-44 p-4 text-[11px] font-semibold tracking-[0.16em] text-gold uppercase">
                  Attribute
                </th>
                {selectedProducts.map((p) => (
                  <th key={p.slug} className="p-4 align-top">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <div className="relative h-12 w-14 shrink-0 overflow-hidden rounded-sm border border-gold/25 bg-obsidian">
                          <Image
                            src={p.primaryImage.url}
                            alt={p.primaryImage.altText}
                            fill
                            sizes="56px"
                            className="object-cover"
                          />
                        </div>
                        <div>
                          <Link
                            href={`/products/${p.slug}`}
                            className="font-serif text-base font-medium text-ivory hover:text-gold"
                          >
                            {p.nameEn}
                          </Link>
                          {p.namePa && (
                            <p lang="pa" className="font-punjabi text-[11px] text-gold-light">
                              {p.namePa}
                            </p>
                          )}
                        </div>
                      </div>
                      {selectedProducts.length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleRemoveProduct(p.slug)}
                          aria-label={`Remove ${p.nameEn} from comparison`}
                          className="inline-flex h-7 w-7 items-center justify-center rounded-sm text-ivory-subtle hover:bg-white/10 hover:text-ivory cursor-pointer"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gold/10">
              {rows.map((row) => (
                <tr key={row.label} className="hover:bg-white/[0.02]">
                  <th
                    scope="row"
                    className="bg-obsidian/40 px-4 py-3.5 font-medium text-ivory-muted"
                  >
                    {row.label}
                  </th>
                  {selectedProducts.map((p) => (
                    <td key={`${row.label}-${p.slug}`} className="px-4 py-3.5 text-ivory">
                      {row.render(p)}
                    </td>
                  ))}
                </tr>
              ))}
              <tr>
                <th scope="row" className="bg-obsidian/40 px-4 py-4 font-medium text-ivory-muted">
                  Action
                </th>
                {selectedProducts.map((p) => (
                  <td key={`action-${p.slug}`} className="px-4 py-4">
                    <div className="flex flex-wrap items-center gap-2">
                      {onEnquire && (
                        <Button variant="primary" size="sm" onClick={() => onEnquire(p)}>
                          Enquire
                        </Button>
                      )}
                      <Link href={`/products/${p.slug}`}>
                        <Button variant="secondary" size="sm">
                          <span>Details</span>
                          <ArrowRight className="h-3 w-3" />
                        </Button>
                      </Link>
                    </div>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <p className="text-[11px] text-ivory-subtle">
        Comparison displays strictly verified product metadata supplied by Ranja Dairy Farmer—zero
        unverified nutritional or health comparisons are generated.
      </p>
    </div>
  );
}
