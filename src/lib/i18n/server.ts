import { headers } from "next/headers";
import type { SupportedLocale } from "@/config/brand";
import { LOCALE_HEADER_NAME } from "@/middleware";

export async function getServerLocale(): Promise<SupportedLocale> {
  try {
    const headerStore = await headers();
    const raw = headerStore.get(LOCALE_HEADER_NAME);
    return raw === "pa" ? "pa" : "en";
  } catch {
    return "en";
  }
}

export function buildBilingualAlternates(logicalPath: string) {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://ranjadairyfarmer.local";
  const normalized = logicalPath === "/" ? "" : logicalPath.startsWith("/") ? logicalPath : `/${logicalPath}`;
  const enUrl = `${baseUrl}${normalized || "/"}`;
  const paUrl = `${baseUrl}/pa${normalized}`;
  return {
    canonical: enUrl,
    languages: {
      en: enUrl,
      pa: paUrl,
      "x-default": enUrl,
    },
  };
}
