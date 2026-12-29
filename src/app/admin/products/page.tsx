import type { Metadata } from "next";
import { AdminProtectedLayout } from "@/components/admin/AdminAuthGate";
import { ProductManagerModule, type AdminProductRow } from "@/components/admin/ProductManagerModule";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Dairy Products Management", robots: { index: false, follow: false } };

const FALLBACK_CATEGORIES = [
  { id: "cow-milk", nameEn: "Cow Milk" },
  { id: "buffalo-milk", nameEn: "Buffalo Milk" },
  { id: "paneer", nameEn: "Paneer" },
  { id: "curd", nameEn: "Dahi / Curd" },
  { id: "desi-ghee", nameEn: "Desi Ghee" },
  { id: "butter", nameEn: "Butter" },
  { id: "lassi", nameEn: "Lassi" },
];

export default async function AdminProductsPage() {
  let rows: AdminProductRow[] = [];
  let categories = FALLBACK_CATEGORIES;

  if (process.env.DATABASE_URL) {
    try {
      const [dbProducts, dbCats] = await Promise.all([
        prisma.dairyProduct.findMany({
          where: { isArchived: false },
          include: {
            category: { select: { nameEn: true } },
            availability: true,
            packagingSizes: true,
          },
          orderBy: { updatedAt: "desc" },
        }),
        prisma.productCategory.findMany({
          orderBy: { displayOrder: "asc" },
          select: { id: true, nameEn: true },
        }),
      ]);
      rows = dbProducts.map((p) => {
        const priced = p.packagingSizes.find((s) => s.price !== null);
        return {
          id: p.id,
          slug: p.slug,
          nameEn: p.nameEn,
          namePa: p.namePa,
          categoryName: p.category.nameEn,
          packagingType: p.packagingConceptType,
          availabilityStatus: p.availability?.status ?? "ON_ENQUIRY",
          variationsCount: p.packagingSizes.length,
          priceDisplay: priced ? `${priced.currency} ${priced.price}` : "Confirmed on enquiry",
          isFeatured: p.isFeatured,
          isPublished: p.isPublished,
        };
      });
      if (dbCats.length > 0) categories = dbCats;
    } catch {
      // Actual zero-record fallback
    }
  }

  return (
    <AdminProtectedLayout
      permission="PRODUCT_MANAGE"
      pageTitle="Dairy Products Management"
      pageSubtitle="Manage dairy products, categories, packaging variations, optional verified pricing, and availability."
    >
      {() => <ProductManagerModule initialProducts={rows} categories={categories} />}
    </AdminProtectedLayout>
  );
}
