import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductOverviewView } from "@/components/products/ProductOverviewView";
import { BRAND_INFO } from "@/config/brand";
import { getPublicProductBySlug } from "@/lib/products/queries";

export const revalidate = 60;

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const { product } = await getPublicProductBySlug(slug);
  if (!product) return { title: "Product Not Found" };

  return {
    title: `${product.nameEn} — Dairy Products`,
    description: product.shortSummary,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      title: `${product.nameEn} | ${BRAND_INFO.businessName}`,
      description: product.shortSummary,
      images: [{ url: product.primaryImage.url, alt: product.primaryImage.altText }],
    },
  };
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const { product, related, allProducts } = await getPublicProductBySlug(slug);
  if (!product) notFound();

  // Structured data strictly omits fabricated prices, ratings, reviews, or certifications
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.nameEn,
    description: product.shortSummary,
    image: product.primaryImage.url,
    category: product.category.nameEn,
    brand: {
      "@type": "Brand",
      name: BRAND_INFO.businessName,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ProductOverviewView
        product={product}
        related={related}
        allProducts={allProducts}
      />
    </>
  );
}
