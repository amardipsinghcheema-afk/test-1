"use client";

import { ArrowRight, MessageSquare } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { TiltCard } from "@/components/home/TiltCard";
import { useLocale } from "@/components/providers/LocaleProvider";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import type { PublicDairyProduct } from "@/lib/products/queries";

export interface LuxuryProductCardProps {
  product: PublicDairyProduct;
  viewMode?: "grid" | "list";
  onEnquire: (product: PublicDairyProduct) => void;
}

export function LuxuryProductCard({
  product,
  viewMode = "grid",
  onEnquire,
}: LuxuryProductCardProps) {
  const { isPunjabi, dict, href } = useLocale();
  const detailHref = href(`/products/${product.slug}`);
  const primaryTitle = isPunjabi && product.namePa ? product.namePa : product.nameEn;
  const secondaryTitle = isPunjabi ? product.nameEn : product.namePa;
  const categoryTitle = isPunjabi && product.category.namePa ? product.category.namePa : product.category.nameEn;

  if (viewMode === "list") {
    return (
      <TiltCard className="flex flex-col sm:flex-row">
        <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden border-b border-gold/15 bg-obsidian sm:w-64 sm:border-b-0 sm:border-r">
          <Image
            src={product.primaryImage.url}
            alt={product.primaryImage.altText}
            fill
            sizes="(max-width: 640px) 100vw, 256px"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-x-3 top-3 z-10 flex flex-wrap items-center justify-between gap-1.5">
            <Badge variant={product.availabilityVariant} showDot>
              {product.availabilityLabel}
            </Badge>
            {product.show360Viewer && <Badge variant="gold">360°</Badge>}
          </div>
        </div>

        <div className="flex flex-1 flex-col justify-between p-6">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] font-semibold tracking-[0.18em] text-gold uppercase">
                {categoryTitle}
              </span>
              {product.productCode && (
                <span className="text-[11px] tracking-[0.12em] text-ivory-subtle uppercase">
                  {product.productCode}
                </span>
              )}
            </div>

            <div className="mt-1.5 flex flex-wrap items-baseline gap-3">
              <h3 className="font-serif text-2xl text-ivory">{primaryTitle}</h3>
              {secondaryTitle && (
                <span
                  lang={isPunjabi ? "en" : "pa"}
                  className={isPunjabi ? "text-xs text-ivory-subtle" : "font-punjabi text-sm text-gold-light"}
                >
                  {secondaryTitle}
                </span>
              )}
            </div>

            <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ivory-muted">
              {product.shortSummary}
            </p>

            {product.packagingSizes.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {product.packagingSizes.map((sz) => (
                  <span
                    key={sz.id}
                    className="rounded-sm border border-gold/25 bg-obsidian px-2.5 py-1 text-[11px] text-ivory-muted"
                  >
                    {sz.labelEn}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-gold/15 pt-4">
            <span className="text-xs font-medium tracking-[0.06em] text-gold uppercase">
              {product.formattedStartingPrice ?? dict.products.priceOnEnquiry}
            </span>
            <div className="flex items-center gap-2.5">
              <Button variant="secondary" size="sm" onClick={() => onEnquire(product)}>
                <MessageSquare className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                <span>{dict.nav.enquireNow}</span>
              </Button>
              <Link href={detailHref}>
                <Button variant="primary" size="sm">
                  <span>{dict.nav.viewDetails}</span>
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
          src={product.primaryImage.url}
          alt={product.primaryImage.altText}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-obsidian/25"
        />
        <div className="absolute inset-x-3 top-3 z-10 flex flex-wrap items-center justify-between gap-1.5">
          <Badge variant={product.availabilityVariant} showDot>
            {product.availabilityLabel}
          </Badge>
          {product.show360Viewer && <Badge variant="gold">360° View</Badge>}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-[11px] font-semibold tracking-[0.18em] text-gold uppercase">
          {categoryTitle}
        </p>
        <div className="mt-1 flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="font-serif text-2xl text-ivory">{primaryTitle}</h3>
          {secondaryTitle && (
            <span
              lang={isPunjabi ? "en" : "pa"}
              className={isPunjabi ? "text-xs text-ivory-subtle" : "font-punjabi text-xs text-gold-light"}
            >
              {secondaryTitle}
            </span>
          )}
        </div>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ivory-muted">
          {product.shortSummary}
        </p>

        {product.packagingSizes.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {product.packagingSizes.slice(0, 2).map((sz) => (
              <span
                key={sz.id}
                className="rounded-sm border border-gold/20 bg-obsidian/90 px-2 py-0.5 text-[10px] text-ivory-subtle"
              >
                {sz.variationType || sz.labelEn}
              </span>
            ))}
          </div>
        )}

        <div className="mt-auto pt-4">
          <p className="mb-3.5 border-t border-gold/15 pt-3 text-xs tracking-[0.06em] text-ivory-subtle uppercase">
            {product.formattedStartingPrice ?? dict.products.priceOnEnquiry}
          </p>
          <div className="grid grid-cols-2 gap-2.5">
            <Link href={detailHref} className="w-full">
              <Button variant="secondary" size="sm" className="w-full">
                {dict.nav.viewDetails}
              </Button>
            </Link>
            <Button variant="primary" size="sm" onClick={() => onEnquire(product)}>
              {dict.nav.enquireNow}
            </Button>
          </div>
        </div>
      </div>
    </TiltCard>
  );
}
