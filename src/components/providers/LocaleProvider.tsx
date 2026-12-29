"use client";

import { usePathname, useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { SupportedLocale } from "@/config/brand";
import {
  DICTIONARIES,
  localizePath,
  type BilingualDictionary,
} from "@/lib/i18n/dictionaries";

interface LocaleContextValue {
  locale: SupportedLocale;
  isPunjabi: boolean;
  dict: BilingualDictionary;
  href: (path: string) => string;
  switchLocale: (nextLocale: SupportedLocale) => void;
}

const LocaleContext = createContext<LocaleContextValue>({
  locale: "en",
  isPunjabi: false,
  dict: DICTIONARIES.en,
  href: (p) => p,
  switchLocale: () => {},
});

export function LocaleProvider({
  initialLocale,
  children,
}: {
  initialLocale: SupportedLocale;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [locale, setLocale] = useState<SupportedLocale>(initialLocale);

  // Sync client locale cleanly when navigating via browser Back/Forward or localized links
  useEffect(() => {
    if (!pathname || pathname.startsWith("/admin")) return;
    const urlLocale: SupportedLocale =
      pathname === "/pa" || pathname.startsWith("/pa/") ? "pa" : "en";
    setLocale(urlLocale);
    document.documentElement.lang = urlLocale;
  }, [pathname]);

  const switchLocale = useCallback(
    (nextLocale: SupportedLocale) => {
      setLocale(nextLocale);
      try {
        document.documentElement.lang = nextLocale;
        localStorage.setItem("ranja_locale", nextLocale);
        document.cookie = `ranja_locale=${nextLocale}; path=/; max-age=31536000; SameSite=Lax`;
      } catch {
        // Ignore storage restrictions
      }
      const currentPath =
        typeof window !== "undefined" ? window.location.pathname : pathname || "/";
      const search = typeof window !== "undefined" ? window.location.search : "";
      const hash = typeof window !== "undefined" ? window.location.hash : "";
      const target = localizePath(currentPath, nextLocale);
      router.push(`${target}${search}${hash}`);
      router.refresh();
    },
    [pathname, router]
  );

  const value = useMemo<LocaleContextValue>(
    () => ({
      locale,
      isPunjabi: locale === "pa",
      dict: DICTIONARIES[locale],
      href: (path: string) => localizePath(path, locale),
      switchLocale,
    }),
    [locale, switchLocale]
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale(): LocaleContextValue {
  return useContext(LocaleContext);
}
