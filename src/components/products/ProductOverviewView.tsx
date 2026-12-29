"use client";

import {
  ArrowLeft,
  Check,
  FlaskConical,
  MessageSquare,
  Scale,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { LuxuryProductCard } from "@/components/products/LuxuryProductCard";
import { ProductComparisonTable } from "@/components/products/ProductComparisonTable";
import { ProductEnquiryModal } from "@/components/products/ProductEnquiryModal";
import { ProductStudioStage } from "@/components/products/ProductStudioStage";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BRAND_INFO } from "@/config/brand";
import type { PublicDairyProduct } from "@/lib/products/queries";

type InfoTabKey = "overview" | "ingredients" | "packaging" | "availability";

export function ProductOverviewView({
  product,
  related,
  allProducts = [],
}: {
  product: PublicDairyProduct;
  related: PublicDairyProduct[];
  allProducts?: PublicDairyProduct[];
}) {
  const defaultSize =
    product.packagingSizes.find((s) => s.isDefault) ?? product.packagingSizes[0];
  const [selectedSizeId, setSelectedSizeId] = useState(defaultSize?.id ?? "");
  const [activeInfoTab, setActiveInfoTab] = useState<InfoTabKey>("overview");
  const [enquiryTarget, setEnquiryTarget] = useState<PublicDairyProduct | null>(null);

  const activeSize =
    product.packagingSizes.find((s) => s.id === selectedSizeId) ?? defaultSize;
  const activeModelKey = activeSize?.modelKeyOverride ?? product.modelKey;
  const verifiedEntries = Object.entries(product.verifiedDetails);
  const compareSlugs = [
    product.slug,
    ...related.slice(0, 2).map((r) => r.slug),
  ];

  return (
    <div className="bg-obsidian py-10 lg:py-16">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex flex-wrap items-center justify-between gap-3 text-xs text-ivory-muted"
        >
          <div className="flex flex-wrap items-center gap-2">
            <Link href="/" className="hover:text-gold">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/products" className="hover:text-gold">
              Dairy Products
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              href={`/products?category=${product.category.slug}`}
              className="hover:text-gold"
            >
              {product.category.nameEn}
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-gold">{product.nameEn}</span>
          </div>

          <Link
            href="/products/compare"
            className="inline-flex items-center gap-1.5 text-gold hover:underline underline-offset-4"
          >
            <Scale className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Compare Dairy Products</span>
          </Link>
        </nav>

        {/* Cinematic Product Hero Grid */}
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left 7 Cols: Adaptive 3D Studio + Interactive Multi-Angle Gallery */}
          <div className="lg:col-span-7">
            <ProductStudioStage
              productTitle={product.nameEn}
              modelKey={activeModelKey}
              liquidTintHex={product.liquidTintHex}
              media={product.media}
              overrideImageUrl={activeSize?.variationImageUrl}
            />
          </div>

          {/* Right 5 Cols: Luxury Product Details & Variation Controls */}
          <div className="space-y-6 lg:col-span-5">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant={product.availabilityVariant} showDot>
                  {product.availabilityLabel}
                </Badge>
                <Badge variant="gold">{product.category.nameEn}</Badge>
                {product.productCode && <Badge variant="neutral">{product.productCode}</Badge>}
              </div>

              <h1 className="font-serif text-4xl leading-[1.1] text-ivory sm:text-5xl">
                {product.nameEn}
              </h1>
              {product.namePa && (
                <p lang="pa" className="font-punjabi text-xl text-gold-light">
                  {product.namePa}
                </p>
              )}
              <p className="font-serif text-sm italic text-ivory-muted">
                {BRAND_INFO.tagline}
              </p>
            </div>

            <p className="text-base leading-relaxed text-ivory-muted">
              {product.description || product.shortSummary}
            </p>

            {/* Functional Packaging Variation Selector */}
            {product.packagingSizes.length > 0 && (
              <div className="space-y-3 rounded-md border border-gold/25 bg-charcoal/85 p-5">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold tracking-[0.18em] text-gold uppercase">
                    Packaging Size &amp; Variation
                  </p>
                  {activeSize && (
                    <span className="text-[11px] text-emerald-light">
                      Unit: {activeSize.measurementUnit}
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap gap-2">
                  {product.packagingSizes.map((sz) => {
                    const active = sz.id === activeSize?.id;
                    return (
                      <button
                        key={sz.id}
                        type="button"
                        onClick={() => setSelectedSizeId(sz.id)}
                        aria-pressed={active}
                        className={`inline-flex items-center gap-1.5 rounded-sm border px-3.5 py-2 text-xs font-medium transition cursor-pointer ${
                          active
                            ? "border-gold bg-gold text-obsidian shadow-[0_4px_16px_rgba(214,182,110,0.28)]"
                            : "border-gold/30 bg-obsidian text-ivory-muted hover:border-gold hover:text-ivory"
                        }`}
                      >
                        {active && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                        <span>{sz.labelEn}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Selected Variation Confirmation */}
                {activeSize && (
                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-gold/15 pt-3 text-xs">
                    <span className="text-ivory-muted">
                      Selected:{" "}
                      <strong className="text-ivory">
                        {activeSize.variationType || activeSize.labelEn}
                      </strong>
                    </span>
                    <span className="font-medium text-gold">
                      {activeSize.formattedPrice ?? "Price Confirmed on Direct Enquiry"}
                    </span>
                  </div>
                )}
              </div>
            )}

            {/* Owner Proud Lab-Testing Pledge */}
            <div className="rounded-md border border-emerald/45 bg-gradient-to-r from-[#0C1912] via-charcoal to-obsidian p-4">
              <div className="flex items-start gap-2.5">
                <FlaskConical className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <div>
                  <p lang="pa" className="font-punjabi text-sm font-medium text-gold-light">
                    {BRAND_INFO.qualityPledgePa}
                  </p>
                  <p className="mt-0.5 text-xs italic text-ivory-muted">
                    {BRAND_INFO.qualityPledgeEn}
                  </p>
                </div>
              </div>
            </div>

            {/* Primary Enquiry Actions */}
            <div className="flex flex-wrap items-center gap-3">
              <Button
                variant="primary"
                size="lg"
                className="flex-1"
                onClick={() => setEnquiryTarget(product)}
              >
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
                <span>Enquire About {product.nameEn}</span>
              </Button>
              <Link href="/products">
                <Button variant="secondary" size="lg">
                  <ArrowLeft className="h-4 w-4 text-gold" aria-hidden="true" />
                  <span>Catalogue</span>
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Detailed Verified Product Information Panels (Section 10) */}
        <section
          aria-label="Detailed Product Information"
          className="mt-16 border-t border-gold/20 pt-14"
        >
          <div className="flex flex-wrap gap-2 border-b border-gold/15 pb-4" role="tablist">
            {(
              [
                { id: "overview", label: "Product Overview" },
                { id: "ingredients", label: "Ingredients & Allergens" },
                { id: "packaging", label: "Packaging, Storage & Shelf-Life" },
                { id: "availability", label: "Availability & Customer Enquiry" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeInfoTab === tab.id}
                onClick={() => setActiveInfoTab(tab.id)}
                className={`rounded-sm px-4 py-2.5 text-xs font-medium tracking-[0.06em] transition cursor-pointer ${
                  activeInfoTab === tab.id
                    ? "bg-gold text-obsidian"
                    : "border border-gold/25 bg-charcoal text-ivory-muted hover:text-ivory"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <Card className="mt-5">
            <CardContent className="space-y-4 pt-6 text-sm leading-relaxed text-ivory-muted">
              {activeInfoTab === "overview" && (
                <>
                  <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-gold uppercase">
                    <ShieldCheck className="h-4 w-4 text-emerald-light" aria-hidden="true" />
                    <span>Verified Overview</span>
                  </div>
                  <p>{product.description || product.shortSummary}</p>
                  {verifiedEntries.length > 0 && (
                    <dl className="grid grid-cols-1 gap-3 border-t border-gold/15 pt-4 text-xs sm:grid-cols-3">
                      {verifiedEntries.map(([k, v]) => (
                        <div key={k} className="rounded-sm border border-gold/15 bg-obsidian/70 p-3.5">
                          <dt className="text-ivory-subtle">{k}</dt>
                          <dd className="mt-1 font-medium text-ivory">{v}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                </>
              )}

              {activeInfoTab === "ingredients" && (
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="rounded-sm border border-gold/15 bg-obsidian/70 p-4">
                    <h3 className="text-xs font-semibold tracking-[0.16em] text-gold uppercase">
                      Verified Ingredients
                    </h3>
                    <p className="mt-2 text-sm text-ivory-muted">
                      {product.ingredients ||
                        "Detailed ingredient declaration will display here once verified by Ranja Dairy Farmer."}
                    </p>
                  </div>
                  <div className="rounded-sm border border-gold/15 bg-obsidian/70 p-4">
                    <h3 className="text-xs font-semibold tracking-[0.16em] text-gold uppercase">
                      Allergen Information
                    </h3>
                    <p className="mt-2 text-sm text-ivory-muted">
                      {product.allergenInfo || "Contains dairy (milk)."}
                    </p>
                  </div>
                </div>
              )}

              {activeInfoTab === "packaging" && (
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                  <div className="rounded-sm border border-gold/15 bg-obsidian/70 p-4">
                    <h3 className="text-xs font-semibold tracking-[0.16em] text-gold uppercase">
                      Packaging Concept
                    </h3>
                    <p className="mt-2 text-sm text-ivory-muted">
                      {activeSize?.variationType || "Proposed natural clear-glass / sealed branded packaging."}
                    </p>
                  </div>
                  <div className="rounded-sm border border-gold/15 bg-obsidian/70 p-4">
                    <h3 className="text-xs font-semibold tracking-[0.16em] text-gold uppercase">
                      Producer Storage Guidance
                    </h3>
                    <p className="mt-2 text-sm text-ivory-muted">
                      {product.storageInstructions ||
                        "Keep refrigerated and follow standard household dairy storage care."}
                    </p>
                  </div>
                  <div className="rounded-sm border border-gold/15 bg-obsidian/70 p-4">
                    <h3 className="text-xs font-semibold tracking-[0.16em] text-gold uppercase">
                      Verified Shelf-Life
                    </h3>
                    <p className="mt-2 text-sm text-ivory-muted">
                      {product.shelfLifeInfo ||
                        "Not published until directly confirmed by Ranja Dairy Farmer."}
                    </p>
                  </div>
                </div>
              )}

              {activeInfoTab === "availability" && (
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div className="space-y-1.5">
                    <p className="text-ivory">
                      <strong className="text-gold">Current Status:</strong>{" "}
                      {product.availabilityLabel}
                    </p>
                    <p className="text-xs text-ivory-muted">
                      {product.availabilityNote ||
                        `Contact ${BRAND_INFO.businessName} (${BRAND_INFO.address}, Mobile: ${BRAND_INFO.mobile}) for batch availability and direct farm enquiries.`}
                    </p>
                  </div>
                  <Button variant="primary" size="md" onClick={() => setEnquiryTarget(product)}>
                    Send Product Enquiry
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </section>

        {/* Interactive Dairy Product Comparison (Section 11) */}
        {allProducts.length > 1 && (
          <section
            id="compare-products"
            aria-label="Compare Dairy Products"
            className="mt-20 border-t border-gold/20 pt-16"
          >
            <SectionHeading
              eyebrow="Side-by-Side Comparison"
              title="Compare Dairy Products"
              subtitle="Compare verified packaging options, categories, availability, and storage guidance across Ranja Dairy Farmer offerings."
            />
            <div className="mt-8">
              <ProductComparisonTable
                allProducts={allProducts}
                initialSlugs={compareSlugs}
                onEnquire={setEnquiryTarget}
              />
            </div>
          </section>
        )}

        {/* Dynamic Related Dairy Products (Section 12) */}
        {related.length > 0 && (
          <section
            aria-label="Related Dairy Products"
            className="mt-20 border-t border-gold/20 pt-16"
          >
            <SectionHeading
              eyebrow="Signature Collection"
              title="Related Dairy Products"
              subtitle="Explore additional dairy products from Ranja Dairy Farmer."
            />
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((item) => (
                <LuxuryProductCard key={item.id} product={item} onEnquire={setEnquiryTarget} />
              ))}
            </div>
          </section>
        )}
      </div>

      <ProductEnquiryModal
        product={enquiryTarget}
        open={Boolean(enquiryTarget)}
        onClose={() => setEnquiryTarget(null)}
      />
    </div>
  );
}
