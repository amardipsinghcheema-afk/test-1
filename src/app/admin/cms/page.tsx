import type { Metadata } from "next";
import { AdminProtectedLayout } from "@/components/admin/AdminAuthGate";
import { CmsManagerModule, type CmsPageItem } from "@/components/admin/CmsManagerModule";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Website CMS", robots: { index: false, follow: false } };

const DEFAULT_PAGES: CmsPageItem[] = [
  { pageKey: "about-our-farm", titleEn: "About Our Farm", titlePa: "ਸਾਡੇ ਫਾਰਮ ਬਾਰੇ", publishStatus: "PUBLISHED" },
  { pageKey: "verified-farm-history", titleEn: "Verified Farm History (Est. 2017)", titlePa: "ਫਾਰਮ ਦਾ ਇਤਿਹਾਸ", publishStatus: "PUBLISHED" },
  { pageKey: "business-values", titleEn: "Business Values & Quality Pledge", titlePa: "ਵਪਾਰਕ ਮੁੱਲ", publishStatus: "PUBLISHED" },
  { pageKey: "contact-information", titleEn: "Contact Information", titlePa: "ਸੰਪਰਕ ਜਾਣਕਾਰੀ", publishStatus: "PUBLISHED" },
  { pageKey: "farm-team-profiles", titleEn: "Authorized Farm Team Profiles", titlePa: "ਫਾਰਮ ਟੀਮ", publishStatus: "DRAFT" },
  { pageKey: "privacy-policy", titleEn: "Privacy Policy", titlePa: "ਗੋਪਨੀਯਤਾ ਨੀਤੀ", publishStatus: "PUBLISHED" },
  { pageKey: "terms-and-conditions", titleEn: "Terms and Conditions", titlePa: "ਨਿਯਮ ਅਤੇ ਸ਼ਰਤਾਂ", publishStatus: "PUBLISHED" },
];

export default async function AdminCmsPage() {
  let pages = DEFAULT_PAGES;

  if (process.env.DATABASE_URL) {
    try {
      const dbPages = await prisma.websiteContent.findMany({ orderBy: { pageKey: "asc" } });
      if (dbPages.length > 0) {
        pages = dbPages.map((p) => ({
          pageKey: p.pageKey,
          titleEn: p.titleEn,
          titlePa: p.titlePa,
          publishStatus: p.publishStatus,
          seoTitleEn: p.seoTitleEn,
          seoDescEn: p.seoDescEn,
          bodyHtmlEn:
            p.contentBlocksEn && typeof p.contentBlocksEn === "object" && "html" in p.contentBlocksEn
              ? String((p.contentBlocksEn as { html?: string }).html ?? "")
              : "",
        }));
      }
    } catch {
      // Fallback to approved CMS page inventory
    }
  }

  return (
    <AdminProtectedLayout
      permission="CONTENT_MANAGE"
      pageTitle="Complete Website CMS"
      pageSubtitle="Sanitized bilingual editorial management, SEO controls, scheduled publishing, and content revision history."
    >
      {() => <CmsManagerModule initialPages={pages} />}
    </AdminProtectedLayout>
  );
}
