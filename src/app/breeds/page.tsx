import type { Metadata } from "next";
import { LivestockCatalogueExplorer } from "@/components/livestock/LivestockCatalogueExplorer";
import { BRAND_INFO } from "@/config/brand";
import { getBreedDirectory, queryPublicLivestock } from "@/lib/livestock/queries";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Dairy Cow & Buffalo Breed Guide",
  description: `Educational dairy breed reference covering Indian cow breeds, international & crossbred cows, and buffalo breeds—presented by ${BRAND_INFO.businessName}.`,
  alternates: { canonical: "/breeds" },
};

export default async function BreedsDirectoryPage() {
  const [livestock, breeds] = await Promise.all([
    queryPublicLivestock({ pageSize: 24 }),
    getBreedDirectory(),
  ]);

  return (
    <LivestockCatalogueExplorer
      initialAnimals={livestock.items}
      breeds={breeds}
      defaultTab="cow-breeds"
      eyebrow={`Educational Agricultural Reference • ${BRAND_INFO.businessName}`}
      title="Dairy Cow & Buffalo Breeds"
      subtitle="Structured reference taxonomy covering Indian cow breeds, international and crossbred cows, and Indian buffalo breeds. Presence at Ranja Dairy Farmer is marked exclusively when verified in farm records."
      dataSource={livestock.dataSource}
    />
  );
}
