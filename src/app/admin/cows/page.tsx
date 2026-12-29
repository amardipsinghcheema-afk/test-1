import type { Metadata } from "next";
import { AdminProtectedLayout } from "@/components/admin/AdminAuthGate";
import { LivestockManagerModule, type AdminLivestockRow } from "@/components/admin/LivestockManagerModule";
import { EDUCATIONAL_BREED_TAXONOMY } from "@/lib/livestock/breedTaxonomy";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Cows Management", robots: { index: false, follow: false } };

export default async function AdminCowsPage() {
  let rows: AdminLivestockRow[] = [];
  let breeds = EDUCATIONAL_BREED_TAXONOMY.filter((b) => b.species === "COW").map((b) => ({
    id: b.slug,
    nameEn: b.nameEn,
  }));

  if (process.env.DATABASE_URL) {
    try {
      const [dbCows, dbBreeds] = await Promise.all([
        prisma.cowProfile.findMany({
          where: { isArchived: false },
          include: { breed: { select: { nameEn: true } } },
          orderBy: { updatedAt: "desc" },
        }),
        prisma.animalBreed.findMany({
          where: { species: "COW" },
          orderBy: { displayOrder: "asc" },
          select: { id: true, nameEn: true },
        }),
      ]);
      rows = dbCows.map((c) => ({
        id: c.id,
        slug: c.slug,
        nameEn: c.nameEn,
        namePa: c.namePa,
        tagCode: c.tagCode,
        breedName: c.breed?.nameEn ?? "Unassigned",
        isFeatured: c.isFeatured,
        isPublished: c.isPublished,
        isArchived: c.isArchived,
        updatedAt: c.updatedAt.toISOString(),
      }));
      if (dbBreeds.length > 0) breeds = dbBreeds;
    } catch {
      // Actual zero-record fallback
    }
  }

  return (
    <AdminProtectedLayout
      permission="LIVESTOCK_MANAGE"
      pageTitle="Cows Management"
      pageSubtitle="Add, edit, feature, publish, archive, and bulk-manage verified cow profiles."
    >
      {() => <LivestockManagerModule species="COW" initialRows={rows} breeds={breeds} />}
    </AdminProtectedLayout>
  );
}
