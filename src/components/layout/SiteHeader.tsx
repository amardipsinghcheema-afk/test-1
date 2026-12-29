"use client";

import { ChevronDown, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { LanguageSelector } from "@/components/layout/LanguageSelector";
import { useLocale } from "@/components/providers/LocaleProvider";
import { Button } from "@/components/ui/Button";
import { BRAND_INFO } from "@/config/brand";
import { cn } from "@/lib/cn";

export function SiteHeader() {
  const pathname = usePathname();
  const { isPunjabi, dict, href } = useLocale();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  const navItems = [
    { key: "home", label: dict.nav.home, href: href("/") },
    { key: "farm", label: dict.nav.ourFarm, href: href("/about") },
    {
      key: "livestock",
      label: dict.nav.cowsAndBuffaloes,
      href: href("/livestock"),
      children: [
        {
          label: dict.nav.completeLivestock,
          description: isPunjabi
            ? "ਸਾਰੀਆਂ ਗਾਵਾਂ, ਮੱਝਾਂ, ਖ਼ਾਸ ਪਸ਼ੂ ਅਤੇ ਨਸਲਾਂ ਖੋਜੋ"
            : "Search all cows, buffaloes, featured animals & breeds",
          href: href("/livestock"),
        },
        {
          label: dict.nav.ourCows,
          description: isPunjabi
            ? "ਪ੍ਰਮਾਣਿਤ ਗਾਵਾਂ ਦੀ ਜਾਣਕਾਰੀ ਅਤੇ ਤਸਵੀਰਾਂ"
            : "Verified dairy cow profiles and heritage photography",
          href: href("/cows"),
        },
        {
          label: dict.nav.ourBuffaloes,
          description: isPunjabi
            ? "ਪ੍ਰਮਾਣਿਤ ਮੱਝਾਂ ਦੀ ਜਾਣਕਾਰੀ ਅਤੇ ਫਾਰਮ ਦੇਖਭਾਲ"
            : "Verified buffalo profiles and farm care showcase",
          href: href("/buffaloes"),
        },
        {
          label: dict.nav.breedGuide,
          description: isPunjabi
            ? "ਭਾਰਤੀ ਅਤੇ ਅੰਤਰਰਾਸ਼ਟਰੀ ਡੇਅਰੀ ਨਸਲਾਂ ਦੀ ਜਾਣਕਾਰੀ"
            : "Educational taxonomy of Indian & international breeds",
          href: href("/breeds"),
        },
      ],
    },
    {
      key: "products",
      label: dict.nav.dairyProducts,
      href: href("/products"),
      children: [
        {
          label: dict.nav.allDairyProducts,
          description: isPunjabi ? "ਸਾਰੇ ਡੇਅਰੀ ਉਤਪਾਦ ਵੇਖੋ" : "Complete dairy collection overview",
          href: href("/products"),
        },
        { label: dict.products.cowMilk, href: href("/products?category=cow-milk") },
        { label: dict.products.buffaloMilk, href: href("/products?category=buffalo-milk") },
        { label: dict.products.paneer, href: href("/products?category=paneer") },
        { label: dict.products.curd, href: href("/products?category=curd") },
        { label: dict.products.desiGhee, href: href("/products?category=desi-ghee") },
        { label: dict.products.butter, href: href("/products?category=butter") },
        { label: dict.products.lassi, href: href("/products?category=lassi") },
        { label: dict.products.buttermilk, href: href("/products?category=buttermilk") },
      ],
    },
    { key: "gallery", label: dict.nav.farmGallery, href: href("/gallery") },
    { key: "contact", label: dict.nav.contactUs, href: href("/contact") },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onPointerDown = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const normalizedPathname = (pathname || "/").replace(/^\/pa(?=\/|$)/, "") || "/";

  const isNavItemActive = (targetHref: string, children?: { href: string }[]) => {
    const cleanTarget = targetHref.replace(/^\/pa(?=\/|$)/, "") || "/";
    if (normalizedPathname === cleanTarget) return true;
    if (
      children?.some((c) => {
        const cleanChild = c.href.split("?")[0]?.replace(/^\/pa(?=\/|$)/, "") || "/";
        return normalizedPathname === cleanChild;
      })
    ) {
      return true;
    }
    return false;
  };

  return (
    <>
      <header
        ref={navRef}
        className={cn(
          "sticky top-0 z-50 w-full transition-all duration-300",
          scrolled
            ? "luxury-glass border-b border-gold/25 shadow-[0_12px_36px_rgba(0,0,0,0.55)]"
            : "border-b border-gold/15 bg-obsidian/80 backdrop-blur-md"
        )}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-sm focus:bg-gold focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-obsidian"
        >
          {dict.nav.skipToContent}
        </a>

        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-6 lg:h-20 lg:px-8">
          <BrandLogo variant="horizontal" href={href("/")} />

          {/* Desktop Primary Navigation with Luxury Dropdowns */}
          <nav aria-label="Primary Navigation" className="hidden items-center gap-0.5 xl:flex">
            {navItems.map((item) => {
              const active = isNavItemActive(item.href, item.children);
              const hasChildren = Boolean(item.children && item.children.length > 0);
              const isOpen = openDropdown === item.key;

              if (!hasChildren) {
                return (
                  <Link
                    key={item.key}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative whitespace-nowrap px-3 py-2 text-sm tracking-[0.02em] transition-colors duration-200",
                      active ? "font-medium text-gold" : "text-ivory-muted hover:text-ivory"
                    )}
                  >
                    {item.label}
                    {active && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-3 -bottom-[1px] h-[2px] bg-gradient-to-r from-transparent via-gold to-transparent"
                      />
                    )}
                  </Link>
                );
              }

              return (
                <div
                  key={item.key}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.key)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-haspopup="menu"
                    onClick={() => setOpenDropdown(isOpen ? null : item.key)}
                    className={cn(
                      "relative inline-flex items-center gap-1 whitespace-nowrap px-3 py-2 text-sm tracking-[0.02em] transition-colors duration-200 cursor-pointer",
                      active || isOpen ? "font-medium text-gold" : "text-ivory-muted hover:text-ivory"
                    )}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      aria-hidden="true"
                      className={cn(
                        "h-3.5 w-3.5 transition-transform duration-200",
                        isOpen && "rotate-180 text-gold"
                      )}
                    />
                    {active && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-3 -bottom-[1px] h-[2px] bg-gradient-to-r from-transparent via-gold to-transparent"
                      />
                    )}
                  </button>

                  {isOpen && (
                    <div role="menu" className="absolute left-0 top-full w-64 pt-2">
                      <div className="overflow-hidden rounded-md border border-gold/25 bg-charcoal/98 p-2 shadow-[0_24px_60px_rgba(0,0,0,0.72)] backdrop-blur-xl">
                        <div className="mb-1 h-[1px] w-full bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
                        {item.children?.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            role="menuitem"
                            onClick={() => setOpenDropdown(null)}
                            className="block rounded-sm px-3.5 py-2 transition-colors hover:bg-gold/10"
                          >
                            <span className="block text-sm font-medium text-ivory hover:text-gold">
                              {child.label}
                            </span>
                            {"description" in child && child.description && (
                              <span className="mt-0.5 block text-[11px] leading-snug text-ivory-subtle">
                                {child.description}
                              </span>
                            )}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Desktop Right Language Selector + CTA */}
          <div className="hidden items-center gap-2.5 xl:flex">
            <LanguageSelector />
            <Link href={href("/contact")}>
              <Button variant="primary" size="sm">
                {dict.nav.enquireNow}
              </Button>
            </Link>
          </div>

          {/* Tablet / Mobile Controls: Convenient Language Selector + Menu Button */}
          <div className="flex items-center gap-2 xl:hidden">
            <LanguageSelector />
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-gold/35 text-gold transition hover:bg-gold/10"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Responsive Mobile & Tablet Drawer */}
      {mobileOpen && (
        <div className="fixed inset-x-0 top-16 bottom-0 z-[60] overflow-y-auto border-t border-gold/20 bg-obsidian/98 px-5 py-6 backdrop-blur-xl xl:hidden">
          <nav aria-label="Mobile Navigation" className="mx-auto flex max-w-lg flex-col gap-1">
            {navItems.map((item) => {
              const active = isNavItemActive(item.href, item.children);
              const hasChildren = Boolean(item.children && item.children.length > 0);
              const expanded = mobileExpanded === item.key;

              if (!hasChildren) {
                return (
                  <Link
                    key={item.key}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "flex min-h-[48px] items-center justify-between border-b border-gold/10 px-2 font-serif text-xl transition",
                      active ? "text-gold" : "text-ivory hover:text-gold"
                    )}
                  >
                    <span>{item.label}</span>
                  </Link>
                );
              }

              return (
                <div key={item.key} className="border-b border-gold/10">
                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() => setMobileExpanded(expanded ? null : item.key)}
                    className={cn(
                      "flex min-h-[48px] w-full items-center justify-between px-2 font-serif text-xl transition",
                      active || expanded ? "text-gold" : "text-ivory"
                    )}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={cn("h-4 w-4 transition-transform", expanded && "rotate-180")}
                    />
                  </button>
                  {expanded && (
                    <div className="mb-3 flex flex-col gap-1 pl-4">
                      {item.children?.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={() => setMobileOpen(false)}
                          className="flex min-h-[42px] items-center text-sm text-ivory-muted hover:text-gold"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            <div className="mt-6 space-y-3">
              <Link
                href={href("/contact")}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[48px] w-full items-center justify-center rounded-sm bg-gold px-5 font-sans text-sm font-semibold text-obsidian"
              >
                {dict.nav.enquireNow}
              </Link>
              <p className="text-center text-xs tracking-[0.1em] text-ivory-subtle">
                {dict.brand.name} • {dict.brand.address} • {BRAND_INFO.mobile}
              </p>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
