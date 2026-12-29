import type { Metadata } from "next";
import { DairyProductsCatalogueExplorer } from "@/components/products/DairyProductsCatalogueExplorer";
import { BRAND_INFO } from "@/config/brand";
import { queryPublicProducts } from "@/lib/products/queries";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Dairy Products Catalogue",
  description: `Explore fresh Cow Milk, Buffalo Milk, Desi Ghee, Fresh Paneer, Curd, Butter, and Lassi at ${BRAND_INFO.businessName}, ${BRAND_INFO.address}.`,
  alternates: { canonical: "/products" },
};

interface ProductsPageProps {
  searchParams: Promise<{ category?: string }>;
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const { category } = await searchParams;
  const data = await queryPublicProducts({ pageSize: 24 });

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${BRAND_INFO.businessName} Dairy Products`,
    itemListElement: data.items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.nameEn,
      url: `/products/${item.slug}`,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <DairyProductsCatalogueExplorer
        initialData={data}
        initialCategorySlug={category || ""}
      />
    </>
  );
}
