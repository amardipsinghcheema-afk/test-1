import type { Metadata } from "next";
import { LivestockCatalogueExplorer } from "@/components/livestock/LivestockCatalogueExplorer";
import { BRAND_INFO } from "@/config/brand";
import { getBreedDirectory, queryPublicLivestock } from "@/lib/livestock/queries";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Complete Livestock Catalogue",
  description: `Explore dairy cows, buffaloes, featured animals, and educational breed classifications at ${BRAND_INFO.businessName}, ${BRAND_INFO.address}.`,
  alternates: { canonical: "/livestock" },
};

export default async function LivestockCataloguePage() {
  const [livestock, breeds] = await Promise.all([
    queryPublicLivestock({ pageSize: 24 }),
    getBreedDirectory(),
  ]);

  return (
    <LivestockCatalogueExplorer
      initialAnimals={livestock.items}
      breeds={breeds}
      defaultTab="all"
      eyebrow={`Centralized Heritage Registry • ${BRAND_INFO.businessName}`}
      title="Complete Livestock Catalogue"
      subtitle="Browse verified cow and buffalo profiles, explore recently added animals, and read educational Indian and international dairy breed guides—strictly separating general breed references from confirmed farm records."
      dataSource={livestock.dataSource}
    />
  );
}
