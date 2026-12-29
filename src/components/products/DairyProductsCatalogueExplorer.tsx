"use client";

import {
  FlaskConical,
  LayoutGrid,
  List,
  Package,
  RotateCcw,
  SlidersHorizontal,
  X,
} from "lucide-react";
import Image from "next/image";
import { useMemo, useState } from "react";
import { TiltCard } from "@/components/home/TiltCard";
import { LuxuryProductCard } from "@/components/products/LuxuryProductCard";
import { Product3DPreview } from "@/components/products/Product3DPreview";
import { ProductEnquiryModal } from "@/components/products/ProductEnquiryModal";
import { useLocale } from "@/components/providers/LocaleProvider";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { SearchBar } from "@/components/ui/SearchBar";
import { BRAND_INFO } from "@/config/brand";
import { BRANDED_PACKAGING_CONCEPTS } from "@/lib/products/packagingConcepts";
import type {
  ProductCollectionFilter,
  ProductQueryResult,
  ProductSortOption,
  PublicDairyProduct,
} from "@/lib/products/queries";

export interface DairyProductsCatalogueExplorerProps {
  initialData: ProductQueryResult;
  initialCategorySlug?: string;
}

const PAGE_SIZE = 8;

type ExplorerTab = ProductCollectionFilter | "packaging-concepts";

export function DairyProductsCatalogueExplorer({
  initialData,
  initialCategorySlug = "",
}: DairyProductsCatalogueExplorerProps) {
  const { isPunjabi, dict } = useLocale();
  const [activeTab, setActiveTab] = useState<ExplorerTab>("all");
  const [selectedCategory, setSelectedCategory] = useState(initialCategorySlug);
  const [search, setSearch] = useState("");
  const [selectedUnit, setSelectedUnit] = useState("");
  const [selectedAvailability, setSelectedAvailability] = useState("");
  const [sort, setSort] = useState<ProductSortOption>("featured");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [page, setPage] = useState(1);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [enquiryProduct, setEnquiryProduct] = useState<PublicDairyProduct | null>(null);

  const isPackagingTab = activeTab === "packaging-concepts";

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = initialData.items.filter((p) => {
      if (activeTab === "featured" && !p.isFeatured) return false;
      if (activeTab === "milk" && p.category.categoryGroup !== "MILK_PRODUCTS") return false;
      if (activeTab === "traditional" && p.category.categoryGroup !== "TRADITIONAL_DAIRY") return false;
      if (
        activeTab === "available" &&
        p.availabilityStatus !== "AVAILABLE" &&
        p.availabilityStatus !== "ON_ENQUIRY"
      ) {
        return false;
      }
      if (selectedCategory && p.category.slug !== selectedCategory) return false;
      if (selectedAvailability && p.availabilityStatus !== selectedAvailability) return false;
      if (
        selectedUnit &&
        !p.packagingSizes.some((s) => s.measurementUnit === selectedUnit)
      ) {
        return false;
      }
      if (q) {
        const hay = [
          p.nameEn,
          p.namePa ?? "",
          p.productCode ?? "",
          p.category.nameEn,
          p.shortSummary,
          ...p.packagingSizes.map((s) => `${s.labelEn} ${s.measurementUnit}`),
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const effectiveSort: ProductSortOption = activeTab === "newest" ? "newest" : sort;

    return [...list].sort((a, b) => {
      switch (effectiveSort) {
        case "name-asc":
          return a.nameEn.localeCompare(b.nameEn);
        case "name-desc":
          return b.nameEn.localeCompare(a.nameEn);
        case "newest":
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        case "price-asc":
          return (a.startingPrice ?? Number.MAX_SAFE_INTEGER) - (b.startingPrice ?? Number.MAX_SAFE_INTEGER);
        case "price-desc":
          return (b.startingPrice ?? -1) - (a.startingPrice ?? -1);
        case "featured":
        default:
          if (a.isFeatured !== b.isFeatured) return a.isFeatured ? -1 : 1;
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
    });
  }, [
    initialData.items,
    activeTab,
    selectedCategory,
    selectedAvailability,
    selectedUnit,
    search,
    sort,
  ]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  const hasActiveFilters = Boolean(
    search.trim() || selectedCategory || selectedUnit || selectedAvailability || sort !== "featured"
  );

  const resetAll = () => {
    setSearch("");
    setSelectedCategory("");
    setSelectedUnit("");
    setSelectedAvailability("");
    setSort("featured");
    setActiveTab("all");
    setPage(1);
  };

  const collectionTabs: Array<{ id: ExplorerTab; label: string; count: number }> = [
    { id: "all", label: isPunjabi ? dict.nav.allDairyProducts : "All Products", count: initialData.counts.all },
    { id: "featured", label: isPunjabi ? "ਖ਼ਾਸ ਡੇਅਰੀ ਉਤਪਾਦ" : "Featured Dairy", count: initialData.counts.featured },
    { id: "milk", label: isPunjabi ? "ਦੁੱਧ ਦੇ ਉਤਪਾਦ" : "Milk Products", count: initialData.counts.milk },
    { id: "traditional", label: isPunjabi ? "ਰਵਾਇਤੀ ਡੇਅਰੀ ਉਤਪਾਦ" : "Traditional Dairy", count: initialData.counts.traditional },
    { id: "newest", label: isPunjabi ? "ਨਵੇਂ ਉਤਪਾਦ" : "Newly Added", count: initialData.counts.all },
    { id: "available", label: isPunjabi ? "ਉਪਲਬਧ / ਪੁੱਛਗਿੱਛ" : "Available / On Enquiry", count: initialData.counts.available },
    {
      id: "packaging-concepts",
      label: isPunjabi ? "ਪੈਕੇਜਿੰਗ ਸੰਕਲਪ" : "Packaging Concepts",
      count: BRANDED_PACKAGING_CONCEPTS.length,
    },
  ];

  const filterSelects = (
    <div className="flex flex-wrap items-center gap-3">
      <select
        aria-label="Filter by product category"
        value={selectedCategory}
        onChange={(e) => {
          setSelectedCategory(e.target.value);
          setPage(1);
        }}
        className="h-11 rounded-sm border border-gold/25 bg-charcoal px-3.5 text-xs text-ivory focus:border-gold focus:outline-none"
      >
        <option value="">All Dairy Categories</option>
        {initialData.categories.map((c) => (
          <option key={c.slug} value={c.slug}>
            {c.nameEn} ({c.count})
          </option>
        ))}
      </select>

      <select
        aria-label="Filter by measurement unit"
        value={selectedUnit}
        onChange={(e) => {
          setSelectedUnit(e.target.value);
          setPage(1);
        }}
        className="h-11 rounded-sm border border-gold/25 bg-charcoal px-3.5 text-xs text-ivory focus:border-gold focus:outline-none"
      >
        <option value="">All Packaging Units</option>
        {initialData.packagingSizeOptions.map((u) => (
          <option key={u} value={u}>
            Unit: {u}
          </option>
        ))}
      </select>

      <select
        aria-label="Filter by availability status"
        value={selectedAvailability}
        onChange={(e) => {
          setSelectedAvailability(e.target.value);
          setPage(1);
        }}
        className="h-11 rounded-sm border border-gold/25 bg-charcoal px-3.5 text-xs text-ivory focus:border-gold focus:outline-none"
      >
        <option value="">All Availability</option>
        <option value="AVAILABLE">Available Now</option>
        <option value="ON_ENQUIRY">Enquire for Availability</option>
        <option value="SEASONAL">Seasonal</option>
        <option value="LIMITED">Limited Batch</option>
      </select>

      <select
        aria-label="Sort products"
        value={sort}
        onChange={(e) => {
          setSort(e.target.value as ProductSortOption);
          setPage(1);
        }}
        className="h-11 rounded-sm border border-gold/25 bg-charcoal px-3.5 text-xs text-ivory focus:border-gold focus:outline-none"
      >
        <option value="featured">Sort: Featured First</option>
        <option value="newest">Sort: Newly Added</option>
        <option value="name-asc">Sort: Name (A–Z)</option>
        <option value="name-desc">Sort: Name (Z–A)</option>
        <option value="price-asc">Sort: Price (Low to High)</option>
        <option value="price-desc">Sort: Price (High to Low)</option>
      </select>

      {hasActiveFilters && (
        <button
          type="button"
          onClick={resetAll}
          className="inline-flex h-11 items-center gap-1.5 rounded-sm border border-gold/30 px-3.5 text-xs text-gold hover:bg-gold/10 cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Reset Filters</span>
        </button>
      )}
    </div>
  );

  return (
    <div className="bg-obsidian">
      {/* Cinematic Dairy Products Hero Banner */}
      <section className="relative overflow-hidden border-b border-gold/20 bg-gradient-to-b from-[#0E1712] via-obsidian to-obsidian py-16 lg:py-22">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_22%,rgba(214,182,110,0.16),transparent_56%)]"
        />
        <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold tracking-[0.24em] text-gold uppercase">
              {BRAND_INFO.businessName} • {BRAND_INFO.establishedBadge} • {BRAND_INFO.address}
            </p>
            <h1 className="font-serif text-4xl leading-[1.1] text-ivory sm:text-5xl lg:text-6xl">
              Signature Dairy Collection
            </h1>
            <p lang="pa" className="font-punjabi text-lg font-medium text-gold-light sm:text-xl">
              {BRAND_INFO.taglinePa}
            </p>
            <p className="max-w-2xl text-sm leading-relaxed text-ivory-muted sm:text-base">
              Explore fresh milk and traditional dairy preparations showcased in crystal-clear
              natural glass packaging—highlighting Cow Milk, Buffalo Milk, Desi Ghee, Fresh Paneer,
              and Traditional Curd.
            </p>
          </div>

          {/* Owner Proud Lab-Testing Pledge Ribbon */}
          <div className="mt-7 flex flex-col items-start justify-between gap-2 rounded-md border border-emerald/40 bg-gradient-to-r from-[#0C1912] via-charcoal to-obsidian px-5 py-3.5 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2.5">
              <FlaskConical className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              <p lang="pa" className="font-punjabi text-sm font-medium text-gold-light sm:text-base">
                {BRAND_INFO.qualityPledgePa}
              </p>
            </div>
            <span className="text-xs italic text-ivory-muted">{BRAND_INFO.qualityPledgeEn}</span>
          </div>

          {/* Featured Collections & Packaging Concepts Navigation */}
          <div
            role="tablist"
            aria-label="Dairy Product Collections"
            className="mt-8 flex flex-wrap gap-2 border-t border-gold/15 pt-6"
          >
            {collectionTabs.map((tab) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setPage(1);
                  }}
                  className={`inline-flex min-h-[42px] items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium tracking-[0.05em] transition cursor-pointer ${
                    selected
                      ? "border-gold bg-gold text-obsidian shadow-[0_6px_20px_rgba(214,182,110,0.28)]"
                      : "border-gold/25 bg-charcoal text-ivory-muted hover:border-gold/60 hover:text-ivory"
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                      selected ? "bg-obsidian/15 text-obsidian" : "bg-white/5 text-ivory-subtle"
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-12 lg:py-16">
        {isPackagingTab ? (
          <div className="space-y-12">
            <div className="rounded-md border border-gold/30 bg-charcoal/80 p-5 text-sm text-ivory-muted">
              <div className="flex items-start gap-3">
                <Package className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                <p>
                  <strong className="text-ivory">Proposed Packaging Concepts:</strong> These
                  natural clear-glass bottles, jars, and branded sleeves are visual design
                  proposals crafted in Ranja Dairy Farmer&apos;s approved Jet Black, Champagne Gold,
                  and Emerald Green identity—free of fabricated nutrition labels or regulatory marks
                  until final physical packaging approval.
                </p>
              </div>
            </div>

            {/* Interactive 3D Packaging Preview Studio */}
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <Product3DPreview defaultModel="milk-bottle" allowModelSwitch />
              </div>
              <div className="space-y-4 lg:col-span-5">
                <Badge variant="emerald" showDot>
                  Interactive 3D Studio
                </Badge>
                <h2 className="font-serif text-3xl text-ivory sm:text-4xl">
                  Inspect Natural Glass Packaging in 360°
                </h2>
                <p className="text-sm leading-relaxed text-ivory-muted">
                  Rotate, zoom, and switch between our proposed Crystal-Clear Glass Milk Bottle,
                  Apothecary Desi Ghee Jar, and Artisan Curd/Paneer Container—featuring brushed
                  Champagne Gold lids and bilingual Ranja Dairy Farmer labels.
                </p>
              </div>
            </div>

            {/* 7 Branded Packaging Concept Cards */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {BRANDED_PACKAGING_CONCEPTS.map((concept) => (
                <TiltCard key={concept.id} className="flex h-full flex-col">
                  <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-gold/15 bg-obsidian">
                    <Image
                      src={concept.imageUrl}
                      alt={concept.imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover"
                    />
                    <div className="absolute left-3 top-3">
                      <Badge variant="gold">Proposed Design</Badge>
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col space-y-2.5 p-5">
                    <h3 className="font-serif text-2xl text-ivory">{concept.title}</h3>
                    <p lang="pa" className="font-punjabi text-xs text-gold-light">
                      {concept.titlePa}
                    </p>
                    <p className="text-xs leading-relaxed text-ivory-muted">
                      <strong className="text-ivory">Vessel:</strong> {concept.materialSpec}
                    </p>
                    <p className="text-xs leading-relaxed text-ivory-muted">
                      <strong className="text-ivory">Label System:</strong> {concept.labelTreatment}
                    </p>
                  </div>
                </TiltCard>
              ))}
            </div>
          </div>
        ) : (
          <>
            {/* Search & Filter Toolbar */}
            <div className="flex flex-col gap-4 rounded-md border border-gold/20 bg-charcoal/85 p-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-1 items-center gap-3">
                <SearchBar
                  value={search}
                  onChange={(v) => {
                    setSearch(v);
                    setPage(1);
                  }}
                  placeholder="Search Cow Milk, Buffalo Milk, Desi Ghee, Paneer, Curd..."
                  resultCount={filteredProducts.length}
                  className="max-w-md"
                />

                <button
                  type="button"
                  onClick={() => setMobileFilterOpen(true)}
                  aria-label="Open mobile product filters"
                  className="inline-flex h-11 shrink-0 items-center gap-2 rounded-sm border border-gold/35 bg-obsidian px-3.5 text-xs font-medium text-gold lg:hidden"
                >
                  <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                  <span>Filters</span>
                </button>
              </div>

              <div className="hidden items-center gap-3 lg:flex">
                {filterSelects}
                <div
                  role="group"
                  aria-label="Product view mode"
                  className="inline-flex rounded-sm border border-gold/25 bg-obsidian p-1"
                >
                  <button
                    type="button"
                    onClick={() => setViewMode("grid")}
                    aria-label="Grid view"
                    aria-pressed={viewMode === "grid"}
                    className={`inline-flex h-8 w-8 items-center justify-center rounded-sm transition cursor-pointer ${
                      viewMode === "grid" ? "bg-gold text-obsidian" : "text-ivory-muted hover:text-ivory"
                    }`}
                  >
                    <LayoutGrid className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode("list")}
                    aria-label="List view"
                    aria-pressed={viewMode === "list"}
                    className={`inline-flex h-8 w-8 items-center justify-center rounded-sm transition cursor-pointer ${
                      viewMode === "list" ? "bg-gold text-obsidian" : "text-ivory-muted hover:text-ivory"
                    }`}
                  >
                    <List className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Result Counts & Active Filter Pills */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-xs text-ivory-muted">
              <p aria-live="polite">
                Showing{" "}
                <strong className="font-semibold text-ivory">{filteredProducts.length}</strong>{" "}
                dairy products
              </p>
              <div className="flex flex-wrap items-center gap-2">
                {search.trim() && <Badge variant="gold">Search: &ldquo;{search.trim()}&rdquo;</Badge>}
                {selectedCategory && <Badge variant="emerald">Category: {selectedCategory}</Badge>}
                {selectedUnit && <Badge variant="gold">Unit: {selectedUnit}</Badge>}
                {selectedAvailability && <Badge variant="neutral">{selectedAvailability}</Badge>}
              </div>
            </div>

            {/* Product Grid / List */}
            {paginatedProducts.length === 0 ? (
              <div className="mt-8">
                <EmptyState
                  title="No matching dairy products found"
                  description="Try clearing active search keywords or category filters to explore our full dairy collection."
                  action={
                    <Button variant="primary" size="sm" onClick={resetAll}>
                      Reset All Filters
                    </Button>
                  }
                />
              </div>
            ) : (
              <>
                <div
                  className={
                    viewMode === "list"
                      ? "mt-8 flex flex-col gap-5"
                      : "mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
                  }
                >
                  {paginatedProducts.map((product) => (
                    <LuxuryProductCard
                      key={product.id}
                      product={product}
                      viewMode={viewMode}
                      onEnquire={setEnquiryProduct}
                    />
                  ))}
                </div>

                {totalPages > 1 && (
                  <nav
                    aria-label="Products pagination"
                    className="mt-12 flex items-center justify-center gap-2"
                  >
                    <Button
                      variant="secondary"
                      size="sm"
                      disabled={currentPage <= 1}
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                    >
                      Previous
                    </Button>
                    <span className="px-3 text-xs text-ivory-muted">
                      Page <strong className="text-ivory">{currentPage}</strong> of {totalPages}
                    </span>
                    <Button
                      variant="secondary"
                      size="sm"
                      disabled={currentPage >= totalPages}
                      onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    >
                      Next
                    </Button>
                  </nav>
                )}
              </>
            )}
          </>
        )}
      </section>

      {/* Mobile Filter Drawer */}
      {mobileFilterOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Filter Dairy Products"
          className="fixed inset-0 z-50 flex items-end bg-obsidian/85 backdrop-blur-sm lg:hidden"
        >
          <div className="w-full rounded-t-lg border-t border-gold/35 bg-charcoal p-6 shadow-2xl">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="font-serif text-xl text-ivory">Filter &amp; Sort Products</h2>
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                aria-label="Close product filters"
                className="inline-flex h-9 w-9 items-center justify-center rounded-sm text-ivory-muted hover:text-ivory"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="space-y-4">{filterSelects}</div>
            <div className="mt-6">
              <Button
                variant="primary"
                size="md"
                className="w-full"
                onClick={() => setMobileFilterOpen(false)}
              >
                Apply Filters
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Product-Specific Enquiry Modal */}
      <ProductEnquiryModal
        product={enquiryProduct}
        open={Boolean(enquiryProduct)}
        onClose={() => setEnquiryProduct(null)}
      />
    </div>
  );
}
