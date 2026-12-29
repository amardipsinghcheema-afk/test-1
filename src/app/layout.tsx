import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/noto-sans-gurmukhi/400.css";
import "@fontsource/noto-sans-gurmukhi/500.css";
import "@fontsource/noto-sans-gurmukhi/600.css";
import "@fontsource/noto-serif-gurmukhi/500.css";
import "@fontsource/noto-serif-gurmukhi/600.css";
import "@fontsource/noto-serif-gurmukhi/700.css";
import "@fontsource/playfair-display/500.css";
import "@fontsource/playfair-display/600.css";
import "@fontsource/playfair-display/700.css";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { RootChromeShell } from "@/components/layout/RootChromeShell";
import { LocaleProvider } from "@/components/providers/LocaleProvider";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { LocalBusinessJsonLd } from "@/components/seo/LocalBusinessJsonLd";
import { BRAND_INFO } from "@/config/brand";
import { buildBilingualAlternates, getServerLocale } from "@/lib/i18n/server";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getServerLocale();
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://ranjadairyfarmer.local";
  const isPa = locale === "pa";

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: isPa
        ? `${BRAND_INFO.businessNamePa} | ${BRAND_INFO.taglinePa}`
        : `${BRAND_INFO.businessName} | ${BRAND_INFO.tagline}`,
      template: isPa
        ? `%s | ${BRAND_INFO.businessNamePa}`
        : `%s | ${BRAND_INFO.businessName}`,
    },
    description: isPa
      ? `${BRAND_INFO.businessNamePa} — ${BRAND_INFO.taglinePa} ${BRAND_INFO.establishedBadgePa}, ${BRAND_INFO.addressPa}।`
      : `${BRAND_INFO.businessName} — ${BRAND_INFO.tagline} Established ${BRAND_INFO.establishedYear} in ${BRAND_INFO.address}.`,
    alternates: buildBilingualAlternates("/"),
    icons: {
      icon: "/brand/logo-placeholder.svg",
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#080A09",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const locale = await getServerLocale();

  return (
    <html lang={locale}>
      <body className="flex min-h-dvh flex-col bg-obsidian text-ivory antialiased">
        <LocalBusinessJsonLd locale={locale} />
        <LocaleProvider initialLocale={locale}>
          <MotionProvider>
            <RootChromeShell>{children}</RootChromeShell>
          </MotionProvider>
        </LocaleProvider>
      </body>
    </html>
  );
}
