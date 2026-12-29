import { BRAND_INFO, type SupportedLocale } from "@/config/brand";

/**
 * Generates Schema.org LocalBusiness JSON-LD strictly from verified official business facts.
 * Zero fabricated coordinates, ratings, customer reviews, emails, or operating hours.
 */
export function buildLocalBusinessJsonLd(locale: SupportedLocale) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://ranjadairyfarmer.local";
  const isPa = locale === "pa";

  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: isPa ? BRAND_INFO.businessNamePa : BRAND_INFO.businessName,
    alternateName: isPa ? BRAND_INFO.businessName : BRAND_INFO.businessNamePa,
    slogan: isPa ? BRAND_INFO.taglinePa : BRAND_INFO.tagline,
    foundingDate: String(BRAND_INFO.establishedYear),
    url: isPa ? `${siteUrl}/pa` : siteUrl,
    logo: `${siteUrl}${BRAND_INFO.logoPlaceholderSrc}`,
    telephone: BRAND_INFO.mobile,
    address: {
      "@type": "PostalAddress",
      addressLocality: isPa ? BRAND_INFO.addressPa : BRAND_INFO.address,
    },
    knowsLanguage: ["en", "pa"],
  };
}
