"use client";

import { useState } from "react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { LivestockCard } from "@/components/cards/LivestockCard";
import { ProductCard } from "@/components/cards/ProductCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { DataTable, type DataTableColumn } from "@/components/ui/DataTable";
import { EmptyState } from "@/components/ui/EmptyState";
import { FilterBar } from "@/components/ui/FilterBar";
import { Input, Select, Textarea } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { SearchBar } from "@/components/ui/SearchBar";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Skeleton } from "@/components/ui/Skeleton";
import { BRAND_COLORS, BRAND_INFO } from "@/config/brand";

interface SampleAdminRow {
  id: string;
  title: string;
  module: string;
  status: "Draft" | "Verified Slot";
  locale: string;
}

const SAMPLE_ADMIN_ROWS: SampleAdminRow[] = [
  {
    id: "slot-1",
    title: "[Illustrative Product Slot 01]",
    module: "Dairy Products",
    status: "Draft",
    locale: "EN / PA",
  },
  {
    id: "slot-2",
    title: "[Illustrative Cow Profile Slot 01]",
    module: "Our Cows",
    status: "Draft",
    locale: "EN / PA",
  },
  {
    id: "slot-3",
    title: "[Illustrative Buffalo Profile Slot 01]",
    module: "Our Buffaloes",
    status: "Verified Slot",
    locale: "EN / PA",
  },
];

const ADMIN_COLUMNS: DataTableColumn<SampleAdminRow>[] = [
  { key: "title", header: "Entry Title (Illustrative)", render: (row) => row.title },
  {
    key: "module",
    header: "Module",
    render: (row) => <Badge variant="neutral">{row.module}</Badge>,
  },
  {
    key: "locale",
    header: "Languages",
    render: (row) => <span className="text-xs text-ivory-muted">{row.locale}</span>,
  },
  {
    key: "status",
    header: "Publish State",
    align: "right",
    render: (row) => (
      <Badge variant={row.status === "Verified Slot" ? "emerald" : "gold"} showDot>
        {row.status}
      </Badge>
    ),
  },
];

const COLOR_SWATCHES = [
  { name: "Jet Black", hex: BRAND_COLORS.jetBlack, role: "Primary Obsidian Canvas" },
  { name: "Charcoal", hex: BRAND_COLORS.charcoal, role: "Elevated Cards & Admin Panels" },
  { name: "Champagne Gold", hex: BRAND_COLORS.champagneGold, role: "Luxury CTAs & Hairlines" },
  { name: "Emerald Green", hex: BRAND_COLORS.emeraldGreen, role: "Organic & Verified Status" },
  { name: "Warm Ivory", hex: BRAND_COLORS.warmIvory, role: "Editorial Typography" },
];

export default function DesignSystemPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [enquiryModalOpen, setEnquiryModalOpen] = useState(false);
  const [enquirySubject, setEnquirySubject] = useState("");

  const openEnquiryFor = (subject: string) => {
    setEnquirySubject(subject);
    setEnquiryModalOpen(true);
  };

  return (
    <div className="mx-auto max-w-[1440px] space-y-20 px-4 py-14 sm:px-6 lg:px-12 lg:py-20">
      {/* Header */}
      <div className="space-y-4 border-b border-gold/20 pb-10">
        <Badge variant="gold" showDot>
          Phase 2 Interactive Component Library
        </Badge>
        <h1 className="font-serif text-4xl text-ivory sm:text-5xl">
          {BRAND_INFO.businessName} — Design System
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed text-ivory-muted sm:text-base">
          Interactive living specification for every reusable component defined in Phase 1. All
          cards and table entries below use clearly labeled illustrative slots—zero fabricated
          breeds, prices, yields, or certifications.
        </p>
      </div>

      {/* 1. Brand Logo Lockups & Color Palette */}
      <section className="space-y-8">
        <SectionHeading
          eyebrow="01 • Brand Identity"
          title="Locked Palette & Editable Logo Slot"
          subtitle="Swap /public/brand/logo-placeholder.svg with your approved master vector logo to update every lockup automatically."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <Card>
            <CardContent className="flex flex-col items-center justify-center gap-3 py-10">
              <BrandLogo variant="horizontal" href="" />
              <span className="text-xs text-ivory-subtle">Primary Header Lockup</span>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex flex-col items-center justify-center gap-3 py-10">
              <BrandLogo variant="stacked" showEstablished href="" />
              <span className="text-xs text-ivory-subtle">Stacked Heritage Crest</span>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex flex-col items-center justify-center gap-3 py-10">
              <BrandLogo variant="compact" href="" />
              <span className="text-xs text-ivory-subtle">Compact Mobile &amp; Favicon Mark</span>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {COLOR_SWATCHES.map((swatch) => (
            <Card key={swatch.hex} className="overflow-hidden">
              <div
                className="h-24 w-full border-b border-gold/15"
                style={{ backgroundColor: swatch.hex }}
              />
              <div className="p-4">
                <p className="font-serif text-base text-ivory">{swatch.name}</p>
                <p className="mt-0.5 font-mono text-xs text-gold">{swatch.hex}</p>
                <p className="mt-1 text-[11px] text-ivory-subtle">{swatch.role}</p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* 2. Buttons & Status Indicators */}
      <section className="space-y-8">
        <SectionHeading eyebrow="02 • Controls & Feedback" title="Buttons & Status Indicators" />
        <Card>
          <CardContent className="space-y-6 pt-6">
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="primary">Primary Gold CTA</Button>
              <Button variant="secondary">Secondary Outline</Button>
              <Button variant="emerald">Emerald Confirm</Button>
              <Button variant="ghost">Ghost Action</Button>
              <Button variant="primary" isLoading>
                Saving
              </Button>
              <Button variant="primary" disabled>
                Disabled
              </Button>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 border-t border-gold/15 pt-5">
              <Badge variant="emerald" showDot>
                Available / Published
              </Badge>
              <Badge variant="gold" showDot>
                New Enquiry / Pending
              </Badge>
              <Badge variant="neutral" showDot>
                Draft (Unpublished)
              </Badge>
              <Badge variant="unavailable" showDot>
                Unavailable
              </Badge>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* 3. Search & Filter Panel */}
      <section className="space-y-8">
        <SectionHeading eyebrow="03 • Discovery Controls" title="Search & Filter Primitives" />
        <Card>
          <CardContent className="space-y-4 pt-6">
            <SearchBar
              value={searchQuery}
              onChange={setSearchQuery}
              placeholder="Search verified products or livestock..."
              resultCount={3}
            />
            <FilterBar
              selectedValue={activeFilter}
              onSelect={setActiveFilter}
              showReset={activeFilter !== "all" || searchQuery.length > 0}
              onReset={() => {
                setActiveFilter("all");
                setSearchQuery("");
              }}
              options={[
                { value: "all", label: "All Entries" },
                { value: "products", label: "Dairy Products" },
                { value: "cows", label: "Our Cows" },
                { value: "buffaloes", label: "Our Buffaloes" },
              ]}
            />
          </CardContent>
        </Card>
      </section>

      {/* 4. Luxury Product & Livestock Cards */}
      <section className="space-y-8">
        <SectionHeading
          eyebrow="04 • Domain Cards"
          title="Dairy Product & Livestock Profile Cards"
          subtitle="All fields gracefully hide or fall back when optional owner data is not yet supplied."
        />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <ProductCard
            name="Illustrative Dairy Product Slot"
            categoryName="Potential Category"
            shortSummary="Owner-confirmed product description will appear here once published via the Admin Console."
            has360View
            onEnquire={() => openEnquiryFor("Illustrative Dairy Product Slot")}
          />
          <LivestockCard
            species="COW"
            name="Illustrative Cow Profile"
            verifiedBreedLabel="Pending Owner Confirmation"
            tagCode="SLOT-C01"
            summary="Verified animal care notes and interactive farm gallery will load from PostgreSQL."
            onViewDetails={() => openEnquiryFor("Illustrative Cow Profile")}
          />
          <LivestockCard
            species="BUFFALO"
            name="Illustrative Buffalo Profile"
            verifiedBreedLabel="Pending Owner Confirmation"
            tagCode="SLOT-B01"
            summary="Dedicated buffalo profile styled in cohesive harmony with emerald heritage accents."
            onViewDetails={() => openEnquiryFor("Illustrative Buffalo Profile")}
          />
        </div>
      </section>

      {/* 5. Admin Data Table & Loading / Empty States */}
      <section className="space-y-8">
        <SectionHeading
          eyebrow="05 • Enterprise Admin & Resilience"
          title="Admin Tables, Loading Shimmers & Empty States"
        />
        <DataTable columns={ADMIN_COLUMNS} rows={SAMPLE_ADMIN_ROWS} rowKey={(r) => r.id} />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <EmptyState
            title="Verified Records Coming Soon"
            description="Only owner-confirmed livestock and dairy products are published on Ranja Dairy Farmer."
            action={
              <Button variant="secondary" size="sm" onClick={() => openEnquiryFor("General Enquiry")}>
                Contact Farm Directly
              </Button>
            }
          />
          <Card>
            <CardContent className="space-y-4 pt-6">
              <p className="text-xs font-semibold tracking-[0.16em] text-gold uppercase">
                Loading Skeleton Pattern
              </p>
              <Skeleton className="h-32 w-full" />
              <Skeleton className="h-5 w-2/3" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-4/5" />
            </CardContent>
          </Card>
        </div>
      </section>

      {/* 6. Interactive Enquiry Modal Preview */}
      <Modal
        open={enquiryModalOpen}
        onClose={() => setEnquiryModalOpen(false)}
        title="Customer Enquiry Preview"
        subtitle={`Context: ${enquirySubject || BRAND_INFO.businessName}`}
      >
        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            setEnquiryModalOpen(false);
          }}
        >
          <Input id="demo-name" label="Full Name" placeholder="Enter your name" required />
          <Input id="demo-phone" label="Mobile Number" placeholder="e.g. 10-digit mobile" required />
          <Select id="demo-lang" label="Preferred Language">
            <option value="en">English</option>
            <option value="pa">ਪੰਜਾਬੀ (Punjabi)</option>
          </Select>
          <Textarea
            id="demo-msg"
            label="Enquiry Message"
            placeholder="Share your enquiry details for Ranja Dairy Farmer..."
            required
          />
          <div className="flex justify-end gap-3 pt-2">
            <Button type="button" variant="ghost" onClick={() => setEnquiryModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Close Preview
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
