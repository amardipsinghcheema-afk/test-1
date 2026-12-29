/**
 * Official Locked Brand Identity for Ranja Dairy Farmer (English & Punjabi).
 * Do not modify business name, established year, address, mobile, or tagline
 * without explicit written permission from the farm owner.
 */
export const BRAND_INFO = {
  businessName: "Ranja Dairy Farmer",
  businessNamePa: "ਰਾਂਝਾ ਡੇਅਰੀ ਫਾਰਮਰ",
  establishedYear: 2017,
  establishedBadge: "Established 2017",
  establishedBadgePa: "ਸਥਾਪਨਾ 2017",
  address: "Ranjeetpur",
  addressPa: "ਰਣਜੀਤਪੁਰ",
  mobile: "2366328231",
  tagline: "Rooted in Tradition. Rich in Freshness.",
  taglinePa: "ਰਵਾਇਤਾਂ ਨਾਲ ਜੁੜੇ, ਤਾਜ਼ਗੀ ਨਾਲ ਭਰਪੂਰ।",
  qualityPledgeEn: "We take pride in our products — test them anytime, at any lab.",
  qualityPledgePa: "ਸਾਨੂੰ ਆਪਣੇ ਉਤਪਾਦਾਂ 'ਤੇ ਪੂਰਾ ਮਾਣ ਹੈ — ਕਿਸੇ ਵੀ ਸਮੇਂ, ਕਿਸੇ ਵੀ ਲੈਬ ਤੋਂ ਜਾਂਚ ਕਰਵਾਓ।",
  logoPlaceholderSrc: "/brand/logo-placeholder.svg",
  supportedLocales: ["en", "pa"] as const,
  defaultLocale: "en" as const,
} as const;

export type SupportedLocale = (typeof BRAND_INFO.supportedLocales)[number];

/**
 * Official Phase 10 Dairy Product Terminology (Locked).
 * IMPORTANT: Buttermilk MUST ALWAYS be "ਮੱਖਣੀ" (never "ਛਾਛ").
 */
export const OFFICIAL_PRODUCT_TERMS = {
  milk: { en: "Milk", pa: "ਦੁੱਧ" },
  cowMilk: { en: "Cow Milk", pa: "ਗਾਂ ਦਾ ਦੁੱਧ" },
  buffaloMilk: { en: "Buffalo Milk", pa: "ਮੱਝ ਦਾ ਦੁੱਧ" },
  paneer: { en: "Paneer", pa: "ਪਨੀਰ" },
  curd: { en: "Curd", pa: "ਦਹੀਂ" },
  desiGhee: { en: "Desi Ghee", pa: "ਦੇਸੀ ਘਿਉ" },
  butter: { en: "Butter", pa: "ਮੱਖਣ" },
  lassi: { en: "Lassi", pa: "ਲੱਸੀ" },
  buttermilk: { en: "Buttermilk", pa: "ਮੱਖਣੀ" },
  cream: { en: "Cream", pa: "ਮਲਾਈ" },
  khoya: { en: "Khoya", pa: "ਖੋਆ" },
} as const;

export const BRAND_COLORS = {
  jetBlack: "#080A09",
  champagneGold: "#D6B66E",
  emeraldGreen: "#147A50",
  warmIvory: "#FFF8E7",
  charcoal: "#171717",
} as const;

/**
 * WhatsApp quick-enquiry remains prepared in code and activates ONLY after the
 * farm owner explicitly confirms the complete phone number & country code via env.
 */
export function isWhatsAppActivated(): boolean {
  return (
    process.env.NEXT_PUBLIC_WHATSAPP_ACTIVE === "true" &&
    Boolean(process.env.NEXT_PUBLIC_WHATSAPP_COUNTRY_CODE?.trim())
  );
}

/**
 * Click-to-call activates once the owner confirms complete telephone country/format info.
 */
export function getConfirmedTelHref(): string | null {
  const countryPrefix = process.env.NEXT_PUBLIC_PHONE_COUNTRY_CODE?.trim();
  if (!countryPrefix) return null;
  const digits = `${countryPrefix.replace(/\D/g, "")}${BRAND_INFO.mobile.replace(/\D/g, "")}`;
  return `tel:+${digits}`;
}

/**
 * Generates a pre-populated bilingual WhatsApp Business quick-enquiry URL once activated.
 */
export function buildWhatsAppEnquiryUrl(context?: {
  subject?: string;
  packagingSize?: string;
  customMessage?: string;
  locale?: SupportedLocale;
}): string | null {
  if (!isWhatsAppActivated()) return null;
  const countryCode = (process.env.NEXT_PUBLIC_WHATSAPP_COUNTRY_CODE || "").replace(/\D/g, "");
  const cleanNumber = BRAND_INFO.mobile.replace(/\D/g, "");
  const fullNumber = cleanNumber.startsWith(countryCode) ? cleanNumber : `${countryCode}${cleanNumber}`;

  const isPa = context?.locale === "pa";
  const parts: string[] = [
    isPa ? `ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ ${BRAND_INFO.businessNamePa},` : `Hello ${BRAND_INFO.businessName},`,
  ];

  if (context?.customMessage) {
    parts.push(context.customMessage);
  } else if (context?.subject) {
    const sizeNote = context.packagingSize ? ` (${context.packagingSize})` : "";
    parts.push(
      isPa
        ? `ਮੈਂ ${context.subject}${sizeNote} ਬਾਰੇ ਜਾਣਕਾਰੀ ਲੈਣਾ ਚਾਹੁੰਦਾ/ਚਾਹੁੰਦੀ ਹਾਂ। ਕਿਰਪਾ ਕਰਕੇ ਉਪਲਬਧਤਾ ਬਾਰੇ ਦੱਸੋ।`
        : `I would like to enquire about ${context.subject}${sizeNote}. Please provide availability details.`
    );
  } else {
    parts.push(
      isPa
        ? "ਮੈਂ ਤੁਹਾਡੇ ਦੁੱਧ ਤੋਂ ਬਣੇ ਉਤਪਾਦਾਂ ਅਤੇ ਉਪਲਬਧਤਾ ਬਾਰੇ ਜਾਣਕਾਰੀ ਲੈਣਾ ਚਾਹੁੰਦਾ/ਚਾਹੁੰਦੀ ਹਾਂ।"
        : "I would like to enquire about your dairy products. Please provide more information regarding availability."
    );
  }

  return `https://wa.me/${fullNumber}?text=${encodeURIComponent(parts.join(" "))}`;
}
