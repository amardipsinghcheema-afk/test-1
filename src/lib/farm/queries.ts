import { prisma } from "@/lib/prisma";

export type GalleryCategoryCode =
  | "OUR_COWS"
  | "OUR_BUFFALOES"
  | "FARM_LANDSCAPES"
  | "DAIRY_PRODUCTS"
  | "FARM_FACILITIES"
  | "FARM_ACTIVITIES"
  | "PRODUCT_PACKAGING"
  | "FARM_VIDEOS";

export const GALLERY_CATEGORY_LABELS: Record<GalleryCategoryCode, string> = {
  OUR_COWS: "Our Cows",
  OUR_BUFFALOES: "Our Buffaloes",
  FARM_LANDSCAPES: "Farm Landscapes",
  DAIRY_PRODUCTS: "Dairy Products",
  FARM_FACILITIES: "Farm Facilities",
  FARM_ACTIVITIES: "Farm Activities",
  PRODUCT_PACKAGING: "Product Packaging",
  FARM_VIDEOS: "Farm Videos",
};

export interface FarmMilestoneItem {
  id: string;
  year: number;
  titleEn: string;
  titlePa: string | null;
  descriptionEn: string;
  isVerified: boolean;
}

export interface FarmTeamItem {
  id: string;
  fullName: string;
  roleTitleEn: string;
  bioEn: string | null;
  photoUrl: string | null;
}

export interface FarmGalleryMediaItem {
  id: string;
  title: string;
  caption: string;
  category: GalleryCategoryCode;
  assetType: "IMAGE" | "VIDEO";
  url: string;
  thumbnailUrl: string;
  videoEmbedUrl: string | null;
  captionsUrl: string | null;
  altText: string;
  ownershipSource: string;
  isFeatured: boolean;
  isIllustrative: boolean;
}

export interface VirtualTourZoneItem {
  id: string;
  slug: string;
  zoneType: string;
  nameEn: string;
  namePa: string;
  descriptionEn: string;
  panoramaUrl: string | null;
  previewImageUrl: string;
  isIllustrative3D: boolean;
  cameraPosition: [number, number, number];
  cameraTarget: [number, number, number];
  hotspots: Array<{
    id: string;
    titleEn: string;
    descriptionEn: string;
    pos: [number, number, number];
    targetLocationSlug?: string | null;
  }>;
}

/**
 * Strictly verified historical timeline baseline.
 * Never invents achievements, herd expansion numbers, or unconfirmed milestones.
 */
const BASELINE_MILESTONES: FarmMilestoneItem[] = [
  {
    id: "milestone-2017",
    year: 2017,
    titleEn: "Establishment of Ranja Dairy Farmer",
    titlePa: "ਰਾਂਝਾ ਡੇਅਰੀ ਫਾਰਮਰ ਦੀ ਸਥਾਪਨਾ",
    descriptionEn:
      "Ranja Dairy Farmer was established in 2017 in Ranjeetpur with a steadfast focus on traditional dairy farming, responsible animal care, and fresh farm dairy.",
    isVerified: true,
  },
  {
    id: "milestone-digital-flagship",
    year: 2026,
    titleEn: "Digital Heritage & Direct Customer Enquiry Platform",
    titlePa: "ਡਿਜੀਟਲ ਵਿਰਾਸਤ ਅਤੇ ਸਿੱਧੀ ਗਾਹਕ ਸੇਵਾ",
    descriptionEn:
      "Launching Ranja Dairy Farmer's official digital home—connecting households directly with our farm in Ranjeetpur while preserving verified, transparent product and livestock information.",
    isVerified: true,
  },
];

const ILLUSTRATIVE_GALLERY_MEDIA: FarmGalleryMediaItem[] = [
  {
    id: "med-hero-sunrise",
    title: "Golden Sunrise Pastures",
    caption: "Morning sunrise light across lush green farmland with cows and buffaloes.",
    category: "FARM_LANDSCAPES",
    assetType: "IMAGE",
    url: "/images/hero-farm-sunrise.jpg",
    thumbnailUrl: "/images/hero-farm-sunrise.jpg",
    videoEmbedUrl: null,
    captionsUrl: null,
    altText: "Illustrative golden sunrise over green dairy farmland with cow and buffalo",
    ownershipSource: "Original Illustrative Brand Visualization (Pending Original Farm Photography)",
    isFeatured: true,
    isIllustrative: true,
  },
  {
    id: "med-cows-pasture",
    title: "Dairy Cows in Morning Light",
    caption: "Peaceful golden-hour portrait celebrating responsible cow stewardship.",
    category: "OUR_COWS",
    assetType: "IMAGE",
    url: "/images/cow-showcase.jpg",
    thumbnailUrl: "/images/cow-showcase.jpg",
    videoEmbedUrl: null,
    captionsUrl: null,
    altText: "Illustrative golden-hour portrait of dairy cow on morning pasture",
    ownershipSource: "Original Illustrative Brand Visualization (Pending Original Farm Photography)",
    isFeatured: true,
    isIllustrative: true,
  },
  {
    id: "med-buffaloes-dawn",
    title: "Buffaloes at Dawn",
    caption: "Dignified early-morning buffalo portrait honoring rural Punjab dairy traditions.",
    category: "OUR_BUFFALOES",
    assetType: "IMAGE",
    url: "/images/buffalo-showcase.jpg",
    thumbnailUrl: "/images/buffalo-showcase.jpg",
    videoEmbedUrl: null,
    captionsUrl: null,
    altText: "Illustrative golden-hour portrait of water buffalo on misty morning pasture",
    ownershipSource: "Original Illustrative Brand Visualization (Pending Original Farm Photography)",
    isFeatured: true,
    isIllustrative: true,
  },
  {
    id: "med-homestead-facilities",
    title: "Traditional Farm Grounds & Open Shelters",
    caption: "Clean, sunlit open farmstead architecture surrounded by mature trees and fields.",
    category: "FARM_FACILITIES",
    assetType: "IMAGE",
    url: "/images/farm-story-dawn.jpg",
    thumbnailUrl: "/images/farm-story-dawn.jpg",
    videoEmbedUrl: null,
    captionsUrl: null,
    altText: "Illustrative traditional North Indian dairy farmstead and open shelters at sunrise",
    ownershipSource: "Original Illustrative Brand Visualization (Pending Original Farm Photography)",
    isFeatured: true,
    isIllustrative: true,
  },
  {
    id: "med-cow-milk-packaging",
    title: "Crystal-Clear Cow Milk Bottle Concept",
    caption: "Proposed natural clear glass bottle showcasing warm-ivory cow milk.",
    category: "PRODUCT_PACKAGING",
    assetType: "IMAGE",
    url: "/images/product-cow-milk.jpg",
    thumbnailUrl: "/images/product-cow-milk.jpg",
    videoEmbedUrl: null,
    captionsUrl: null,
    altText: "Proposed natural glass bottle of Ranja Dairy Farmer Cow Milk",
    ownershipSource: "Proposed Brand Packaging Concept",
    isFeatured: true,
    isIllustrative: true,
  },
  {
    id: "med-buffalo-milk-packaging",
    title: "Heritage Buffalo Milk Bottle Concept",
    caption: "Proposed transparent glass bottle showcasing rich natural white buffalo milk.",
    category: "DAIRY_PRODUCTS",
    assetType: "IMAGE",
    url: "/images/product-buffalo-milk.jpg",
    thumbnailUrl: "/images/product-buffalo-milk.jpg",
    videoEmbedUrl: null,
    captionsUrl: null,
    altText: "Proposed natural glass bottle of Ranja Dairy Farmer Buffalo Milk",
    ownershipSource: "Proposed Brand Packaging Concept",
    isFeatured: false,
    isIllustrative: true,
  },
  {
    id: "med-desi-ghee",
    title: "Luminous Golden Desi Ghee Jar",
    caption: "Proposed crystal-clear glass apothecary jar revealing natural golden Desi Ghee.",
    category: "DAIRY_PRODUCTS",
    assetType: "IMAGE",
    url: "/images/product-desi-ghee.jpg",
    thumbnailUrl: "/images/product-desi-ghee.jpg",
    videoEmbedUrl: null,
    captionsUrl: null,
    altText: "Proposed crystal-clear glass jar of Ranja Dairy Farmer Desi Ghee",
    ownershipSource: "Proposed Brand Packaging Concept",
    isFeatured: true,
    isIllustrative: true,
  },
  {
    id: "med-paneer-jar",
    title: "Fresh Paneer Glass Presentation",
    caption: "Proposed transparent glass jar sealed with emerald ribbon and Champagne Gold lid.",
    category: "PRODUCT_PACKAGING",
    assetType: "IMAGE",
    url: "/images/product-paneer.jpg",
    thumbnailUrl: "/images/product-paneer.jpg",
    videoEmbedUrl: null,
    captionsUrl: null,
    altText: "Proposed clear glass jar of Ranja Dairy Farmer Fresh Paneer",
    ownershipSource: "Proposed Brand Packaging Concept",
    isFeatured: false,
    isIllustrative: true,
  },
  {
    id: "med-curd-lassi",
    title: "Traditional Curd & Lassi Glass Collection",
    caption: "Proposed artisan clear glass curd container and tapered lassi carafe.",
    category: "DAIRY_PRODUCTS",
    assetType: "IMAGE",
    url: "/images/product-curd-lassi.jpg",
    thumbnailUrl: "/images/product-curd-lassi.jpg",
    videoEmbedUrl: null,
    captionsUrl: null,
    altText: "Proposed clear glass jar of curd and glass carafe of lassi for Ranja Dairy Farmer",
    ownershipSource: "Proposed Brand Packaging Concept",
    isFeatured: false,
    isIllustrative: true,
  },
  {
    id: "med-morning-activities",
    title: "Dawn Routine & Pasture Care",
    caption: "Prepared showcase slot for verified daily farm activity photographs supplied by Ranja Dairy Farmer.",
    category: "FARM_ACTIVITIES",
    assetType: "IMAGE",
    url: "/images/farm-story-dawn.jpg",
    thumbnailUrl: "/images/farm-story-dawn.jpg",
    videoEmbedUrl: null,
    captionsUrl: null,
    altText: "Illustrative morning farm activity surroundings",
    ownershipSource: "Original Illustrative Brand Visualization (Pending Original Farm Photography)",
    isFeatured: false,
    isIllustrative: true,
  },
  {
    id: "med-video-intro-slot",
    title: "Ranja Dairy Farmer — Farm Introduction Film (Awaiting Upload)",
    caption: "Dedicated cinematic video showcase slot ready for owner-recorded Ranjeetpur farm introduction footage. Click-to-play with zero autoplay sound.",
    category: "FARM_VIDEOS",
    assetType: "VIDEO",
    url: "",
    thumbnailUrl: "/images/hero-farm-sunrise.jpg",
    videoEmbedUrl: null,
    captionsUrl: null,
    altText: "Video thumbnail preview for Ranja Dairy Farmer introduction film",
    ownershipSource: "Prepared Video Slot — Awaiting Authorized Client Footage",
    isFeatured: true,
    isIllustrative: true,
  },
  {
    id: "med-video-dairy-slot",
    title: "Dairy Heritage & Packaging Reel (Awaiting Upload)",
    caption: "Prepared video reel slot for authorized dairy product showcase and livestock clips.",
    category: "FARM_VIDEOS",
    assetType: "VIDEO",
    url: "",
    thumbnailUrl: "/images/farm-story-dawn.jpg",
    videoEmbedUrl: null,
    captionsUrl: null,
    altText: "Video thumbnail preview for Ranja Dairy Farmer dairy showcase film",
    ownershipSource: "Prepared Video Slot — Awaiting Authorized Client Footage",
    isFeatured: false,
    isIllustrative: true,
  },
];

const ILLUSTRATIVE_TOUR_ZONES: VirtualTourZoneItem[] = [
  {
    id: "zone-entrance",
    slug: "farm-entrance",
    zoneType: "ENTRANCE",
    nameEn: "Farm Entrance & Welcome",
    namePa: "ਫਾਰਮ ਪ੍ਰਵੇਸ਼ ਦੁਆਰ",
    descriptionEn:
      "Illustrative artistic overview welcoming visitors to Ranja Dairy Farmer (Established 2017, Ranjeetpur). Replace with verified 360° panoramic photography when supplied.",
    panoramaUrl: null,
    previewImageUrl: "/images/farm-story-dawn.jpg",
    isIllustrative3D: true,
    cameraPosition: [14, 7.5, 16],
    cameraTarget: [0, 1.2, 0],
    hotspots: [
      {
        id: "hs-ent-1",
        titleEn: "Ranja Dairy Farmer — Est. 2017",
        descriptionEn: "Rooted in Tradition. Rich in Freshness. Located in Ranjeetpur.",
        pos: [0, 2.8, 5.5],
        targetLocationSlug: "cow-area",
      },
      {
        id: "hs-ent-2",
        titleEn: "Explore Dairy Display",
        descriptionEn: "Move to the Dairy Product Display concept zone.",
        pos: [5.5, 2.2, 2.5],
        targetLocationSlug: "dairy-display",
      },
    ],
  },
  {
    id: "zone-cow",
    slug: "cow-area",
    zoneType: "COW_AREA",
    nameEn: "Cow Pasture Area",
    namePa: "ਗਊ ਚਰਾਂਦ ਖੇਤਰ",
    descriptionEn:
      "Artistic visualization of sunlit open pastures representing our commitment to calm, attentive cow care.",
    panoramaUrl: null,
    previewImageUrl: "/images/cow-showcase.jpg",
    isIllustrative3D: true,
    cameraPosition: [-12, 5.2, 9],
    cameraTarget: [-5.5, 1.1, 1.5],
    hotspots: [
      {
        id: "hs-cow-1",
        titleEn: "Our Cows Stewardship",
        descriptionEn: "Open sunlit surroundings and attentive daily care. Visit /cows to explore our livestock catalogue.",
        pos: [-5.5, 2.2, 1.5],
        targetLocationSlug: "buffalo-area",
      },
    ],
  },
  {
    id: "zone-buffalo",
    slug: "buffalo-area",
    zoneType: "BUFFALO_AREA",
    nameEn: "Buffalo Pasture Area",
    namePa: "ਮੱਝਾਂ ਦਾ ਖੇਤਰ",
    descriptionEn:
      "Artistic visualization of peaceful green pasture habitat dedicated to responsible buffalo stewardship.",
    panoramaUrl: null,
    previewImageUrl: "/images/buffalo-showcase.jpg",
    isIllustrative3D: true,
    cameraPosition: [11, 5.2, -9],
    cameraTarget: [5.2, 1.1, -2.5],
    hotspots: [
      {
        id: "hs-buf-1",
        titleEn: "Our Buffaloes Stewardship",
        descriptionEn: "Calm shade, green pastures, and traditional rural dairy care. Visit /buffaloes for catalogue profiles.",
        pos: [5.2, 2.2, -2.5],
        targetLocationSlug: "feeding-area",
      },
    ],
  },
  {
    id: "zone-feeding",
    slug: "feeding-area",
    zoneType: "FEEDING_AREA",
    nameEn: "Sheltered Feeding Zone",
    namePa: "ਚਾਰਾ ਅਤੇ ਛਾਂ ਖੇਤਰ",
    descriptionEn:
      "Illustrative architectural visualization of clean open-sided farm shelter and shaded feeding layout.",
    panoramaUrl: null,
    previewImageUrl: "/images/farm-story-dawn.jpg",
    isIllustrative3D: true,
    cameraPosition: [-6, 5.5, -13],
    cameraTarget: [0, 1.6, -4.5],
    hotspots: [
      {
        id: "hs-feed-1",
        titleEn: "Open-Air Shelter Concept",
        descriptionEn: "Designed for airflow, shade, and tidy farm maintenance.",
        pos: [0, 3.0, -4.5],
        targetLocationSlug: "dairy-display",
      },
    ],
  },
  {
    id: "zone-display",
    slug: "dairy-display",
    zoneType: "DAIRY_DISPLAY",
    nameEn: "Dairy Product Display Area",
    namePa: "ਡੇਅਰੀ ਉਤਪਾਦ ਪ੍ਰਦਰਸ਼ਨੀ",
    descriptionEn:
      "Conceptual presentation hub linking to Ranja Dairy Farmer's natural clear-glass milk, ghee, paneer, and curd collection.",
    panoramaUrl: null,
    previewImageUrl: "/images/product-cow-milk.jpg",
    isIllustrative3D: true,
    cameraPosition: [9.5, 4.2, 7.5],
    cameraTarget: [4.2, 1.4, 2.2],
    hotspots: [
      {
        id: "hs-disp-1",
        titleEn: "Signature Dairy Collection",
        descriptionEn: "Natural clear-glass packaging concepts — explore /products or inspect 360° packaging.",
        pos: [4.2, 2.5, 2.2],
        targetLocationSlug: "farm-surroundings",
      },
    ],
  },
  {
    id: "zone-surroundings",
    slug: "farm-surroundings",
    zoneType: "FARM_SURROUNDINGS",
    nameEn: "Golden Sunrise Surroundings",
    namePa: "ਸਵੇਰ ਦਾ ਖੇਤੀਬਾੜੀ ਦ੍ਰਿਸ਼",
    descriptionEn:
      "Elevated artistic sunrise panorama celebrating the peaceful agricultural horizon of rural Ranjeetpur.",
    panoramaUrl: null,
    previewImageUrl: "/images/hero-farm-sunrise.jpg",
    isIllustrative3D: true,
    cameraPosition: [0, 11.5, 20],
    cameraTarget: [0, 0.8, 0],
    hotspots: [
      {
        id: "hs-sur-1",
        titleEn: "Return to Farm Entrance",
        descriptionEn: "Reset tour viewpoint back to the main welcome gate.",
        pos: [0, 2.6, 0],
        targetLocationSlug: "farm-entrance",
      },
    ],
  },
];

export async function getAboutFarmData(): Promise<{
  milestones: FarmMilestoneItem[];
  teamMembers: FarmTeamItem[];
  featuredGallery: FarmGalleryMediaItem[];
}> {
  if (!process.env.DATABASE_URL) {
    return {
      milestones: BASELINE_MILESTONES,
      teamMembers: [],
      featuredGallery: ILLUSTRATIVE_GALLERY_MEDIA.filter((m) => m.isFeatured && m.assetType === "IMAGE").slice(0, 4),
    };
  }

  try {
    const [dbMilestones, dbTeam, dbGallery] = await Promise.all([
      prisma.farmMilestone.findMany({
        where: { isPublished: true, isVerified: true },
        orderBy: [{ displayOrder: "asc" }, { year: "asc" }],
      }),
      prisma.farmTeamMember.findMany({
        where: { isPublished: true, hasPublicationConsent: true },
        orderBy: { displayOrder: "asc" },
      }),
      prisma.mediaAsset.findMany({
        where: { isPublished: true, isArchived: false, isFeatured: true, assetType: "IMAGE" },
        orderBy: { createdAt: "desc" },
        take: 4,
      }),
    ]);

    return {
      milestones:
        dbMilestones.length > 0
          ? dbMilestones.map((m) => ({
              id: m.id,
              year: m.year,
              titleEn: m.titleEn,
              titlePa: m.titlePa,
              descriptionEn: m.descriptionEn,
              isVerified: m.isVerified,
            }))
          : BASELINE_MILESTONES,
      teamMembers: dbTeam.map((t) => ({
        id: t.id,
        fullName: t.fullName,
        roleTitleEn: t.roleTitleEn,
        bioEn: t.bioEn,
        photoUrl: t.photoUrl,
      })),
      featuredGallery:
        dbGallery.length > 0
          ? dbGallery.map((g) => ({
              id: g.id,
              title: g.captionEn || g.altTextEn,
              caption: g.captionEn || g.altTextEn,
              category: g.galleryCategory as GalleryCategoryCode,
              assetType: "IMAGE",
              url: g.url,
              thumbnailUrl: g.thumbnailUrl || g.url,
              videoEmbedUrl: null,
              captionsUrl: null,
              altText: g.altTextEn,
              ownershipSource: g.ownershipSource || "Ranja Dairy Farmer",
              isFeatured: g.isFeatured,
              isIllustrative: g.isIllustrative,
            }))
          : ILLUSTRATIVE_GALLERY_MEDIA.filter((m) => m.isFeatured && m.assetType === "IMAGE").slice(0, 4),
    };
  } catch {
    return {
      milestones: BASELINE_MILESTONES,
      teamMembers: [],
      featuredGallery: ILLUSTRATIVE_GALLERY_MEDIA.filter((m) => m.isFeatured && m.assetType === "IMAGE").slice(0, 4),
    };
  }
}

export async function getFarmGalleryMedia(): Promise<{
  dataSource: "database" | "illustrative-fallback";
  items: FarmGalleryMediaItem[];
}> {
  if (!process.env.DATABASE_URL) {
    return { dataSource: "illustrative-fallback", items: ILLUSTRATIVE_GALLERY_MEDIA };
  }

  try {
    const dbMedia = await prisma.mediaAsset.findMany({
      where: { isPublished: true, isArchived: false, assetType: { in: ["IMAGE", "VIDEO"] } },
      orderBy: [{ isFeatured: "desc" }, { createdAt: "desc" }],
    });

    if (dbMedia.length === 0) {
      return { dataSource: "illustrative-fallback", items: ILLUSTRATIVE_GALLERY_MEDIA };
    }

    return {
      dataSource: "database",
      items: dbMedia.map((m) => ({
        id: m.id,
        title: m.captionEn || m.altTextEn,
        caption: m.captionEn || m.altTextEn,
        category: m.galleryCategory as GalleryCategoryCode,
        assetType: m.assetType === "VIDEO" ? "VIDEO" : "IMAGE",
        url: m.url,
        thumbnailUrl: m.thumbnailUrl || m.url || "/images/hero-farm-sunrise.jpg",
        videoEmbedUrl: m.videoEmbedUrl,
        captionsUrl: m.captionsUrl,
        altText: m.altTextEn,
        ownershipSource: m.ownershipSource || "Ranja Dairy Farmer",
        isFeatured: m.isFeatured,
        isIllustrative: m.isIllustrative,
      })),
    };
  } catch {
    return { dataSource: "illustrative-fallback", items: ILLUSTRATIVE_GALLERY_MEDIA };
  }
}

export async function getVirtualTourLocations(): Promise<{
  dataSource: "database" | "illustrative-fallback";
  zones: VirtualTourZoneItem[];
}> {
  if (!process.env.DATABASE_URL) {
    return { dataSource: "illustrative-fallback", zones: ILLUSTRATIVE_TOUR_ZONES };
  }

  try {
    const dbZones = await prisma.virtualTourLocation.findMany({
      where: { isPublished: true, isPublicApproved: true },
      orderBy: { displayOrder: "asc" },
      include: { hotspots: { orderBy: { sortOrder: "asc" } } },
    });

    if (dbZones.length === 0) {
      return { dataSource: "illustrative-fallback", zones: ILLUSTRATIVE_TOUR_ZONES };
    }

    return {
      dataSource: "database",
      zones: dbZones.map((z, idx) => {
        const ref = ILLUSTRATIVE_TOUR_ZONES[idx % ILLUSTRATIVE_TOUR_ZONES.length]!;
        return {
          id: z.id,
          slug: z.slug,
          zoneType: z.zoneType,
          nameEn: z.nameEn,
          namePa: z.namePa || ref.namePa,
          descriptionEn: z.descriptionEn,
          panoramaUrl: z.panoramaUrl,
          previewImageUrl: z.previewImageUrl || ref.previewImageUrl,
          isIllustrative3D: z.isIllustrative3D || !z.panoramaUrl,
          cameraPosition: ref.cameraPosition,
          cameraTarget: ref.cameraTarget,
          hotspots: z.hotspots.map((h) => ({
            id: h.id,
            titleEn: h.titleEn,
            descriptionEn: h.descriptionEn,
            pos: [h.posX, h.posY, h.posZ],
            targetLocationSlug: h.targetLocationSlug,
          })),
        };
      }),
    };
  } catch {
    return { dataSource: "illustrative-fallback", zones: ILLUSTRATIVE_TOUR_ZONES };
  }
}
