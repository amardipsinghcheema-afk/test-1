"use client";

import {
  ArrowRight,
  BookOpen,
  LayoutGrid,
  List,
  RotateCcw,
  SlidersHorizontal,
  X,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { TiltCard } from "@/components/home/TiltCard";
import { AnimalEnquiryModal } from "@/components/livestock/AnimalEnquiryModal";
import { AnimalProfileCard } from "@/components/livestock/AnimalProfileCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { SearchBar } from "@/components/ui/SearchBar";
import {
  BREED_GROUP_LABELS,
  type BreedGroupCode,
} from "@/lib/livestock/breedTaxonomy";
import type {
  BreedDirectoryRecord,
  LivestockSortOption,
  PublicAnimalRecord,
} from "@/lib/livestock/queries";

export type CatalogueSectionTab =
  | "all"
  | "cows"
  | "buffaloes"
  | "featured"
  | "recent"
  | "cow-breeds"
  | "buffalo-breeds";

export interface LivestockCatalogueExplorerProps {
  initialAnimals: PublicAnimalRecord[];
  breeds: BreedDirectoryRecord[];
  defaultTab?: CatalogueSectionTab;
  lockedSpecies?: "COW" | "BUFFALO";
  eyebrow: string;
  title: string;
  subtitle: string;
  dataSource: "database" | "illustrative-fallback";
}

const PAGE_SIZE = 6;

export function LivestockCatalogueExplorer({
  initialAnimals,
  breeds,
  defaultTab = "all",
  lockedSpecies,
  eyebrow,
  title,
  subtitle,
  dataSource,
}: LivestockCatalogueExplorerProps) {
  const [activeTab, setActiveTab] = useState<CatalogueSectionTab>(defaultTab);
  const [search, setSearch] = useState("");
  const [selectedBreed, setSelectedBreed] = useState("");
  const [featuredOnly, setFeaturedOnly] = useState(defaultTab === "featured");
  const [sort, setSort] = useState<LivestockSortOption>(
    defaultTab === "recent" ? "newest" : "featured"
  );
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [page, setPage] = useState(1);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [enquiryAnimal, setEnquiryAnimal] = useState<PublicAnimalRecord | null>(null);

  const isBreedTab = activeTab === "cow-breeds" || activeTab === "buffalo-breeds";

  const scopedBreeds = useMemo(() => {
    if (lockedSpecies) return breeds.filter((b) => b.species === lockedSpecies);
    if (activeTab === "cows" || activeTab === "cow-breeds") {
      return breeds.filter((b) => b.species === "COW");
    }
    if (activeTab === "buffaloes" || activeTab === "buffalo-breeds") {
      return breeds.filter((b) => b.species === "BUFFALO");
    }
    return breeds;
  }, [breeds, activeTab, lockedSpecies]);

  const filteredAnimals = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = initialAnimals.filter((animal) => {
      if (lockedSpecies && animal.species !== lockedSpecies) return false;
      if (activeTab === "cows" && animal.species !== "COW") return false;
      if (activeTab === "buffaloes" && animal.species !== "BUFFALO") return false;
      if ((activeTab === "featured" || featuredOnly) && !animal.isFeatured) return false;
      if (selectedBreed && animal.breed?.slug !== selectedBreed) return false;
      if (q) {
        const blob = [
          animal.nameEn,
          animal.namePa ?? "",
          animal.publicIdentifier ?? "",
          animal.species,
          animal.breed?.nameEn ?? "",
          animal.verifiedSummary,
          animal.generalCharacteristics ?? "",
          ...Object.values(animal.verifiedAttributes),
        ]
          .join(" ")
          .toLowerCase();
        if (!blob.includes(q)) return false;
      }
      return true;
    });

    const effectiveSort: LivestockSortOption = activeTab === "recent" ? "newest" : sort;

    return [...list].sort((a, b) => {
      switch (effectiveSort) {
        case "name-asc":
          return a.nameEn.localeCompare(b.nameEn);
        case "name-desc":
          return b.nameEn.localeCompare(a.nameEn);
        case "newest":
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        case "featured":
        default:
          if (a.isFeatured !== b.isFeatured) return a.isFeatured ? -1 : 1;
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
    });
  }, [initialAnimals, lockedSpecies, activeTab, featuredOnly, selectedBreed, search, sort]);

  const filteredBreeds = useMemo(() => {
    const q = search.trim().toLowerCase();
    return scopedBreeds.filter((breed) => {
      if (!q) return true;
      return `${breed.nameEn} ${breed.namePa} ${breed.originRegion} ${breed.summaryEn}`
        .toLowerCase()
        .includes(q);
    });
  }, [scopedBreeds, search]);

  const totalPages = Math.max(1, Math.ceil(filteredAnimals.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paginatedAnimals = filteredAnimals.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  const hasActiveFilters = Boolean(
    search.trim() || selectedBreed || featuredOnly || sort !== "featured"
  );

  const resetAllFilters = () => {
    setSearch("");
    setSelectedBreed("");
    setFeaturedOnly(false);
    setSort("featured");
    setPage(1);
    if (!lockedSpecies) setActiveTab(defaultTab);
  };

  const sectionTabs: Array<{ id: CatalogueSectionTab; label: string; count: number }> = lockedSpecies
    ? [
        {
          id: lockedSpecies === "COW" ? "cows" : "buffaloes",
          label: lockedSpecies === "COW" ? "All Farm Cows" : "All Farm Buffaloes",
          count: initialAnimals.filter((a) => a.species === lockedSpecies).length,
        },
        {
          id: "featured",
          label: "Featured",
          count: initialAnimals.filter((a) => a.species === lockedSpecies && a.isFeatured).length,
        },
        {
          id: "recent",
          label: "Recently Added",
          count: initialAnimals.filter((a) => a.species === lockedSpecies).length,
        },
        {
          id: lockedSpecies === "COW" ? "cow-breeds" : "buffalo-breeds",
          label: lockedSpecies === "COW" ? "Cow Breeds Guide" : "Buffalo Breeds Guide",
          count: breeds.filter((b) => b.species === lockedSpecies).length,
        },
      ]
    : [
        { id: "all", label: "All Animals", count: initialAnimals.length },
        {
          id: "cows",
          label: "Our Cows",
          count: initialAnimals.filter((a) => a.species === "COW").length,
        },
        {
          id: "buffaloes",
          label: "Our Buffaloes",
          count: initialAnimals.filter((a) => a.species === "BUFFALO").length,
        },
        {
          id: "featured",
          label: "Featured Animals",
          count: initialAnimals.filter((a) => a.isFeatured).length,
        },
        { id: "recent", label: "Recently Added", count: initialAnimals.length },
        {
          id: "cow-breeds",
          label: "Cow Breeds",
          count: breeds.filter((b) => b.species === "COW").length,
        },
        {
          id: "buffalo-breeds",
          label: "Buffalo Breeds",
          count: breeds.filter((b) => b.species === "BUFFALO").length,
        },
      ];

  const groupedBreeds = useMemo(() => {
    const groups: Record<BreedGroupCode, BreedDirectoryRecord[]> = {
      INDIAN_COW: [],
      INTERNATIONAL_CROSSBRED_COW: [],
      BUFFALO: [],
    };
    for (const b of filteredBreeds) {
      groups[b.breedGroup].push(b);
    }
    return groups;
  }, [filteredBreeds]);

  const filterControls = (
    <div className="flex flex-wrap items-center gap-3">
      {!isBreedTab && (
        <>
          <select
            aria-label="Filter by verified breed"
            value={selectedBreed}
            onChange={(e) => {
              setSelectedBreed(e.target.value);
              setPage(1);
            }}
            className="h-11 rounded-sm border border-gold/25 bg-charcoal px-3.5 text-xs text-ivory focus:border-gold focus:outline-none"
          >
            <option value="">All Breeds (Reference &amp; Farm)</option>
            {scopedBreeds.map((b) => (
              <option key={b.slug} value={b.slug}>
                {b.nameEn}
                {b.isPresentAtFarm ? " ★ Confirmed at Farm" : ""}
              </option>
            ))}
          </select>

          <select
            aria-label="Sort animals"
            value={sort}
            onChange={(e) => {
              setSort(e.target.value as LivestockSortOption);
              setPage(1);
            }}
            className="h-11 rounded-sm border border-gold/25 bg-charcoal px-3.5 text-xs text-ivory focus:border-gold focus:outline-none"
          >
            <option value="featured">Sort: Featured First</option>
            <option value="newest">Sort: Recently Added</option>
            <option value="name-asc">Sort: Name (A–Z)</option>
            <option value="name-desc">Sort: Name (Z–A)</option>
          </select>

          <button
            type="button"
            onClick={() => {
              setFeaturedOnly((f) => !f);
              setPage(1);
            }}
            aria-pressed={featuredOnly}
            className={`inline-flex h-11 items-center rounded-sm border px-3.5 text-xs font-medium transition cursor-pointer ${
              featuredOnly
                ? "border-gold bg-gold text-obsidian"
                : "border-gold/25 bg-charcoal text-ivory-muted hover:border-gold/55 hover:text-ivory"
            }`}
          >
            Featured Only
          </button>
        </>
      )}

      {hasActiveFilters && (
        <button
          type="button"
          onClick={resetAllFilters}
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
      {/* Cinematic Catalogue Header with Subtle Parallax Texture */}
      <section className="relative overflow-hidden border-b border-gold/20 bg-gradient-to-b from-[#0E1511] via-obsidian to-obsidian py-16 lg:py-22">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_78%_20%,rgba(214,182,110,0.14),transparent_55%)]"
        />
        <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl space-y-3">
              <p className="text-xs font-semibold tracking-[0.24em] text-gold uppercase">
                {eyebrow}
              </p>
              <h1 className="font-serif text-4xl leading-[1.1] text-ivory sm:text-5xl lg:text-6xl">
                {title}
              </h1>
              <p className="max-w-2xl text-sm leading-relaxed text-ivory-muted sm:text-base">
                {subtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {dataSource === "illustrative-fallback" ? (
                <Badge variant="gold" showDot>
                  Illustrative Preview Slots — Awaiting Confirmed Farm Records
                </Badge>
              ) : (
                <Badge variant="emerald" showDot>
                  Connected to Verified Farm Database
                </Badge>
              )}
              <Link href="/breeds">
                <Button variant="secondary" size="sm">
                  <BookOpen className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                  <span>Full Breed Directory</span>
                </Button>
              </Link>
            </div>
          </div>

          {/* Dedicated Section Navigation Tabs */}
          <div
            role="tablist"
            aria-label="Livestock Catalogue Sections"
            className="mt-10 flex flex-wrap gap-2 border-t border-gold/15 pt-6"
          >
            {sectionTabs.map((tab) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setFeaturedOnly(tab.id === "featured");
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

      {/* Main Search, Filter, Grid/List & Content Body */}
      <section className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-12 lg:py-16">
        {/* Toolbar */}
        <div className="flex flex-col gap-4 rounded-md border border-gold/20 bg-charcoal/80 p-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-1 items-center gap-3">
            <SearchBar
              value={search}
              onChange={(val) => {
                setSearch(val);
                setPage(1);
              }}
              placeholder={
                isBreedTab
                  ? "Search breeds by name, Punjabi title, or origin..."
                  : "Search by animal name, public ID, breed, or verified notes..."
              }
              resultCount={isBreedTab ? filteredBreeds.length : filteredAnimals.length}
              className="max-w-md"
            />

            {/* Mobile Filter Drawer Trigger */}
            {!isBreedTab && (
              <button
                type="button"
                onClick={() => setMobileFilterOpen(true)}
                aria-label="Open mobile filters"
                className="inline-flex h-11 shrink-0 items-center gap-2 rounded-sm border border-gold/35 bg-obsidian px-3.5 text-xs font-medium text-gold lg:hidden"
              >
                <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                <span>Filters</span>
              </button>
            )}
          </div>

          {/* Desktop Filters & Grid/List Switcher */}
          <div className="hidden items-center gap-3 lg:flex">
            {filterControls}
            {!isBreedTab && (
              <div
                role="group"
                aria-label="View mode"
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
            )}
          </div>
        </div>

        {/* Active Result Count & Filter Indicators */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-xs text-ivory-muted">
          <p aria-live="polite">
            Showing{" "}
            <strong className="font-semibold text-ivory">
              {isBreedTab ? filteredBreeds.length : filteredAnimals.length}
            </strong>{" "}
            {isBreedTab ? "educational breed profiles" : "livestock profiles"}
          </p>
          <div className="flex flex-wrap items-center gap-2">
            {search.trim() && (
              <Badge variant="gold">Search: &ldquo;{search.trim()}&rdquo;</Badge>
            )}
            {selectedBreed && <Badge variant="emerald">Breed Filter Active</Badge>}
            {featuredOnly && <Badge variant="gold">Featured Only</Badge>}
          </div>
        </div>

        {/* BREED TAXONOMY VIEW */}
        {isBreedTab ? (
          <div className="mt-8 space-y-12">
            <div className="rounded-md border border-emerald/40 bg-emerald/10 p-5 text-sm text-ivory-muted">
              <strong className="text-ivory">Educational Taxonomy Notice:</strong> This breed guide
              provides verified general agricultural information and is strictly separated from
              actual Ranja Dairy Farmer livestock inventory. A breed is shown as present at Ranja
              Dairy Farmer{" "}
              <strong className="text-gold-light">only when explicitly confirmed by the farm owner</strong>.
            </div>

            {(["INDIAN_COW", "INTERNATIONAL_CROSSBRED_COW", "BUFFALO"] as BreedGroupCode[]).map(
              (groupKey) => {
                const groupItems = groupedBreeds[groupKey];
                if (groupItems.length === 0) return null;
                return (
                  <div key={groupKey} className="space-y-5">
                    <div className="flex items-center justify-between border-b border-gold/20 pb-3">
                      <h2 className="font-serif text-2xl text-ivory sm:text-3xl">
                        {BREED_GROUP_LABELS[groupKey]}
                      </h2>
                      <span className="text-xs tracking-[0.16em] text-gold uppercase">
                        {groupItems.length} Breeds
                      </span>
                    </div>

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                      {groupItems.map((breed) => (
                        <TiltCard key={breed.slug} className="flex h-full flex-col">
                          <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-gold/15 bg-obsidian">
                            <Image
                              src={breed.imageUrl}
                              alt={breed.imageAlt}
                              fill
                              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                              className="object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <div className="absolute left-3 top-3 z-10 flex flex-wrap gap-1.5">
                              {breed.isPresentAtFarm ? (
                                <Badge variant="emerald" showDot>
                                  Confirmed at Ranja Dairy Farmer
                                </Badge>
                              ) : (
                                <Badge variant="neutral">Educational Reference</Badge>
                              )}
                            </div>
                          </div>
                          <div className="flex flex-1 flex-col p-5">
                            <div className="flex items-baseline justify-between gap-2">
                              <h3 className="font-serif text-2xl text-ivory">{breed.nameEn}</h3>
                              {breed.namePa && (
                                <span lang="pa" className="font-punjabi text-sm text-gold-light">
                                  {breed.namePa}
                                </span>
                              )}
                            </div>
                            <p className="mt-1 text-[11px] tracking-[0.12em] text-gold uppercase">
                              Origin: {breed.originRegion}
                            </p>
                            <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-ivory-muted">
                              {breed.summaryEn}
                            </p>
                            <div className="mt-auto pt-5">
                              <Link href={`/breeds/${breed.slug}`}>
                                <Button variant="secondary" size="sm" className="w-full">
                                  <span>Explore Breed Profile</span>
                                  <ArrowRight className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                                </Button>
                              </Link>
                            </div>
                          </div>
                        </TiltCard>
                      ))}
                    </div>
                  </div>
                );
              }
            )}
          </div>
        ) : paginatedAnimals.length === 0 ? (
          <div className="mt-8">
            <EmptyState
              title="No matching livestock profiles found"
              description="Try adjusting your search keywords or resetting active breed and featured filters. Only owner-confirmed animals appear once published."
              action={
                <Button variant="primary" size="sm" onClick={resetAllFilters}>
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
                  : "mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
              }
            >
              {paginatedAnimals.map((animal) => (
                <AnimalProfileCard
                  key={animal.id}
                  animal={animal}
                  viewMode={viewMode}
                  onEnquire={setEnquiryAnimal}
                />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <nav
                aria-label="Catalogue pagination"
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
      </section>

      {/* Mobile Filter Drawer */}
      {mobileFilterOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Livestock Filters"
          className="fixed inset-0 z-50 flex items-end bg-obsidian/85 backdrop-blur-sm lg:hidden"
        >
          <div className="w-full rounded-t-lg border-t border-gold/35 bg-charcoal p-6 shadow-2xl">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="font-serif text-xl text-ivory">Filter &amp; Sort Livestock</h2>
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                aria-label="Close filter drawer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-sm text-ivory-muted hover:text-ivory"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="space-y-4">{filterControls}</div>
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

      {/* Animal-Specific Enquiry Modal */}
      <AnimalEnquiryModal
        animal={enquiryAnimal}
        open={Boolean(enquiryAnimal)}
        onClose={() => setEnquiryAnimal(null)}
      />
    </div>
  );
}
