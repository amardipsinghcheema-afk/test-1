"use client";

import { MessageSquare, Phone } from "lucide-react";
import Link from "next/link";
import { useLocale } from "@/components/providers/LocaleProvider";
import { BRAND_INFO, getConfirmedTelHref } from "@/config/brand";

/**
 * Thumb-friendly sticky mobile action bar (360px - 767px) in English & Punjabi.
 */
export function MobileStickyBar() {
  const { dict, href } = useLocale();
  const confirmedTelHref = getConfirmedTelHref();

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-gold/25 bg-obsidian/94 px-3 py-2.5 backdrop-blur-lg md:hidden">
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
        {confirmedTelHref ? (
          <a
            href={confirmedTelHref}
            className="flex min-h-[44px] items-center justify-center gap-2 rounded-sm border border-gold/55 bg-charcoal px-3 text-xs font-medium tracking-[0.04em] text-ivory"
          >
            <Phone className="h-4 w-4 text-gold" aria-hidden="true" />
            <span>{BRAND_INFO.mobile}</span>
          </a>
        ) : (
          <Link
            href={href("/contact")}
            className="flex min-h-[44px] items-center justify-center gap-2 rounded-sm border border-gold/55 bg-charcoal px-3 text-xs font-medium tracking-[0.04em] text-ivory"
          >
            <Phone className="h-4 w-4 text-gold" aria-hidden="true" />
            <span>{BRAND_INFO.mobile}</span>
          </Link>
        )}
        <Link
          href={href("/contact")}
          className="flex min-h-[44px] items-center justify-center gap-2 rounded-sm bg-gold px-3 text-xs font-semibold tracking-[0.04em] text-obsidian"
        >
          <MessageSquare className="h-4 w-4" aria-hidden="true" />
          <span>{dict.nav.enquireNow}</span>
        </Link>
      </div>
    </div>
  );
}
