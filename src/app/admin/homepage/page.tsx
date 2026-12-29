import type { Metadata } from "next";
import { AdminProtectedLayout } from "@/components/admin/AdminAuthGate";
import { HomepageManagerModule, type HomepageSectionRow } from "@/components/admin/HomepageManagerModule";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Homepage Visual Manager", robots: { index: false, follow: false } };

const DEFAULT_SECTIONS: HomepageSectionRow[] = [
  { sectionKey: "HERO_BANNER", titleEn: "Cinematic 3D Sunrise Hero", titlePa: "ਸਵੇਰ ਦਾ 3D ਫਾਰਮ ਹੀਰੋ", isVisible: true, sortOrder: 1, publishStatus: "PUBLISHED" },
  { sectionKey: "DAIRY_PRODUCTS", titleEn: "Highlighted Dairy Products Showcase", titlePa: "ਪ੍ਰਮੁੱਖ ਡੇਅਰੀ ਉਤਪਾਦ", isVisible: true, sortOrder: 2, publishStatus: "PUBLISHED" },
  { sectionKey: "INTERACTIVE_3D", titleEn: "Interactive 3D Natural Glass Showcase", titlePa: "3D ਕੱਚ ਦੀਆਂ ਬੋਤਲਾਂ ਅਤੇ ਜਾਰ", isVisible: true, sortOrder: 3, publishStatus: "PUBLISHED" },
  { sectionKey: "OUR_COWS", titleEn: "Our Cows Showcase", titlePa: "ਸਾਡੀਆਂ ਗਾਵਾਂ", isVisible: true, sortOrder: 4, publishStatus: "PUBLISHED" },
  { sectionKey: "OUR_BUFFALOES", titleEn: "Our Buffaloes Showcase", titlePa: "ਸਾਡੀਆਂ ਮੱਝਾਂ", isVisible: true, sortOrder: 5, publishStatus: "PUBLISHED" },
  { sectionKey: "FARM_STORY", titleEn: "Our Farm Story (Est. 2017)", titlePa: "ਸਾਡੇ ਫਾਰਮ ਦੀ ਕਹਾਣੀ", isVisible: true, sortOrder: 6, publishStatus: "PUBLISHED" },
  { sectionKey: "FARM_GALLERY", titleEn: "Farm Gallery & Video Preview", titlePa: "ਫਾਰਮ ਗੈਲਰੀ", isVisible: true, sortOrder: 7, publishStatus: "PUBLISHED" },
  { sectionKey: "BUSINESS_VALUES", titleEn: "Business Values & Lab Quality Pledge", titlePa: "ਸਾਡੇ ਮੁੱਲ ਅਤੇ ਗੁਣਵੱਤਾ ਵਾਅਦਾ", isVisible: true, sortOrder: 8, publishStatus: "PUBLISHED" },
  { sectionKey: "CUSTOMER_ENQUIRY", titleEn: "Customer Enquiry Section", titlePa: "ਗਾਹਕ ਪੁੱਛਗਿੱਛ", isVisible: true, sortOrder: 9, publishStatus: "PUBLISHED" },
];

export default async function AdminHomepagePage() {
  let sections = DEFAULT_SECTIONS;

  if (process.env.DATABASE_URL) {
    try {
      const dbRows = await prisma.homepageSectionConfig.findMany({ orderBy: { sortOrder: "asc" } });
      if (dbRows.length > 0) {
        sections = dbRows.map((r) => ({
          sectionKey: r.sectionKey,
          titleEn: r.titleEn,
          titlePa: r.titlePa,
          isVisible: r.isVisible,
          sortOrder: r.sortOrder,
          publishStatus: r.publishStatus,
        }));
      }
    } catch {
      // Keep default blueprint layout
    }
  }

  return (
    <AdminProtectedLayout
      permission="BANNER_MANAGE"
      pageTitle="Homepage Visual Content Manager"
      pageSubtitle="Control hero banners, section visibility, scheduled publishing, and ordering within approved concept-board proportions."
    >
      {() => <HomepageManagerModule initialSections={sections} />}
    </AdminProtectedLayout>
  );
}
