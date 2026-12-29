import type { Metadata } from "next";
import { AdminProtectedLayout } from "@/components/admin/AdminAuthGate";
import { BreedManagerModule, type AdminBreedRow } from "@/components/admin/BreedManagerModule";
import { EDUCATIONAL_BREED_TAXONOMY } from "@/lib/livestock/breedTaxonomy";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Breed Taxonomy Management", robots: { index: false, follow: false } };

export default async function AdminBreedsPage() {
  let rows: AdminBreedRow[] = EDUCATIONAL_BREED_TAXONOMY.map((b) => ({
    slug: b.slug,
    species: b.species,
    breedGroup: b.breedGroup,
    nameEn: b.nameEn,
    namePa: b.namePa ?? null,
    originRegion: b.originRegion ?? null,
    isPresentAtFarm: false,
    isVerified: true,
  }));

  if (process.env.DATABASE_URL) {
    try {
      const dbBreeds = await prisma.animalBreed.findMany({ orderBy: { displayOrder: "asc" } });
      if (dbBreeds.length > 0) {
        rows = dbBreeds.map((b) => ({
          slug: b.slug,
          species: b.species,
          breedGroup: b.breedGroup,
          nameEn: b.nameEn,
          namePa: b.namePa,
          originRegion: b.originRegion,
          isPresentAtFarm: b.isPresentAtFarm,
          isVerified: b.isVerified,
        }));
      }
    } catch {
      // Keep educational taxonomy baseline
    }
  }

  return (
    <AdminProtectedLayout
      permission="LIVESTOCK_MANAGE"
      pageTitle="Breed Taxonomy Management"
      pageSubtitle="Centralized cow & buffalo breed taxonomy with strict educational vs farm-present separation."
    >
      {() => <BreedManagerModule initialBreeds={rows} />}
    </AdminProtectedLayout>
  );
}
