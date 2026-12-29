import type { Metadata } from "next";
import { AdminProtectedLayout } from "@/components/admin/AdminAuthGate";
import { MediaLibraryModule, type MediaLibraryAsset } from "@/components/admin/MediaLibraryModule";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Media Library", robots: { index: false, follow: false } };

const LOCAL_STUDIO_ASSETS: MediaLibraryAsset[] = [
  { id: "brand-logo", url: "/brand/logo-placeholder.svg", folder: "BRAND", assetType: "IMAGE", altTextEn: "Approved Ranja Dairy Farmer Logo", ownershipSource: "Official Brand Asset", isIllustrative: false },
  { id: "hero-sunrise", url: "/images/hero-farm-sunrise.jpg", folder: "HERO", assetType: "IMAGE", altTextEn: "Golden sunrise dairy farm landscape", ownershipSource: "Original Studio Render", isIllustrative: true },
  { id: "cow-ed", url: "/images/cow-showcase.jpg", folder: "COWS", assetType: "IMAGE", altTextEn: "Our Cows editorial showcase", ownershipSource: "Original Studio Render", isIllustrative: true },
  { id: "buffalo-ed", url: "/images/buffalo-showcase.jpg", folder: "BUFFALOES", assetType: "IMAGE", altTextEn: "Our Buffaloes editorial showcase", ownershipSource: "Original Studio Render", isIllustrative: true },
  { id: "prod-cow-milk", url: "/images/product-cow-milk.jpg", folder: "PRODUCTS", assetType: "IMAGE", altTextEn: "Cow Milk natural glass bottle concept", ownershipSource: "Original Packaging Concept", isIllustrative: true },
  { id: "prod-buffalo-milk", url: "/images/product-buffalo-milk.jpg", folder: "PRODUCTS", assetType: "IMAGE", altTextEn: "Buffalo Milk natural glass bottle concept", ownershipSource: "Original Packaging Concept", isIllustrative: true },
  { id: "prod-ghee", url: "/images/product-desi-ghee.jpg", folder: "PRODUCTS", assetType: "IMAGE", altTextEn: "Desi Ghee natural glass jar concept", ownershipSource: "Original Packaging Concept", isIllustrative: true },
  { id: "prod-paneer", url: "/images/product-paneer.jpg", folder: "PRODUCTS", assetType: "IMAGE", altTextEn: "Fresh Paneer studio presentation", ownershipSource: "Original Packaging Concept", isIllustrative: true },
  { id: "prod-curd", url: "/images/product-curd.jpg", folder: "PRODUCTS", assetType: "IMAGE", altTextEn: "Traditional Dahi / Curd presentation", ownershipSource: "Original Packaging Concept", isIllustrative: true },
  { id: "prod-butter", url: "/images/product-butter.jpg", folder: "PRODUCTS", assetType: "IMAGE", altTextEn: "Artisan Farm Butter presentation", ownershipSource: "Original Packaging Concept", isIllustrative: true },
  { id: "prod-lassi", url: "/images/product-lassi.jpg", folder: "PRODUCTS", assetType: "IMAGE", altTextEn: "Chilled Lassi natural glass bottle", ownershipSource: "Original Packaging Concept", isIllustrative: true },
  { id: "farm-dawn", url: "/images/farm-story-dawn.jpg", folder: "GALLERY", assetType: "IMAGE", altTextEn: "Farm Story dawn heritage landscape", ownershipSource: "Original Studio Render", isIllustrative: true },
];

export default async function AdminMediaPage() {
  let assets = LOCAL_STUDIO_ASSETS;
  let storageBytes = 0;

  if (process.env.DATABASE_URL) {
    try {
      const dbAssets = await prisma.mediaAsset.findMany({
        where: { isArchived: false },
        orderBy: { createdAt: "desc" },
        take: 100,
      });
      if (dbAssets.length > 0) {
        assets = dbAssets.map((a) => ({
          id: a.id,
          url: a.url,
          folder: a.folder,
          assetType: a.assetType,
          altTextEn: a.altTextEn,
          ownershipSource: a.ownershipSource || "Authorized Farm Media",
          isIllustrative: a.isIllustrative,
        }));
        storageBytes = dbAssets.reduce((sum, a) => sum + (a.sizeBytes ?? 0), 0);
      }
    } catch {
      // Fallback to local indexed studio assets
    }
  }

  return (
    <AdminProtectedLayout
      permission="MEDIA_MANAGE"
      pageTitle="Centralized Media Library"
      pageSubtitle="Manage verified livestock photos, dairy product imagery, videos, 360° panoramas, 3D assets, and copyright records."
    >
      {() => <MediaLibraryModule initialAssets={assets} storageBytes={storageBytes} />}
    </AdminProtectedLayout>
  );
}
