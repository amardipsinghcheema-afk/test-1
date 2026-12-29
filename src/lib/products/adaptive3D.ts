export type PerformanceTier = "high" | "standard" | "low";

export type DairyModel3DKey =
  | "GLASS_BOTTLE"
  | "MILK_POUCH"
  | "GHEE_JAR"
  | "PANEER_PACK"
  | "CURD_CONTAINER"
  | "BUTTER_PACK"
  | "LASSI_BOTTLE";

export interface Adaptive3DConfig {
  tier: PerformanceTier;
  tierLabel: string;
  dpr: [number, number];
  radialSegments: number;
  enableEnvironment: boolean;
  enableContactShadows: boolean;
  defaultStaticOnMobile: boolean;
}

export interface Product3DAssetMetadata {
  key: DairyModel3DKey;
  label: string;
  format: "PROCEDURAL_LATHE" | "PROCEDURAL_MESH";
  ownershipRecord: string;
  isProposedConcept: boolean;
  estimatedTrianglesHigh: number;
  previewImageUrl: string;
}

export const DAIRY_3D_ASSET_REGISTRY: Record<DairyModel3DKey, Product3DAssetMetadata> = {
  GLASS_BOTTLE: {
    key: "GLASS_BOTTLE",
    label: "Crystal-Clear Glass Milk Bottle",
    format: "PROCEDURAL_LATHE",
    ownershipRecord: "Original Ranja Dairy Farmer Procedural 3D Asset (Zero Third-Party Models)",
    isProposedConcept: true,
    estimatedTrianglesHigh: 4200,
    previewImageUrl: "/images/product-cow-milk.jpg",
  },
  MILK_POUCH: {
    key: "MILK_POUCH",
    label: "Branded Dairy Milk Pouch",
    format: "PROCEDURAL_MESH",
    ownershipRecord: "Original Ranja Dairy Farmer Procedural 3D Asset (Zero Third-Party Models)",
    isProposedConcept: true,
    estimatedTrianglesHigh: 2400,
    previewImageUrl: "/images/product-buffalo-milk.jpg",
  },
  GHEE_JAR: {
    key: "GHEE_JAR",
    label: "Apothecary Desi Ghee Glass Jar",
    format: "PROCEDURAL_LATHE",
    ownershipRecord: "Original Ranja Dairy Farmer Procedural 3D Asset (Zero Third-Party Models)",
    isProposedConcept: true,
    estimatedTrianglesHigh: 3800,
    previewImageUrl: "/images/product-desi-ghee.jpg",
  },
  PANEER_PACK: {
    key: "PANEER_PACK",
    label: "Fresh Paneer Clear Glass & Sealed Pack",
    format: "PROCEDURAL_LATHE",
    ownershipRecord: "Original Ranja Dairy Farmer Procedural 3D Asset (Zero Third-Party Models)",
    isProposedConcept: true,
    estimatedTrianglesHigh: 3600,
    previewImageUrl: "/images/product-paneer.jpg",
  },
  CURD_CONTAINER: {
    key: "CURD_CONTAINER",
    label: "Artisan Curd (Dahi) Glass Container",
    format: "PROCEDURAL_LATHE",
    ownershipRecord: "Original Ranja Dairy Farmer Procedural 3D Asset (Zero Third-Party Models)",
    isProposedConcept: true,
    estimatedTrianglesHigh: 3500,
    previewImageUrl: "/images/product-curd.jpg",
  },
  BUTTER_PACK: {
    key: "BUTTER_PACK",
    label: "Farm Butter Glass Crock",
    format: "PROCEDURAL_LATHE",
    ownershipRecord: "Original Ranja Dairy Farmer Procedural 3D Asset (Zero Third-Party Models)",
    isProposedConcept: true,
    estimatedTrianglesHigh: 3200,
    previewImageUrl: "/images/product-butter.jpg",
  },
  LASSI_BOTTLE: {
    key: "LASSI_BOTTLE",
    label: "Traditional Lassi Glass Carafe",
    format: "PROCEDURAL_LATHE",
    ownershipRecord: "Original Ranja Dairy Farmer Procedural 3D Asset (Zero Third-Party Models)",
    isProposedConcept: true,
    estimatedTrianglesHigh: 4100,
    previewImageUrl: "/images/product-lassi.jpg",
  },
};

/**
 * Detects device rendering capability to provide adaptive Three.js quality:
 * - High-performance desktop: full studio environment, crisp DPR up to 2, 64 radial segments
 * - Standard laptop/tablet: balanced DPR up to 1.5, 44 segments
 * - Mobile / low-memory devices: lightweight geometry (28 segments), lower DPR, optional static mode
 */
export function detectAdaptive3DConfig(): Adaptive3DConfig {
  if (typeof window === "undefined") {
    return {
      tier: "standard",
      tierLabel: "Standard Studio 3D",
      dpr: [1, 1.5],
      radialSegments: 44,
      enableEnvironment: true,
      enableContactShadows: true,
      defaultStaticOnMobile: false,
    };
  }

  const width = window.innerWidth;
  const cores = navigator.hardwareConcurrency || 4;
  const navWithMem = navigator as Navigator & { deviceMemory?: number };
  const memory = navWithMem.deviceMemory || 4;
  const isSmallMobile = width < 640;

  if (isSmallMobile || cores <= 2 || memory <= 2) {
    return {
      tier: "low",
      tierLabel: "Eco Mobile 3D",
      dpr: [1, 1.25],
      radialSegments: 28,
      enableEnvironment: false,
      enableContactShadows: false,
      defaultStaticOnMobile: false,
    };
  }

  if (width >= 1200 && cores >= 6 && memory >= 4) {
    return {
      tier: "high",
      tierLabel: "High-Fidelity Studio 3D",
      dpr: [1, 1.85],
      radialSegments: 64,
      enableEnvironment: true,
      enableContactShadows: true,
      defaultStaticOnMobile: false,
    };
  }

  return {
    tier: "standard",
    tierLabel: "Balanced Studio 3D",
    dpr: [1, 1.5],
    radialSegments: 44,
    enableEnvironment: true,
    enableContactShadows: true,
    defaultStaticOnMobile: false,
  };
}
