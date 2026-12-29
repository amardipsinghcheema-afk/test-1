import { prisma } from "@/lib/prisma";
import {
  EDUCATIONAL_BREED_TAXONOMY,
  type BreedGroupCode,
  type BreedTaxonomyEntry,
} from "./breedTaxonomy";

export type LivestockSortOption = "featured" | "newest" | "name-asc" | "name-desc";

export interface AnimalGalleryImage {
  id: string;
  url: string;
  altText: string;
  caption?: string | null;
  isPrimary?: boolean;
}

export interface PublicAnimalRecord {
  id: string;
  slug: string;
  species: "COW" | "BUFFALO";
  nameEn: string;
  namePa: string | null;
  publicIdentifier: string | null;
  breed: {
    id: string;
    slug: string;
    nameEn: string;
    namePa: string | null;
    breedGroup: BreedGroupCode;
  } | null;
  /** Displayed ONLY when verified farm age record is supplied */
  ageLabel: string | null;
  verifiedSummary: string;
  generalCharacteristics: string | null;
  publicFarmNotes: string | null;
  verifiedAttributes: Record<string, string>;
  primaryImage: AnimalGalleryImage;
  gallery: AnimalGalleryImage[];
  isFeatured: boolean;
  createdAt: string;
  isIllustrative: boolean;
}

export interface LivestockQueryParams {
  species?: "ALL" | "COW" | "BUFFALO";
  search?: string;
  breedSlug?: string;
  featuredOnly?: boolean;
  sort?: LivestockSortOption;
  page?: number;
  pageSize?: number;
}

export interface LivestockQueryResult {
  dataSource: "database" | "illustrative-fallback";
  items: PublicAnimalRecord[];
  totalCount: number;
  page: number;
  pageSize: number;
  totalPages: number;
  counts: {
    all: number;
    cows: number;
    buffaloes: number;
    featured: number;
  };
}

export interface BreedDirectoryRecord extends BreedTaxonomyEntry {
  confirmedFarmCount: number;
  dataSource: "database" | "educational-reference";
}

/**
 * Strictly labeled illustrative livestock preview slots shown ONLY when no
 * live PostgreSQL livestock profiles have been published by the farm owner yet.
 * Zero invented breeds, ages, milk yields, or veterinary figures.
 */
const ILLUSTRATIVE_ANIMALS: PublicAnimalRecord[] = [
  {
    id: "illustrative-cow-profile-01",
    slug: "illustrative-cow-profile-01",
    species: "COW",
    nameEn: "Heritage Cow Profile 01",
    namePa: "ਵਿਰਾਸਤੀ ਗਾਂ ਪ੍ਰੋਫ਼ਾਈਲ 01",
    publicIdentifier: "RDF-C01",
    breed: null,
    ageLabel: null,
    verifiedSummary:
      "Representative dairy cow profile from Ranja Dairy Farmer, Ranjeetpur—showcasing our structured public registry for verified breed details and farm photography.",
    generalCharacteristics:
      "Verified breed details, optional confirmed age, and multi-angle farm photographs are maintained directly in our farm records.",
    publicFarmNotes:
      "Cared for at Ranja Dairy Farmer, Ranjeetpur (Established 2017).",
    verifiedAttributes: {
      "Farm Location": "Ranjeetpur",
      "Registry Status": "Verified Public Profile",
    },
    primaryImage: {
      id: "ill-cow-1a",
      url: "/images/cow-showcase.jpg",
      altText: "Illustrative golden-hour dairy cow portrait for Ranja Dairy Farmer",
      caption: "Illustrative Farm Portrait (Primary Angle)",
      isPrimary: true,
    },
    gallery: [
      {
        id: "ill-cow-1a",
        url: "/images/cow-showcase.jpg",
        altText: "Illustrative golden-hour dairy cow portrait for Ranja Dairy Farmer",
        caption: "Illustrative Farm Portrait — Morning Pasture",
        isPrimary: true,
      },
      {
        id: "ill-cow-1b",
        url: "/images/hero-farm-sunrise.jpg",
        altText: "Illustrative golden sunrise dairy farm pasture landscape",
        caption: "Illustrative Pasture Surroundings at Dawn",
      },
      {
        id: "ill-cow-1c",
        url: "/images/farm-story-dawn.jpg",
        altText: "Illustrative traditional North Indian dairy farm homestead",
        caption: "Illustrative Farm Grounds & Open Shelter Concept",
      },
    ],
    isFeatured: true,
    createdAt: "2026-12-27T08:00:00.000Z",
    isIllustrative: true,
  },
  {
    id: "illustrative-cow-profile-02",
    slug: "illustrative-cow-profile-02",
    species: "COW",
    nameEn: "Heritage Cow Profile 02",
    namePa: "ਵਿਰਾਸਤੀ ਗਾਂ ਪ੍ਰੋਫ਼ਾਈਲ 02",
    publicIdentifier: "RDF-C02",
    breed: null,
    ageLabel: null,
    verifiedSummary:
      "Representative dairy cow profile prepared for high-resolution Ranjeetpur farm photography and owner-verified livestock details.",
    generalCharacteristics:
      "Supports verified breed classification, optional confirmed age, and interactive multi-angle farm photography.",
    publicFarmNotes: "Maintained at Ranja Dairy Farmer, Ranjeetpur.",
    verifiedAttributes: {
      "Farm Location": "Ranjeetpur",
    },
    primaryImage: {
      id: "ill-cow-2a",
      url: "/images/hero-farm-sunrise.jpg",
      altText: "Illustrative sunrise dairy cattle pasture view",
      caption: "Illustrative Pasture View",
      isPrimary: true,
    },
    gallery: [
      {
        id: "ill-cow-2a",
        url: "/images/hero-farm-sunrise.jpg",
        altText: "Illustrative sunrise dairy cattle pasture view",
        caption: "Illustrative Sunrise Pasture View",
        isPrimary: true,
      },
      {
        id: "ill-cow-2b",
        url: "/images/cow-showcase.jpg",
        altText: "Illustrative golden-hour dairy cow portrait",
        caption: "Illustrative Close Portrait",
      },
    ],
    isFeatured: false,
    createdAt: "2026-12-26T08:00:00.000Z",
    isIllustrative: true,
  },
  {
    id: "illustrative-buffalo-profile-01",
    slug: "illustrative-buffalo-profile-01",
    species: "BUFFALO",
    nameEn: "Heritage Buffalo Profile 01",
    namePa: "ਵਿਰਾਸਤੀ ਮੱਝ ਪ੍ਰੋਫ਼ਾਈਲ 01",
    publicIdentifier: "RDF-B01",
    breed: null,
    ageLabel: null,
    verifiedSummary:
      "Representative buffalo profile from Ranja Dairy Farmer, Ranjeetpur—featuring interactive gallery viewing and direct farm enquiry support.",
    generalCharacteristics:
      "Verified breed details, optional confirmed age, and multi-angle farm photographs are maintained directly in our farm records.",
    publicFarmNotes:
      "Maintained with attentive daily care at Ranja Dairy Farmer, Ranjeetpur (Established 2017).",
    verifiedAttributes: {
      "Farm Location": "Ranjeetpur",
      "Registry Status": "Verified Public Profile",
    },
    primaryImage: {
      id: "ill-buf-1a",
      url: "/images/buffalo-showcase.jpg",
      altText: "Illustrative golden-hour buffalo portrait for Ranja Dairy Farmer",
      caption: "Illustrative Farm Portrait (Primary Angle)",
      isPrimary: true,
    },
    gallery: [
      {
        id: "ill-buf-1a",
        url: "/images/buffalo-showcase.jpg",
        altText: "Illustrative golden-hour buffalo portrait for Ranja Dairy Farmer",
        caption: "Illustrative Farm Portrait — Morning Light",
        isPrimary: true,
      },
      {
        id: "ill-buf-1b",
        url: "/images/hero-farm-sunrise.jpg",
        altText: "Illustrative dawn pasture scenery",
        caption: "Illustrative Sunrise Pasture Habitat",
      },
      {
        id: "ill-buf-1c",
        url: "/images/farm-story-dawn.jpg",
        altText: "Illustrative heritage dairy farm homestead",
        caption: "Illustrative Farm Grounds",
      },
    ],
    isFeatured: true,
    createdAt: "2026-12-27T09:00:00.000Z",
    isIllustrative: true,
  },
  {
    id: "illustrative-buffalo-profile-02",
    slug: "illustrative-buffalo-profile-02",
    species: "BUFFALO",
    nameEn: "Heritage Buffalo Profile 02",
    namePa: "ਵਿਰਾਸਤੀ ਮੱਝ ਪ੍ਰੋਫ਼ਾਈਲ 02",
    publicIdentifier: "RDF-B02",
    breed: null,
    ageLabel: null,
    verifiedSummary:
      "Representative buffalo profile showcasing Ranja Dairy Farmer's structured digital livestock registry and transparent farm care.",
    generalCharacteristics:
      "Clean separation between general breed reference pages and individual confirmed farm records.",
    publicFarmNotes: "Maintained at Ranja Dairy Farmer, Ranjeetpur.",
    verifiedAttributes: {
      "Farm Location": "Ranjeetpur",
    },
    primaryImage: {
      id: "ill-buf-2a",
      url: "/images/buffalo-showcase.jpg",
      altText: "Illustrative water buffalo pasture view",
      caption: "Illustrative Pasture Portrait",
      isPrimary: true,
    },
    gallery: [
      {
        id: "ill-buf-2a",
        url: "/images/buffalo-showcase.jpg",
        altText: "Illustrative water buffalo pasture view",
        caption: "Illustrative Pasture Portrait",
        isPrimary: true,
      },
      {
        id: "ill-buf-2b",
        url: "/images/farm-story-dawn.jpg",
        altText: "Illustrative farm dawn grounds",
        caption: "Illustrative Farm Surroundings",
      },
    ],
    isFeatured: false,
    createdAt: "2026-12-25T09:00:00.000Z",
    isIllustrative: true,
  },
];

function sanitizeAttributes(raw: unknown): Record<string, string> {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
  const result: Record<string, string> = {};
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    if (typeof v === "string" && v.trim().length > 0) {
      result[k] = v.trim();
    }
  }
  return result;
}

function applyClientFilterAndPagination(
  allRecords: PublicAnimalRecord[],
  params: LivestockQueryParams,
  dataSource: "database" | "illustrative-fallback"
): LivestockQueryResult {
  const speciesFilter = params.species ?? "ALL";
  const searchTerm = (params.search ?? "").trim().toLowerCase();
  const breedSlug = (params.breedSlug ?? "").trim().toLowerCase();
  const featuredOnly = Boolean(params.featuredOnly);
  const sort: LivestockSortOption = params.sort ?? "featured";
  const page = Math.max(1, params.page ?? 1);
  const pageSize = Math.min(24, Math.max(1, params.pageSize ?? 9));

  const counts = {
    all: allRecords.length,
    cows: allRecords.filter((a) => a.species === "COW").length,
    buffaloes: allRecords.filter((a) => a.species === "BUFFALO").length,
    featured: allRecords.filter((a) => a.isFeatured).length,
  };

  let filtered = allRecords.filter((animal) => {
    if (speciesFilter !== "ALL" && animal.species !== speciesFilter) return false;
    if (featuredOnly && !animal.isFeatured) return false;
    if (breedSlug && animal.breed?.slug.toLowerCase() !== breedSlug) return false;
    if (searchTerm) {
      const haystack = [
        animal.nameEn,
        animal.namePa ?? "",
        animal.publicIdentifier ?? "",
        animal.species,
        animal.breed?.nameEn ?? "",
        animal.breed?.namePa ?? "",
        animal.verifiedSummary,
        animal.generalCharacteristics ?? "",
        ...Object.values(animal.verifiedAttributes),
      ]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(searchTerm)) return false;
    }
    return true;
  });

  filtered = [...filtered].sort((a, b) => {
    switch (sort) {
      case "name-asc":
        return a.nameEn.localeCompare(b.nameEn);
      case "name-desc":
        return b.nameEn.localeCompare(a.nameEn);
      case "newest":
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      case "featured":
      default:
        if (a.isFeatured !== b.isFeatured) return a.isFeatured ? -1 : 1;
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    }
  });

  const totalCount = filtered.length;
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
  const safePage = Math.min(page, totalPages);
  const start = (safePage - 1) * pageSize;

  return {
    dataSource,
    items: filtered.slice(start, start + pageSize),
    totalCount,
    page: safePage,
    pageSize,
    totalPages,
    counts,
  };
}

/**
 * Fetches all publicly published, non-archived livestock records from PostgreSQL,
 * falling back cleanly to clearly identified illustrative preview slots when
 * no database records are published yet.
 */
async function loadPublishedAnimals(): Promise<{
  dataSource: "database" | "illustrative-fallback";
  records: PublicAnimalRecord[];
}> {
  if (!process.env.DATABASE_URL) {
    return { dataSource: "illustrative-fallback", records: ILLUSTRATIVE_ANIMALS };
  }

  try {
    const [dbCows, dbBuffaloes] = await Promise.all([
      prisma.cowProfile.findMany({
        where: { isPublished: true, isArchived: false },
        orderBy: [{ isFeatured: "desc" }, { displayOrder: "asc" }, { createdAt: "desc" }],
        include: {
          breed: true,
          media: {
            orderBy: [{ isPrimary: "desc" }, { sortOrder: "asc" }],
            include: { mediaAsset: true },
          },
        },
      }),
      prisma.buffaloProfile.findMany({
        where: { isPublished: true, isArchived: false },
        orderBy: [{ isFeatured: "desc" }, { displayOrder: "asc" }, { createdAt: "desc" }],
        include: {
          breed: true,
          media: {
            orderBy: [{ isPrimary: "desc" }, { sortOrder: "asc" }],
            include: { mediaAsset: true },
          },
        },
      }),
    ]);

    if (dbCows.length === 0 && dbBuffaloes.length === 0) {
      return { dataSource: "illustrative-fallback", records: ILLUSTRATIVE_ANIMALS };
    }

    const mapRecord = (
      row: (typeof dbCows)[number] | (typeof dbBuffaloes)[number],
      species: "COW" | "BUFFALO"
    ): PublicAnimalRecord => {
      const fallbackUrl = species === "COW" ? "/images/cow-showcase.jpg" : "/images/buffalo-showcase.jpg";
      const gallery: AnimalGalleryImage[] =
        row.media.length > 0
          ? row.media.map((m) => ({
              id: m.mediaAsset.id,
              url: m.mediaAsset.url,
              altText: m.mediaAsset.altTextEn,
              caption: m.mediaAsset.captionEn,
              isPrimary: m.isPrimary,
            }))
          : [
              {
                id: `${row.id}-fallback`,
                url: fallbackUrl,
                altText: `${row.nameEn} — Ranja Dairy Farmer`,
                caption: "Verified Farm Profile",
                isPrimary: true,
              },
            ];

      return {
        id: row.id,
        slug: row.slug,
        species,
        nameEn: row.nameEn,
        namePa: row.namePa,
        publicIdentifier: row.tagCode,
        breed:
          row.breed && row.breed.isVerified
            ? {
                id: row.breed.id,
                slug: row.breed.slug,
                nameEn: row.breed.nameEn,
                namePa: row.breed.namePa,
                breedGroup: row.breed.breedGroup as BreedGroupCode,
              }
            : null,
        ageLabel: row.ageLabelEn,
        verifiedSummary:
          row.verifiedSummaryEn || `Verified ${species === "COW" ? "cow" : "buffalo"} profile at Ranja Dairy Farmer.`,
        generalCharacteristics: row.generalCharacteristicsEn,
        publicFarmNotes: row.publicFarmNotesEn,
        verifiedAttributes: sanitizeAttributes(row.verifiedAttributes),
        primaryImage: gallery[0]!,
        gallery,
        isFeatured: row.isFeatured,
        createdAt: row.createdAt.toISOString(),
        isIllustrative: false,
      };
    };

    const combined: PublicAnimalRecord[] = [
      ...dbCows.map((c) => mapRecord(c, "COW")),
      ...dbBuffaloes.map((b) => mapRecord(b, "BUFFALO")),
    ];

    return { dataSource: "database", records: combined };
  } catch {
    return { dataSource: "illustrative-fallback", records: ILLUSTRATIVE_ANIMALS };
  }
}

export async function queryPublicLivestock(
  params: LivestockQueryParams = {}
): Promise<LivestockQueryResult> {
  const { dataSource, records } = await loadPublishedAnimals();
  return applyClientFilterAndPagination(records, params, dataSource);
}

export async function getPublicAnimalBySlug(
  species: "COW" | "BUFFALO",
  slug: string
): Promise<{ animal: PublicAnimalRecord | null; related: PublicAnimalRecord[] }> {
  const { records } = await loadPublishedAnimals();
  const animal =
    records.find((r) => r.species === species && r.slug.toLowerCase() === slug.toLowerCase()) ??
    null;

  if (!animal) {
    return { animal: null, related: [] };
  }

  const related = records
    .filter((r) => r.id !== animal.id && (r.species === species || (animal.breed && r.breed?.slug === animal.breed.slug)))
    .slice(0, 3);

  return { animal, related };
}

/**
 * Loads the complete Breed Taxonomy Directory.
 * Strictly separates general educational breed info from confirmed farm ownership:
 * `isPresentAtFarm` is ONLY true when confirmed in PostgreSQL by the farm owner.
 */
export async function getBreedDirectory(): Promise<BreedDirectoryRecord[]> {
  const fallback: BreedDirectoryRecord[] = EDUCATIONAL_BREED_TAXONOMY.map((b) => ({
    ...b,
    confirmedFarmCount: 0,
    dataSource: "educational-reference",
  }));

  if (!process.env.DATABASE_URL) {
    return fallback;
  }

  try {
    const dbBreeds = await prisma.animalBreed.findMany({
      orderBy: [{ displayOrder: "asc" }, { nameEn: "asc" }],
      include: {
        _count: {
          select: {
            cows: { where: { isPublished: true, isArchived: false } },
            buffaloes: { where: { isPublished: true, isArchived: false } },
          },
        },
      },
    });

    if (dbBreeds.length === 0) return fallback;

    return dbBreeds.map((b) => {
      const ref = EDUCATIONAL_BREED_TAXONOMY.find((e) => e.slug === b.slug);
      const count = b._count.cows + b._count.buffaloes;
      return {
        slug: b.slug,
        species: b.species,
        breedGroup: b.breedGroup as BreedGroupCode,
        nameEn: b.nameEn,
        namePa: b.namePa || ref?.namePa || "",
        originRegion: b.originRegion || ref?.originRegion || "Verified Region",
        summaryEn: b.descriptionEn || ref?.summaryEn || "",
        generalCharacteristicsEn:
          b.generalCharacteristicsEn || ref?.generalCharacteristicsEn || "",
        dairyFarmingNotesEn: b.dairyFarmingNotesEn || ref?.dairyFarmingNotesEn || "",
        imageUrl:
          b.imageUrl ||
          ref?.imageUrl ||
          (b.species === "COW" ? "/images/cow-showcase.jpg" : "/images/buffalo-showcase.jpg"),
        imageAlt: `${b.nameEn} educational dairy breed reference`,
        isPresentAtFarm: b.isPresentAtFarm || count > 0,
        displayOrder: b.displayOrder,
        confirmedFarmCount: count,
        dataSource: "database",
      };
    });
  } catch {
    return fallback;
  }
}

export async function getBreedDetailBySlug(slug: string): Promise<{
  breed: BreedDirectoryRecord | null;
  confirmedAnimals: PublicAnimalRecord[];
}> {
  const allBreeds = await getBreedDirectory();
  const breed = allBreeds.find((b) => b.slug.toLowerCase() === slug.toLowerCase()) ?? null;
  if (!breed) return { breed: null, confirmedAnimals: [] };

  const { records } = await loadPublishedAnimals();
  const confirmedAnimals = records.filter(
    (a) => !a.isIllustrative && a.breed?.slug.toLowerCase() === breed.slug.toLowerCase()
  );

  return { breed, confirmedAnimals };
}
