import type { SupportedLocale } from "@/config/brand";
import { buildLocalBusinessJsonLd } from "@/lib/seo/localBusiness";

export function LocalBusinessJsonLd({ locale }: { locale: SupportedLocale }) {
  const jsonLd = buildLocalBusinessJsonLd(locale);
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
