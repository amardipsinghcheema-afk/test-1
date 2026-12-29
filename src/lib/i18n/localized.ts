import type { SupportedLocale } from "@/config/brand";

/**
 * Resolves a bilingual (English / Punjabi) field cleanly with automatic English fallback
 * when a Punjabi translation has not yet been entered by the farm owner.
 */
export function resolveLocalizedText(
  locale: SupportedLocale,
  enValue: string | null | undefined,
  paValue: string | null | undefined
): string {
  if (locale === "pa" && paValue && paValue.trim().length > 0) {
    return paValue;
  }
  return enValue ?? "";
}
