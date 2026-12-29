"use client";

import Image from "next/image";
import Link from "next/link";
import { useLocale } from "@/components/providers/LocaleProvider";
import { BRAND_INFO } from "@/config/brand";
import { cn } from "@/lib/cn";

export interface BrandLogoProps {
  variant?: "horizontal" | "stacked" | "compact";
  href?: string;
  showEstablished?: boolean;
  className?: string;
}

/**
 * Single-source bilingual brand logo slot for Ranja Dairy Farmer (EN & PA).
 */
export function BrandLogo({
  variant = "horizontal",
  href,
  showEstablished = false,
  className,
}: BrandLogoProps) {
  const { isPunjabi, dict, href: localizeHref } = useLocale();
  const iconSize = variant === "stacked" ? 64 : variant === "compact" ? 36 : 44;
  const resolvedHref = href !== undefined ? href : localizeHref("/");

  const content = (
    <span
      className={cn(
        "group inline-flex items-center gap-3 select-none",
        variant === "stacked" && "flex-col text-center gap-2.5",
        className
      )}
    >
      <span className="relative shrink-0 transition-transform duration-300 group-hover:scale-[1.03]">
        <Image
          src={BRAND_INFO.logoPlaceholderSrc}
          alt={`${dict.brand.name} Logo`}
          width={iconSize}
          height={iconSize}
          priority
          className="object-contain"
        />
      </span>
      {variant !== "compact" && (
        <span className={cn("flex flex-col leading-none", variant === "stacked" && "items-center")}>
          <span className="font-serif text-lg tracking-[0.06em] text-ivory sm:text-xl">
            {isPunjabi ? "ਰਾਂਝਾ" : "RANJA"}
          </span>
          <span className="mt-1 text-[10px] font-medium tracking-[0.22em] text-gold uppercase">
            {isPunjabi ? "ਡੇਅਰੀ ਫਾਰਮਰ" : "DAIRY FARMER"}
          </span>
          {showEstablished && (
            <span className="mt-1.5 text-[10px] tracking-[0.18em] text-ivory-muted uppercase">
              {dict.brand.established} • {dict.brand.address}
            </span>
          )}
        </span>
      )}
    </span>
  );

  if (!resolvedHref) return content;

  return (
    <Link
      href={resolvedHref}
      aria-label={`${dict.brand.name} — ${dict.nav.home}`}
      className="inline-flex rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
    >
      {content}
    </Link>
  );
}
