import { FlaskConical } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { ContactCommunicationHub } from "@/components/contact/ContactCommunicationHub";
import { BRAND_INFO } from "@/config/brand";
import { DICTIONARIES } from "@/lib/i18n/dictionaries";
import { buildBilingualAlternates, getServerLocale } from "@/lib/i18n/server";
import { queryPublicProducts } from "@/lib/products/queries";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getServerLocale();
  const isPa = locale === "pa";
  return {
    title: isPa ? "ਸਾਡੇ ਨਾਲ ਸੰਪਰਕ ਕਰੋ" : "Contact Us",
    description: isPa
      ? `${BRAND_INFO.businessNamePa}, ${BRAND_INFO.addressPa} (${BRAND_INFO.establishedBadgePa}, ਮੋਬਾਈਲ: ${BRAND_INFO.mobile}) ਨਾਲ ਦੁੱਧ ਤੋਂ ਬਣੇ ਉਤਪਾਦਾਂ, ਪਸ਼ੂਧਨ ਜਾਂ ਫਾਰਮ ਦੌਰੇ ਲਈ ਸੰਪਰਕ ਕਰੋ।`
      : `Contact ${BRAND_INFO.businessName} in ${BRAND_INFO.address} (Est. ${BRAND_INFO.establishedYear}, Mobile: ${BRAND_INFO.mobile}) for dairy products, bulk supply, livestock, or farm visit enquiries.`,
    alternates: buildBilingualAlternates("/contact"),
  };
}

interface ContactPageProps {
  searchParams: Promise<{ tab?: string }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const [{ tab }, locale, { items }] = await Promise.all([
    searchParams,
    getServerLocale(),
    queryPublicProducts({ pageSize: 24 }),
  ]);
  const dict = DICTIONARIES[locale];
  const isPa = locale === "pa";
  const initialTab =
    tab === "bulk" || tab === "visit" || tab === "feedback" ? tab : "product";

  return (
    <div className="bg-obsidian">
      {/* Cinematic Contact Hero */}
      <section className="relative isolate overflow-hidden border-b border-gold/20 py-16 lg:py-24">
        <Image
          src="/images/hero-farm-sunrise.jpg"
          alt={
            isPa
              ? "ਰਾਂਝਾ ਡੇਅਰੀ ਫਾਰਮਰ ਦੇ ਖੇਤਾਂ ਉੱਤੇ ਸੁਨਹਿਰੀ ਸਵੇਰ"
              : "Golden sunrise over Ranja Dairy Farmer rural pastures"
          }
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-obsidian/85 via-obsidian/80 to-obsidian"
        />
        <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12">
          <div className="max-w-3xl space-y-5">
            <BrandLogo variant="horizontal" href="" showEstablished />
            <h1 className="font-serif text-4xl leading-[1.15] text-ivory sm:text-5xl lg:text-6xl">
              {dict.contact.title}
            </h1>
            <p className="font-serif text-lg italic text-gold-light">{dict.brand.tagline}</p>
            <p
              lang={isPa ? "en" : "pa"}
              className={isPa ? "text-sm italic text-ivory-muted" : "font-punjabi text-base font-medium text-ivory"}
            >
              {dict.brand.secondaryTagline}
            </p>
            <div className="inline-flex items-center gap-2 rounded-sm border border-emerald/45 bg-emerald/15 px-4 py-2 text-xs text-gold-light">
              <FlaskConical className="h-3.5 w-3.5 text-emerald-light" aria-hidden="true" />
              <span lang="pa" className="font-punjabi">
                {BRAND_INFO.qualityPledgePa}
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-12 lg:py-16">
        <ContactCommunicationHub
          productNames={items.map((p) => (isPa && p.namePa ? p.namePa : p.nameEn))}
          initialTab={initialTab}
        />
      </section>
    </div>
  );
}
