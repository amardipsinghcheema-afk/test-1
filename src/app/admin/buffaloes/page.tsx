import type { Metadata } from "next";
import { AdminProtectedLayout } from "@/components/admin/AdminAuthGate";
import { LivestockManagerModule, type AdminLivestockRow } from "@/components/admin/LivestockManagerModule";
import { EDUCATIONAL_BREED_TAXONOMY } from "@/lib/livestock/breedTaxonomy";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Buffaloes Management", robots: { index: false, follow: false } };

export default async function AdminBuffaloesPage() {
  let rows: AdminLivestockRow[] = [];
  let breeds = EDUCATIONAL_BREED_TAXONOMY.filter((b) => b.species === "BUFFALO").map((b) => ({
    id: b.slug,
    nameEn: b.nameEn,
  }));

  if (process.env.DATABASE_URL) {
    try {
      const [dbBuffaloes, dbBreeds] = await Promise.all([
        prisma.buffaloProfile.findMany({
          where: { isArchived: false },
          include: { breed: { select: { nameEn: true } } },
          orderBy: { updatedAt: "desc" },
        }),
        prisma.animalBreed.findMany({
          where: { species: "BUFFALO" },
          orderBy: { displayOrder: "asc" },
          select: { id: true, nameEn: true },
        }),
      ]);
      rows = dbBuffaloes.map((b) => ({
        id: b.id,
        slug: b.slug,
        nameEn: b.nameEn,
        namePa: b.namePa,
        tagCode: b.tagCode,
        breedName: b.breed?.nameEn ?? "Unassigned",
        isFeatured: b.isFeatured,
        isPublished: b.isPublished,
        isArchived: b.isArchived,
        updatedAt: b.updatedAt.toISOString(),
      }));
      if (dbBreeds.length > 0) breeds = dbBreeds;
    } catch {
      // Actual zero-record fallback
    }
  }

  return (
    <AdminProtectedLayout
      permission="LIVESTOCK_MANAGE"
      pageTitle="Buffaloes Management"
      pageSubtitle="Add, edit, feature, publish, archive, and bulk-manage verified buffalo profiles."
    >
      {() => <LivestockManagerModule species="BUFFALO" initialRows={rows} breeds={breeds} />}
    </AdminProtectedLayout>
  );
}
