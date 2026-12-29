"use client";

import { ArrowRight, MessageSquare } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { TiltCard } from "@/components/home/TiltCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import type { PublicAnimalRecord } from "@/lib/livestock/queries";

export interface AnimalProfileCardProps {
  animal: PublicAnimalRecord;
  viewMode?: "grid" | "list";
  onEnquire: (animal: PublicAnimalRecord) => void;
}

export function AnimalProfileCard({
  animal,
  viewMode = "grid",
  onEnquire,
}: AnimalProfileCardProps) {
  const isBuffalo = animal.species === "BUFFALO";
  const detailHref = isBuffalo ? `/buffaloes/${animal.slug}` : `/cows/${animal.slug}`;

  if (viewMode === "list") {
    return (
      <TiltCard className="flex flex-col sm:flex-row">
        <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden border-b border-gold/15 sm:w-64 sm:border-b-0 sm:border-r">
          <Image
            src={animal.primaryImage.url}
            alt={animal.primaryImage.altText}
            fill
            sizes="(max-width: 640px) 100vw, 256px"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
          <div className="absolute left-3 top-3 z-10 flex flex-wrap gap-1.5">
            <Badge variant={isBuffalo ? "emerald" : "gold"} showDot>
              {isBuffalo ? "Our Buffaloes" : "Our Cows"}
            </Badge>
          </div>
        </div>

        <div className="flex flex-1 flex-col justify-between p-6">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                {animal.publicIdentifier && (
                  <span className="text-[11px] font-semibold tracking-[0.16em] text-gold uppercase">
                    ID: {animal.publicIdentifier}
                  </span>
                )}
                {animal.isFeatured && <Badge variant="gold">Featured</Badge>}
                {animal.isIllustrative && <Badge variant="neutral">Illustrative Slot</Badge>}
              </div>
              {animal.breed && (
                <Link
                  href={`/breeds/${animal.breed.slug}`}
                  className="text-xs font-medium text-emerald-light underline-offset-4 hover:underline"
                >
                  Breed: {animal.breed.nameEn}
                </Link>
              )}
            </div>

            <h3 className="mt-2 font-serif text-2xl text-ivory">{animal.nameEn}</h3>
            {animal.namePa && (
              <p lang="pa" className="font-punjabi mt-0.5 text-sm text-gold-light">
                {animal.namePa}
              </p>
            )}
            <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ivory-muted">
              {animal.verifiedSummary}
            </p>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-gold/15 pt-4">
            <span className="text-xs text-ivory-subtle">
              {animal.breed
                ? `Confirmed Breed: ${animal.breed.nameEn}`
                : "Breed Classification: Confirmed by Owner"}
            </span>
            <div className="flex items-center gap-2.5">
              <Button variant="secondary" size="sm" onClick={() => onEnquire(animal)}>
                <MessageSquare className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                <span>Enquire</span>
              </Button>
              <Link href={detailHref}>
                <Button variant="primary" size="sm">
                  <span>View Details</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </TiltCard>
    );
  }

  return (
    <TiltCard className="flex h-full flex-col">
      <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-gold/15 bg-obsidian">
        <Image
          src={animal.primaryImage.url}
          alt={animal.primaryImage.altText}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal/85 via-transparent to-obsidian/30"
        />
        <div className="absolute left-3 top-3 z-10 flex flex-wrap gap-1.5">
          <Badge variant={isBuffalo ? "emerald" : "gold"} showDot>
            {isBuffalo ? "Buffalo" : "Cow"}
          </Badge>
          {animal.isFeatured && <Badge variant="gold">Featured</Badge>}
        </div>
        {animal.isIllustrative && (
          <div className="absolute right-3 top-3 z-10">
            <Badge variant="neutral">Illustrative</Badge>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2 text-[11px] tracking-[0.14em] uppercase">
          <span className="font-semibold text-gold">
            {animal.breed ? animal.breed.nameEn : "Breed Pending Confirmation"}
          </span>
          {animal.publicIdentifier && (
            <span className="text-ivory-subtle">{animal.publicIdentifier}</span>
          )}
        </div>

        <h3 className="mt-1.5 font-serif text-2xl text-ivory">{animal.nameEn}</h3>
        {animal.namePa && (
          <p lang="pa" className="font-punjabi mt-0.5 text-xs text-gold-light">
            {animal.namePa}
          </p>
        )}

        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-ivory-muted">
          {animal.verifiedSummary}
        </p>

        <div className="mt-auto grid grid-cols-2 gap-2.5 pt-5">
          <Link href={detailHref} className="w-full">
            <Button variant="primary" size="sm" className="w-full">
              <span>View Details</span>
            </Button>
          </Link>
          <Button variant="secondary" size="sm" onClick={() => onEnquire(animal)}>
            Enquire
          </Button>
        </div>
      </div>
    </TiltCard>
  );
}
