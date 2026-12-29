import { BRAND_INFO } from "@/config/brand";
import { getFarmGalleryMedia } from "@/lib/farm/queries";
import { getBreedDirectory, queryPublicLivestock } from "@/lib/livestock/queries";
import { prisma } from "@/lib/prisma";
import { queryPublicProducts } from "@/lib/products/queries";

export interface HomepageProductItem {
  id: string;
  slug: string;
  name: string;
  categoryName: string;
  shortDescription: string;
  imageUrl: string;
  imageAlt: string;
  /** Only populated when supplied by the farm owner in the database */
  availabilityLabel: string;
  availabilityVariant: "emerald" | "gold" | "neutral" | "unavailable";
  /** Only populated when owner supplies a price */
  formattedPrice: string | null;
  has360View: boolean;
  isIllustrative: boolean;
}

export interface HomepageLivestockItem {
  id: string;
  slug: string;
  species: "COW" | "BUFFALO";
  name: string;
  breedName: string | null;
  summary: string;
  imageUrl: string;
  imageAlt: string;
  isIllustrative: boolean;
}

export interface HomepageGalleryItem {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  imageAlt: string;
  isIllustrative: boolean;
  assetType?: "IMAGE" | "VIDEO";
  videoUrl?: string;
}

export interface HomepageBusinessInfo {
  businessName: string;
  establishedYear: number;
  address: string;
  mobile: string;
  tagline: string;
  taglinePa: string;
  socialLinks: Array<{ label: string; url: string }>;
}

export interface HomepageData {
  dataSource: "database" | "illustrative-fallback";
  business: HomepageBusinessInfo;
  hero: {
    eyebrow: string;
    headline: string;
    headlinePa: string;
    subtitle: string;
    imageUrl: string;
    imageAlt: string;
    isIllustrative: boolean;
  };
  products: HomepageProductItem[];
  cows: HomepageLivestockItem[];
  buffaloes: HomepageLivestockItem[];
  recentAnimals: HomepageLivestockItem[];
  confirmedBreeds: Array<{ slug: string; nameEn: string; species: "COW" | "BUFFALO" }>;
  farmStory: {
    eyebrow: string;
    heading: string;
    paragraphs: string[];
    imageUrl: string;
    imageAlt: string;
    isIllustrative: boolean;
  };
  gallery: HomepageGalleryItem[];
}

const ILLUSTRATIVE_PRODUCTS: HomepageProductItem[] = [
  {
    id: "illustrative-cow-milk",
    slug: "cow-milk",
    name: "Cow Milk",
    categoryName: "Fresh Milk",
    shortDescription:
      "Fresh farm cow milk presented in crystal-clear glass bottle packaging to preserve natural purity and taste straight from Ranjeetpur.",
    imageUrl: "/images/product-cow-milk.jpg",
    imageAlt: "Ranja Dairy Farmer Cow Milk in a crystal-clear glass bottle",
    availabilityLabel: "Enquire for Availability",
    availabilityVariant: "emerald",
    formattedPrice: null,
    has360View: true,
    isIllustrative: true,
  },
  {
    id: "illustrative-buffalo-milk",
    slug: "buffalo-milk",
    name: "Buffalo Milk",
    categoryName: "Fresh Milk",
    shortDescription:
      "Rich, creamy farm buffalo milk presented in clear heritage glass bottle packaging, handled with attentive daily care.",
    imageUrl: "/images/product-buffalo-milk.jpg",
    imageAlt: "Ranja Dairy Farmer Buffalo Milk in a crystal-clear glass bottle",
    availabilityLabel: "Enquire for Availability",
    availabilityVariant: "emerald",
    formattedPrice: null,
    has360View: true,
    isIllustrative: true,
  },
  {
    id: "illustrative-desi-ghee",
    slug: "desi-ghee",
    name: "Desi Ghee",
    categoryName: "Traditional Ghee",
    shortDescription:
      "Traditional golden Desi Ghee presented in transparent glass jar packaging that reveals its rich natural golden hue.",
    imageUrl: "/images/product-desi-ghee.jpg",
    imageAlt: "Ranja Dairy Farmer Desi Ghee in a crystal-clear glass jar",
    availabilityLabel: "Enquire for Availability",
    availabilityVariant: "emerald",
    formattedPrice: null,
    has360View: true,
    isIllustrative: true,
  },
  {
    id: "illustrative-paneer",
    slug: "paneer",
    name: "Fresh Paneer",
    categoryName: "Fresh Dairy",
    shortDescription:
      "Soft, fresh farm paneer prepared with traditional dairy care and sealed cleanly in transparent glass presentation.",
    imageUrl: "/images/product-paneer.jpg",
    imageAlt: "Ranja Dairy Farmer Fresh Paneer in a crystal-clear glass jar",
    availabilityLabel: "Enquire for Availability",
    availabilityVariant: "emerald",
    formattedPrice: null,
    has360View: false,
    isIllustrative: true,
  },
  {
    id: "illustrative-curd",
    slug: "curd",
    name: "Traditional Curd",
    categoryName: "Cultured Dairy",
    shortDescription:
      "Thick, naturally set dairy curd presented in clear wide-mouth artisan glass jars for authentic home freshness.",
    imageUrl: "/images/product-curd.jpg",
    imageAlt: "Ranja Dairy Farmer Traditional Curd in a clear glass jar",
    availabilityLabel: "Enquire for Availability",
    availabilityVariant: "emerald",
    formattedPrice: null,
    has360View: false,
    isIllustrative: true,
  },
  {
    id: "illustrative-butter",
    slug: "butter",
    name: "Farm Butter",
    categoryName: "Farm Butter",
    shortDescription:
      "Churned traditional farm butter showcased in clear glass crock jars with brushed Champagne Gold sealing.",
    imageUrl: "/images/product-butter.jpg",
    imageAlt: "Ranja Dairy Farmer Farm Butter in a crystal-clear glass jar",
    availabilityLabel: "Enquire for Availability",
    availabilityVariant: "emerald",
    formattedPrice: null,
    has360View: false,
    isIllustrative: true,
  },
  {
    id: "illustrative-lassi",
    slug: "lassi",
    name: "Traditional Lassi",
    categoryName: "Traditional Beverage",
    shortDescription:
      "Refreshing cultured dairy lassi presented in tall crystal-clear glass carafes inspired by Punjab's timeless hospitality.",
    imageUrl: "/images/product-lassi.jpg",
    imageAlt: "Ranja Dairy Farmer Traditional Lassi in a clear glass carafe",
    availabilityLabel: "Enquire for Availability",
    availabilityVariant: "emerald",
    formattedPrice: null,
    has360View: false,
    isIllustrative: true,
  },
  {
    id: "illustrative-other",
    slug: "other-dairy-products",
    name: "Seasonal Farm Offerings",
    categoryName: "Farm Specials",
    shortDescription:
      "Additional fresh seasonal dairy preparations available upon direct enquiry with Ranja Dairy Farmer in Ranjeetpur.",
    imageUrl: "/images/product-cow-milk.jpg",
    imageAlt: "Ranja Dairy Farmer seasonal dairy collection",
    availabilityLabel: "On Request",
    availabilityVariant: "gold",
    formattedPrice: null,
    has360View: false,
    isIllustrative: true,
  },
];

const ILLUSTRATIVE_COWS: HomepageLivestockItem[] = [
  {
    id: "illustrative-cow-1",
    slug: "our-cows-preview",
    species: "COW",
    name: "Dairy Cow Showcase",
    breedName: null,
    summary:
      "Illustrative farm portrait. Individual cow profiles, verified breed classifications, and confirmed photography from Ranjeetpur will be published in Phase 4 and managed via the Admin Dashboard.",
    imageUrl: "/images/cow-showcase.jpg",
    imageAlt: "Illustrative golden-hour portrait of dairy cows grazing on green farmland",
    isIllustrative: true,
  },
];

const ILLUSTRATIVE_BUFFALOES: HomepageLivestockItem[] = [
  {
    id: "illustrative-buffalo-1",
    slug: "our-buffaloes-preview",
    species: "BUFFALO",
    name: "Dairy Buffalo Showcase",
    breedName: null,
    summary:
      "Illustrative farm portrait. Confirmed buffalo profiles, verified breed details, and authentic farm photography from Ranjeetpur will be published in Phase 4.",
    imageUrl: "/images/buffalo-showcase.jpg",
    imageAlt: "Illustrative golden-hour portrait of black water buffaloes on green pasture",
    isIllustrative: true,
  },
];

const ILLUSTRATIVE_GALLERY: HomepageGalleryItem[] = [
  {
    id: "gal-hero",
    title: "Golden Sunrise Pastures",
    category: "Farm Landscapes",
    imageUrl: "/images/hero-farm-sunrise.jpg",
    imageAlt: "Illustrative golden sunrise over lush green dairy farmland with cow and buffalo",
    isIllustrative: true,
  },
  {
    id: "gal-cows",
    title: "Dairy Cows in Morning Light",
    category: "Dairy Cows",
    imageUrl: "/images/cow-showcase.jpg",
    imageAlt: "Illustrative photograph of healthy dairy cows on sunlit pasture",
    isIllustrative: true,
  },
  {
    id: "gal-buffaloes",
    title: "Buffaloes at Dawn",
    category: "Buffaloes",
    imageUrl: "/images/buffalo-showcase.jpg",
    imageAlt: "Illustrative photograph of water buffaloes in golden morning mist",
    isIllustrative: true,
  },
  {
    id: "gal-farm",
    title: "Heritage Farm Grounds",
    category: "Farm Facilities",
    imageUrl: "/images/farm-story-dawn.jpg",
    imageAlt: "Illustrative view of serene traditional dairy farm homestead and pastures at sunrise",
    isIllustrative: true,
  },
  {
    id: "gal-milk",
    title: "Natural Glass Milk Presentation",
    category: "Dairy Products",
    imageUrl: "/images/product-cow-milk.jpg",
    imageAlt: "Illustrative studio concept of natural cow milk in crystal-clear glass bottle",
    isIllustrative: true,
  },
  {
    id: "gal-ghee",
    title: "Natural Golden Desi Ghee",
    category: "Dairy Products",
    imageUrl: "/images/product-desi-ghee.jpg",
    imageAlt: "Illustrative studio concept of golden Desi Ghee in crystal-clear glass jar",
    isIllustrative: true,
  },
];

function mapAvailability(status?: string | null): {
  label: string;
  variant: "emerald" | "gold" | "neutral" | "unavailable";
} {
  switch (status) {
    case "AVAILABLE":
      return { label: "Available", variant: "emerald" };
    case "LIMITED":
      return { label: "Limited Availability", variant: "gold" };
    case "SEASONAL":
      return { label: "Seasonal", variant: "gold" };
    case "UNAVAILABLE":
      return { label: "Currently Unavailable", variant: "unavailable" };
    default:
      return { label: "Confirmed on Enquiry", variant: "neutral" };
  }
}

/**
 * Loads homepage data dynamically from PostgreSQL via Prisma when available,
 * gracefully falling back to clearly marked illustrative visuals until the
 * farm owner connects the database and publishes confirmed farm content.
 */
export async function getHomepageData(): Promise<HomepageData> {
  const defaultBusiness: HomepageBusinessInfo = {
    businessName: BRAND_INFO.businessName,
    establishedYear: BRAND_INFO.establishedYear,
    address: BRAND_INFO.address,
    mobile: BRAND_INFO.mobile,
    tagline: BRAND_INFO.tagline,
    taglinePa: BRAND_INFO.taglinePa,
    socialLinks: [],
  };

  const [livestockResult, breedDirectory, productResult, farmGalleryResult] = await Promise.all([
    queryPublicLivestock({ sort: "featured", pageSize: 12 }),
    getBreedDirectory(),
    queryPublicProducts({ sort: "featured", pageSize: 8 }),
    getFarmGalleryMedia(),
  ]);

  const mappedFarmGallery: HomepageGalleryItem[] = [
    ...farmGalleryResult.items
      .filter((m) => m.assetType === "IMAGE")
      .slice(0, 5)
      .map((m) => ({
        id: m.id,
        title: m.title,
        category: m.category.replace(/_/g, " "),
        imageUrl: m.thumbnailUrl,
        imageAlt: m.altText,
        isIllustrative: m.isIllustrative,
        assetType: "IMAGE" as const,
      })),
    ...farmGalleryResult.items
      .filter((m) => m.assetType === "VIDEO")
      .slice(0, 1)
      .map((v) => ({
        id: v.id,
        title: v.title,
        category: "Featured Farm Video",
        imageUrl: v.thumbnailUrl,
        imageAlt: v.altText,
        isIllustrative: v.isIllustrative,
        assetType: "VIDEO" as const,
        videoUrl: v.url,
      })),
  ];

  const mappedProducts: HomepageProductItem[] = productResult.items.map((p) => ({
    id: p.id,
    slug: p.slug,
    name: p.nameEn,
    categoryName: p.category.nameEn,
    shortDescription: p.shortSummary,
    imageUrl: p.primaryImage.url,
    imageAlt: p.primaryImage.altText,
    availabilityLabel: p.availabilityLabel,
    availabilityVariant: p.availabilityVariant,
    formattedPrice: p.formattedStartingPrice,
    has360View: p.show360Viewer,
    isIllustrative: p.isIllustrative,
  }));

  const mappedCows: HomepageLivestockItem[] = livestockResult.items
    .filter((a) => a.species === "COW")
    .slice(0, 2)
    .map((c) => ({
      id: c.id,
      slug: c.slug,
      species: "COW",
      name: c.nameEn,
      breedName: c.breed?.nameEn ?? null,
      summary: c.verifiedSummary,
      imageUrl: c.primaryImage.url,
      imageAlt: c.primaryImage.altText,
      isIllustrative: c.isIllustrative,
    }));

  const mappedBuffaloes: HomepageLivestockItem[] = livestockResult.items
    .filter((a) => a.species === "BUFFALO")
    .slice(0, 2)
    .map((b) => ({
      id: b.id,
      slug: b.slug,
      species: "BUFFALO",
      name: b.nameEn,
      breedName: b.breed?.nameEn ?? null,
      summary: b.verifiedSummary,
      imageUrl: b.primaryImage.url,
      imageAlt: b.primaryImage.altText,
      isIllustrative: b.isIllustrative,
    }));

  const recentAnimals: HomepageLivestockItem[] = [...livestockResult.items]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 4)
    .map((a) => ({
      id: a.id,
      slug: a.slug,
      species: a.species,
      name: a.nameEn,
      breedName: a.breed?.nameEn ?? null,
      summary: a.verifiedSummary,
      imageUrl: a.primaryImage.url,
      imageAlt: a.primaryImage.altText,
      isIllustrative: a.isIllustrative,
    }));

  const confirmedBreeds = breedDirectory
    .filter((b) => b.isPresentAtFarm)
    .map((b) => ({ slug: b.slug, nameEn: b.nameEn, species: b.species }));

  const fallback: HomepageData = {
    dataSource: livestockResult.dataSource,
    business: defaultBusiness,
    hero: {
      eyebrow: `ESTABLISHED ${BRAND_INFO.establishedYear} • ${BRAND_INFO.address.toUpperCase()}`,
      headline: BRAND_INFO.tagline,
      headlinePa: BRAND_INFO.taglinePa,
      subtitle:
        "Welcome to Ranja Dairy Farmer in Ranjeetpur—dedicated to dairy farming tradition, responsible animal care, and fresh farm offerings since 2017.",
      imageUrl: "/images/hero-farm-sunrise.jpg",
      imageAlt: "Illustrative golden sunrise over dairy farm pastures with cow and buffalo",
      isIllustrative: true,
    },
    products: mappedProducts.length > 0 ? mappedProducts : ILLUSTRATIVE_PRODUCTS,
    cows: mappedCows.length > 0 ? mappedCows : ILLUSTRATIVE_COWS,
    buffaloes: mappedBuffaloes.length > 0 ? mappedBuffaloes : ILLUSTRATIVE_BUFFALOES,
    recentAnimals,
    confirmedBreeds,
    farmStory: {
      eyebrow: `OUR FARM STORY • ESTABLISHED ${BRAND_INFO.establishedYear}`,
      heading: "Rooted in Ranjeetpur Since 2017",
      paragraphs: [
        "Founded in 2017 in Ranjeetpur, Ranja Dairy Farmer was built on a straightforward commitment: honoring traditional dairy farming while focusing on freshness, cleanliness, and dedicated customer service.",
        "Every chapter of our farm history, livestock stewardship, and confirmed dairy collection published on this platform reflects verified information supplied directly by Ranja Dairy Farmer.",
      ],
      imageUrl: "/images/farm-story-dawn.jpg",
      imageAlt: "Illustrative golden sunrise over traditional dairy farm grounds and green fields",
      isIllustrative: true,
    },
    gallery: mappedFarmGallery.length > 0 ? mappedFarmGallery : ILLUSTRATIVE_GALLERY,
  };

  if (!process.env.DATABASE_URL) {
    return fallback;
  }

  try {
    const [settings, dbProducts, dbCows, dbBuffaloes, dbGallery] = await Promise.all([
      prisma.businessSetting.findUnique({ where: { singletonKey: "OFFICIAL" } }),
      prisma.dairyProduct.findMany({
        where: { isPublished: true },
        orderBy: [{ isFeatured: "desc" }, { displayOrder: "asc" }],
        take: 8,
        include: {
          category: true,
          availability: true,
          packagingSizes: { where: { isActive: true }, orderBy: { displayOrder: "asc" } },
          media: {
            orderBy: [{ isPrimary: "desc" }, { sortOrder: "asc" }],
            take: 1,
            include: { mediaAsset: true },
          },
        },
      }),
      prisma.cowProfile.findMany({
        where: { isPublished: true },
        orderBy: [{ isFeatured: "desc" }, { displayOrder: "asc" }],
        take: 3,
        include: {
          breed: true,
          media: {
            orderBy: [{ isPrimary: "desc" }, { sortOrder: "asc" }],
            take: 1,
            include: { mediaAsset: true },
          },
        },
      }),
      prisma.buffaloProfile.findMany({
        where: { isPublished: true },
        orderBy: [{ isFeatured: "desc" }, { displayOrder: "asc" }],
        take: 3,
        include: {
          breed: true,
          media: {
            orderBy: [{ isPrimary: "desc" }, { sortOrder: "asc" }],
            take: 1,
            include: { mediaAsset: true },
          },
        },
      }),
      prisma.mediaAsset.findMany({
        where: { isPublished: true, folder: "GALLERY", assetType: "IMAGE" },
        orderBy: { createdAt: "desc" },
        take: 6,
      }),
    ]);

    const parsedSocials = Array.isArray(settings?.socialLinks)
      ? (settings.socialLinks as Array<{ label?: string; url?: string }>)
          .filter((s): s is { label: string; url: string } => Boolean(s?.label && s?.url))
      : [];

    const business: HomepageBusinessInfo = {
      businessName: settings?.businessName || BRAND_INFO.businessName,
      establishedYear: settings?.establishedYear || BRAND_INFO.establishedYear,
      address: settings?.address || BRAND_INFO.address,
      mobile: settings?.mobile || BRAND_INFO.mobile,
      tagline: settings?.taglineEn || BRAND_INFO.tagline,
      taglinePa: settings?.taglinePa || BRAND_INFO.taglinePa,
      socialLinks: parsedSocials,
    };

    const products: HomepageProductItem[] =
      dbProducts.length > 0
        ? dbProducts.map((p) => {
            const avail = mapAvailability(p.availability?.status);
            const defaultPack = p.packagingSizes.find((s) => s.isDefault) ?? p.packagingSizes[0];
            const formattedPrice =
              defaultPack?.price !== null && defaultPack?.price !== undefined
                ? `${defaultPack.currency} ${Number(defaultPack.price).toFixed(2)} / ${defaultPack.labelEn}`
                : null;
            const media = p.media[0]?.mediaAsset;
            return {
              id: p.id,
              slug: p.slug,
              name: p.nameEn,
              categoryName: p.category.nameEn,
              shortDescription: p.shortSummaryEn || p.descriptionEn || "Verified dairy product from Ranja Dairy Farmer.",
              imageUrl: media?.url || "/images/product-cow-milk.jpg",
              imageAlt: media?.altTextEn || `${p.nameEn} — Ranja Dairy Farmer`,
              availabilityLabel: avail.label,
              availabilityVariant: avail.variant,
              formattedPrice,
              has360View: p.show360Viewer,
              isIllustrative: false,
            };
          })
        : fallback.products;

    const cows: HomepageLivestockItem[] =
      dbCows.length > 0
        ? dbCows.map((c) => {
            const media = c.media[0]?.mediaAsset;
            return {
              id: c.id,
              slug: c.slug,
              species: "COW",
              name: c.nameEn,
              breedName: c.breed?.isVerified ? c.breed.nameEn : null,
              summary: c.verifiedSummaryEn || "Verified dairy cow profile at Ranja Dairy Farmer.",
              imageUrl: media?.url || "/images/cow-showcase.jpg",
              imageAlt: media?.altTextEn || `${c.nameEn} — Ranja Dairy Farmer`,
              isIllustrative: false,
            };
          })
        : fallback.cows;

    const buffaloes: HomepageLivestockItem[] =
      dbBuffaloes.length > 0
        ? dbBuffaloes.map((b) => {
            const media = b.media[0]?.mediaAsset;
            return {
              id: b.id,
              slug: b.slug,
              species: "BUFFALO",
              name: b.nameEn,
              breedName: b.breed?.isVerified ? b.breed.nameEn : null,
              summary: b.verifiedSummaryEn || "Verified buffalo profile at Ranja Dairy Farmer.",
              imageUrl: media?.url || "/images/buffalo-showcase.jpg",
              imageAlt: media?.altTextEn || `${b.nameEn} — Ranja Dairy Farmer`,
              isIllustrative: false,
            };
          })
        : fallback.buffaloes;

    const gallery: HomepageGalleryItem[] =
      dbGallery.length > 0
        ? dbGallery.map((m) => ({
            id: m.id,
            title: m.captionEn || m.altTextEn,
            category: "Farm Gallery",
            imageUrl: m.url,
            imageAlt: m.altTextEn,
            isIllustrative: false,
          }))
        : fallback.gallery;

    return {
      ...fallback,
      dataSource: "database",
      business,
      products: mappedProducts.length > 0 ? mappedProducts : products,
      cows: mappedCows.length > 0 ? mappedCows : cows,
      buffaloes: mappedBuffaloes.length > 0 ? mappedBuffaloes : buffaloes,
      recentAnimals,
      confirmedBreeds,
      gallery: mappedFarmGallery.length > 0 ? mappedFarmGallery : gallery,
    };
  } catch {
    return fallback;
  }
}
