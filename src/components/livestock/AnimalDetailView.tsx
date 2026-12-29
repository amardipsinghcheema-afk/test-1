"use client";

import { ArrowLeft, BookOpen, Calendar, MapPin, MessageSquare, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { AnimalEnquiryModal } from "@/components/livestock/AnimalEnquiryModal";
import { AnimalProfileCard } from "@/components/livestock/AnimalProfileCard";
import { LivestockMediaGallery } from "@/components/livestock/LivestockMediaGallery";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BRAND_INFO } from "@/config/brand";
import type { PublicAnimalRecord } from "@/lib/livestock/queries";

export interface AnimalDetailViewProps {
  animal: PublicAnimalRecord;
  related: PublicAnimalRecord[];
}

export function AnimalDetailView({ animal, related }: AnimalDetailViewProps) {
  const [enquiryTarget, setEnquiryTarget] = useState<PublicAnimalRecord | null>(null);
  const isBuffalo = animal.species === "BUFFALO";
  const backHref = isBuffalo ? "/buffaloes" : "/cows";
  const backLabel = isBuffalo ? "Back to Our Buffaloes" : "Back to Our Cows";
  const attributeEntries = Object.entries(animal.verifiedAttributes);

  return (
    <div className="bg-obsidian py-12 lg:py-16">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-xs text-ivory-muted">
          <Link href="/" className="hover:text-gold">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link href="/livestock" className="hover:text-gold">
            Livestock
          </Link>
          <span aria-hidden="true">/</span>
          <Link href={backHref} className="hover:text-gold">
            {isBuffalo ? "Our Buffaloes" : "Our Cows"}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-gold">{animal.nameEn}</span>
        </nav>

        {/* Main Profile Layout */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Interactive Multi-Angle Gallery (7 cols) */}
          <div className="lg:col-span-7">
            <LivestockMediaGallery
              images={animal.gallery}
              animalName={animal.nameEn}
              isIllustrative={animal.isIllustrative}
            />
          </div>

          {/* Verified Animal Profile Details (5 cols) */}
          <div className="space-y-6 lg:col-span-5">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant={isBuffalo ? "emerald" : "gold"} showDot>
                  {isBuffalo ? "Our Buffaloes" : "Our Cows"}
                </Badge>
                {animal.isFeatured && <Badge variant="gold">Featured Animal</Badge>}
                {animal.publicIdentifier && (
                  <Badge variant="neutral">Public ID: {animal.publicIdentifier}</Badge>
                )}
              </div>

              <h1 className="font-serif text-4xl leading-[1.12] text-ivory sm:text-5xl">
                {animal.nameEn}
              </h1>
              {animal.namePa && (
                <p lang="pa" className="font-punjabi text-lg text-gold-light">
                  {animal.namePa}
                </p>
              )}
            </div>

            <p className="text-base leading-relaxed text-ivory-muted">{animal.verifiedSummary}</p>

            {/* Verified Breed & Optional Confirmed Age */}
            <Card>
              <CardContent className="divide-y divide-gold/15 pt-5">
                <div className="flex items-center justify-between gap-4 pb-3.5 text-sm">
                  <span className="text-ivory-subtle">Verified Breed</span>
                  {animal.breed ? (
                    <Link
                      href={`/breeds/${animal.breed.slug}`}
                      className="inline-flex items-center gap-1.5 font-medium text-gold underline-offset-4 hover:underline"
                    >
                      <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{animal.breed.nameEn}</span>
                    </Link>
                  ) : (
                    <span className="text-ivory-muted">Pending Owner Confirmation</span>
                  )}
                </div>

                {animal.ageLabel && (
                  <div className="flex items-center justify-between gap-4 py-3.5 text-sm">
                    <span className="text-ivory-subtle">Verified Age</span>
                    <span className="font-medium text-ivory">{animal.ageLabel}</span>
                  </div>
                )}

                <div className="flex items-center justify-between gap-4 py-3.5 text-sm">
                  <span className="text-ivory-subtle">Farm Origin</span>
                  <span className="inline-flex items-center gap-1.5 text-ivory">
                    <MapPin className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                    {BRAND_INFO.businessName}, {BRAND_INFO.address}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-4 pt-3.5 text-sm">
                  <span className="text-ivory-subtle">Farm Heritage</span>
                  <span className="inline-flex items-center gap-1.5 text-ivory-muted">
                    <Calendar className="h-3.5 w-3.5 text-emerald-light" aria-hidden="true" />
                    {BRAND_INFO.establishedBadge}
                  </span>
                </div>
              </CardContent>
            </Card>

            {/* General Characteristics & Public Farm Information */}
            {animal.generalCharacteristics && (
              <div className="space-y-2 rounded-md border border-gold/20 bg-charcoal/80 p-5">
                <h2 className="text-xs font-semibold tracking-[0.18em] text-gold uppercase">
                  General Characteristics
                </h2>
                <p className="text-sm leading-relaxed text-ivory-muted">
                  {animal.generalCharacteristics}
                </p>
              </div>
            )}

            {animal.publicFarmNotes && (
              <div className="space-y-2 rounded-md border border-emerald/30 bg-emerald/10 p-5">
                <h2 className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-ivory uppercase">
                  <ShieldCheck className="h-4 w-4 text-emerald-light" aria-hidden="true" />
                  <span>Public Farm Stewardship Note</span>
                </h2>
                <p className="text-sm leading-relaxed text-ivory-muted">{animal.publicFarmNotes}</p>
              </div>
            )}

            {attributeEntries.length > 0 && (
              <div className="rounded-md border border-gold/15 bg-charcoal/60 p-5">
                <h2 className="mb-3 text-xs font-semibold tracking-[0.18em] text-gold uppercase">
                  Verified Public Details
                </h2>
                <dl className="space-y-2.5 text-xs">
                  {attributeEntries.map(([key, value]) => (
                    <div key={key} className="flex items-baseline justify-between gap-4 border-b border-gold/10 pb-2 last:border-b-0 last:pb-0">
                      <dt className="text-ivory-subtle">{key}</dt>
                      <dd className="text-right font-medium text-ivory">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            {/* Primary Enquiry CTA (Enquiry Only — Zero Bidding/Purchasing) */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button
                variant="primary"
                size="lg"
                className="flex-1"
                onClick={() => setEnquiryTarget(animal)}
              >
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
                <span>Enquire About This Animal</span>
              </Button>
              <Link href={backHref}>
                <Button variant="secondary" size="lg">
                  <ArrowLeft className="h-4 w-4 text-gold" aria-hidden="true" />
                  <span>{backLabel}</span>
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Related Animals */}
        {related.length > 0 && (
          <section aria-label="Related Animals" className="mt-20 border-t border-gold/20 pt-16">
            <SectionHeading
              eyebrow="Continue Exploring"
              title="Related Livestock Profiles"
              subtitle="Other animals in the Ranja Dairy Farmer catalogue."
            />
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <AnimalProfileCard
                  key={item.id}
                  animal={item}
                  onEnquire={setEnquiryTarget}
                />
              ))}
            </div>
          </section>
        )}
      </div>

      <AnimalEnquiryModal
        animal={enquiryTarget}
        open={Boolean(enquiryTarget)}
        onClose={() => setEnquiryTarget(null)}
      />
    </div>
  );
}
