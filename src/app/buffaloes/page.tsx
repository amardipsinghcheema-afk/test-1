import type { Metadata } from "next";
import { LivestockCatalogueExplorer } from "@/components/livestock/LivestockCatalogueExplorer";
import { BRAND_INFO } from "@/config/brand";
import { getBreedDirectory, queryPublicLivestock } from "@/lib/livestock/queries";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Our Buffaloes Catalogue",
  description: `Explore verified dairy buffalo profiles and educational Indian buffalo breed guides at ${BRAND_INFO.businessName}, ${BRAND_INFO.address}.`,
  alternates: { canonical: "/buffaloes" },
};

export default async function BuffaloesPage() {
  const [livestock, breeds] = await Promise.all([
    queryPublicLivestock({ species: "BUFFALO", pageSize: 24 }),
    getBreedDirectory(),
  ]);

  return (
    <LivestockCatalogueExplorer
      initialAnimals={livestock.items}
      breeds={breeds}
      defaultTab="buffaloes"
      lockedSpecies="BUFFALO"
      eyebrow={`Heritage Livestock • ${BRAND_INFO.address}`}
      title="Our Buffaloes"
      subtitle="Dedicated buffalo catalogue crafted in cohesive harmony with Our Cows—featuring verified farm profiles, interactive galleries, direct enquiries, and an educational buffalo breed guide."
      dataSource={livestock.dataSource}
    />
  );
}
