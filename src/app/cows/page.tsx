import type { Metadata } from "next";
import { LivestockCatalogueExplorer } from "@/components/livestock/LivestockCatalogueExplorer";
import { BRAND_INFO } from "@/config/brand";
import { getBreedDirectory, queryPublicLivestock } from "@/lib/livestock/queries";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Our Cows Catalogue",
  description: `Explore verified dairy cow profiles and educational Indian & international cow breed guides at ${BRAND_INFO.businessName}, ${BRAND_INFO.address}.`,
  alternates: { canonical: "/cows" },
};

export default async function CowsPage() {
  const [livestock, breeds] = await Promise.all([
    queryPublicLivestock({ species: "COW", pageSize: 24 }),
    getBreedDirectory(),
  ]);

  return (
    <LivestockCatalogueExplorer
      initialAnimals={livestock.items}
      breeds={breeds}
      defaultTab="cows"
      lockedSpecies="COW"
      eyebrow={`Heritage Livestock • ${BRAND_INFO.address}`}
      title="Our Cows"
      subtitle="Dedicated dairy cow catalogue featuring owner-confirmed profiles, interactive multi-angle galleries, verified breed tags, and an educational Indian & international cow breed reference guide."
      dataSource={livestock.dataSource}
    />
  );
}
