"use client";

import { MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { LanguageSelector } from "@/components/layout/LanguageSelector";
import { useLocale } from "@/components/providers/LocaleProvider";
import { BRAND_INFO, getConfirmedTelHref } from "@/config/brand";

export interface SiteFooterProps {
  socialLinks?: Array<{ label: string; url: string }>;
}

export function SiteFooter({ socialLinks = [] }: SiteFooterProps) {
  const { isPunjabi, dict, href } = useLocale();
  const confirmedTelHref = getConfirmedTelHref();

  const quickLinks = [
    { label: dict.nav.home, href: href("/") },
    { label: dict.nav.ourFarm, href: href("/about") },
    { label: dict.nav.ourCows, href: href("/cows") },
    { label: dict.nav.ourBuffaloes, href: href("/buffaloes") },
    { label: dict.nav.farmGallery, href: href("/gallery") },
    { label: dict.nav.virtualTour, href: href("/virtual-tour") },
    { label: dict.nav.contactUs, href: href("/contact") },
  ];

  const categoryLinks = [
    { label: dict.products.cowMilk, href: href("/products?category=cow-milk") },
    { label: dict.products.buffaloMilk, href: href("/products?category=buffalo-milk") },
    { label: dict.products.paneer, href: href("/products?category=paneer") },
    { label: dict.products.curd, href: href("/products?category=curd") },
    { label: dict.products.desiGhee, href: href("/products?category=desi-ghee") },
    { label: dict.products.butter, href: href("/products?category=butter") },
    { label: dict.products.lassi, href: href("/products?category=lassi") },
    { label: dict.products.buttermilk, href: href("/products?category=buttermilk") },
  ];

  return (
    <footer className="border-t border-gold/25 bg-obsidian text-ivory">
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-gold/45 to-transparent" />
      <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Official Brand Column */}
          <div className="space-y-4">
            <BrandLogo variant="horizontal" showEstablished href={href("/")} />
            <div className="space-y-1">
              <p className="font-serif text-lg italic text-gold-light">{dict.brand.tagline}</p>
              <p
                lang={isPunjabi ? "en" : "pa"}
                className={isPunjabi ? "text-xs italic text-ivory-muted" : "font-punjabi text-sm font-medium text-ivory"}
              >
                {dict.brand.secondaryTagline}
              </p>
            </div>
            <p className="text-xs leading-relaxed text-ivory-muted">
              {dict.brand.name} — {dict.brand.established}, {dict.brand.address}.
            </p>
            <div className="pt-1">
              <LanguageSelector />
            </div>
            {socialLinks.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-2">
                {socialLinks.map((social) => (
                  <a
                    key={social.url}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-sm border border-gold/30 px-3 py-1.5 text-xs text-ivory-muted transition hover:border-gold hover:text-gold"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Quick Navigation Links */}
          <div>
            <h3 className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">
              {dict.footer.quickNavigation}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ivory-muted">
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition hover:text-gold">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Dairy Product Categories (Official Terminology incl. ਮੱਖਣੀ) */}
          <div>
            <h3 className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">
              {dict.footer.dairyCategories}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ivory-muted">
              {categoryLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition hover:text-gold">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Official Verified Contact Details */}
          <div className="space-y-4">
            <h3 className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">
              {dict.footer.contactUs}
            </h3>
            <ul className="space-y-3.5 text-sm text-ivory-muted">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <span>
                  <strong className="block font-medium text-ivory">{dict.footer.addressLabel}</strong>
                  {dict.brand.address}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <span>
                  <strong className="block font-medium text-ivory">{dict.footer.mobileLabel}</strong>
                  {confirmedTelHref ? (
                    <a href={confirmedTelHref} className="transition hover:text-gold">
                      {BRAND_INFO.mobile}
                    </a>
                  ) : (
                    <span>{BRAND_INFO.mobile}</span>
                  )}
                </span>
              </li>
            </ul>
            <Link
              href={href("/contact")}
              className="mt-2 inline-flex min-h-[42px] items-center justify-center rounded-sm border border-gold/55 px-4 text-xs font-medium tracking-[0.08em] text-gold uppercase transition hover:bg-gold hover:text-obsidian"
            >
              {dict.footer.sendEnquiry}
            </Link>
          </div>
        </div>

        <div className="mt-14 space-y-3 border-t border-gold/15 pt-6 text-xs text-ivory-subtle">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <p>
              © {BRAND_INFO.establishedYear}–{new Date().getFullYear()} {dict.brand.name}.{" "}
              {dict.brand.established} • {dict.brand.address}.
            </p>
            <div className="flex flex-wrap items-center gap-5">
              <Link href={href("/privacy-policy")} className="transition hover:text-gold">
                {dict.footer.privacyPolicy}
              </Link>
              <Link href={href("/terms-and-conditions")} className="transition hover:text-gold">
                {dict.footer.termsConditions}
              </Link>
              <Link href="/admin/login" className="transition hover:text-gold">
                {dict.footer.adminLogin}
              </Link>
            </div>
          </div>
          <p className="text-[11px] text-ivory-subtle/75">{dict.footer.disclaimer}</p>
        </div>
      </div>
    </footer>
  );
}
