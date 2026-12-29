import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AnimalDetailView } from "@/components/livestock/AnimalDetailView";
import { BRAND_INFO } from "@/config/brand";
import { getPublicAnimalBySlug } from "@/lib/livestock/queries";

export const revalidate = 60;

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const { animal } = await getPublicAnimalBySlug("BUFFALO", slug);
  if (!animal) return { title: "Buffalo Profile Not Found" };

  return {
    title: `${animal.nameEn} — Our Buffaloes`,
    description: animal.verifiedSummary,
    alternates: { canonical: `/buffaloes/${animal.slug}` },
    openGraph: {
      title: `${animal.nameEn} | ${BRAND_INFO.businessName}`,
      description: animal.verifiedSummary,
      images: [{ url: animal.primaryImage.url, alt: animal.primaryImage.altText }],
    },
  };
}

export default async function BuffaloDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const { animal, related } = await getPublicAnimalBySlug("BUFFALO", slug);
  if (!animal) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Thing",
    name: animal.nameEn,
    description: animal.verifiedSummary,
    image: animal.primaryImage.url,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AnimalDetailView animal={animal} related={related} />
    </>
  );
}
