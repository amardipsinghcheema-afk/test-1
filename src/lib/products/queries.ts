import { prisma } from "@/lib/prisma";
import type { DairyModel3DKey } from "./adaptive3D";

export type ProductSortOption =
  | "featured"
  | "newest"
  | "name-asc"
  | "name-desc"
  | "price-asc"
  | "price-desc";

export type ProductCollectionFilter =
  | "all"
  | "featured"
  | "milk"
  | "traditional"
  | "newest"
  | "available";

export interface PublicPackagingVariation {
  id: string;
  labelEn: string;
  labelPa: string | null;
  measurementUnit: string;
  variationType: string | null;
  variationImageUrl?: string | null;
  modelKeyOverride?: DairyModel3DKey | null;
  /** Strictly null unless farm owner supplied a verified price */
  price: number | null;
  currency: string;
  formattedPrice: string | null;
  isDefault: boolean;
}

export interface PublicProductMedia {
  id: string;
  url: string;
  altText: string;
  caption: string | null;
  mediaRole: string;
  isProposedConcept: boolean;
  isPrimary: boolean;
}

export interface PublicDairyProduct {
  id: string;
  productCode: string | null;
  slug: string;
  nameEn: string;
  namePa: string | null;
  category: {
    id: string;
    slug: string;
    nameEn: string;
    namePa: string | null;
    categoryGroup: "MILK_PRODUCTS" | "TRADITIONAL_DAIRY";
  };
  productType: string | null;
  shortSummary: string;
  description: string | null;
  ingredients: string | null;
  allergenInfo: string | null;
  storageInstructions: string | null;
  shelfLifeInfo: string | null;
  verifiedDetails: Record<string, string>;
  packagingConceptType: string;
  modelKey: DairyModel3DKey;
  liquidTintHex?: string;
  packagingSizes: PublicPackagingVariation[];
  availabilityStatus: "AVAILABLE" | "LIMITED" | "SEASONAL" | "ON_ENQUIRY" | "UNAVAILABLE";
  availabilityLabel: string;
  availabilityVariant: "emerald" | "gold" | "neutral" | "unavailable";
  availabilityNote: string | null;
  /** Lowest supplied price if owner configured prices; otherwise null */
  startingPrice: number | null;
  formattedStartingPrice: string | null;
  primaryImage: PublicProductMedia;
  media: PublicProductMedia[];
  show360Viewer: boolean;
  model3dVariant: "milk-bottle" | "ghee-jar" | "curd-jar";
  isFeatured: boolean;
  createdAt: string;
  isIllustrative: boolean;
}

export interface ProductQueryParams {
  collection?: ProductCollectionFilter;
  categorySlug?: string;
  search?: string;
  packagingSize?: string;
  availability?: string;
  pricedOnly?: boolean;
  sort?: ProductSortOption;
  page?: number;
  pageSize?: number;
}

export interface ProductQueryResult {
  dataSource: "database" | "illustrative-fallback";
  items: PublicDairyProduct[];
  categories: Array<{
    slug: string;
    nameEn: string;
    namePa: string | null;
    categoryGroup: "MILK_PRODUCTS" | "TRADITIONAL_DAIRY";
    count: number;
  }>;
  packagingSizeOptions: string[];
  totalCount: number;
  page: number;
  pageSize: number;
  totalPages: number;
  counts: {
    all: number;
    featured: number;
    milk: number;
    traditional: number;
    available: number;
  };
}

function mapAvailability(status?: string | null): {
  status: PublicDairyProduct["availabilityStatus"];
  label: string;
  variant: PublicDairyProduct["availabilityVariant"];
} {
  switch (status) {
    case "AVAILABLE":
      return { status: "AVAILABLE", label: "Available", variant: "emerald" };
    case "LIMITED":
      return { status: "LIMITED", label: "Limited Batch", variant: "gold" };
    case "SEASONAL":
      return { status: "SEASONAL", label: "Seasonal", variant: "gold" };
    case "UNAVAILABLE":
      return { status: "UNAVAILABLE", label: "Unavailable", variant: "unavailable" };
    default:
      return { status: "ON_ENQUIRY", label: "Enquire for Availability", variant: "emerald" };
  }
}

function normalizeModelKey(conceptType?: string | null): DairyModel3DKey {
  switch (conceptType) {
    case "MILK_POUCH":
      return "MILK_POUCH";
    case "GHEE_JAR":
      return "GHEE_JAR";
    case "PANEER_PACK":
      return "PANEER_PACK";
    case "CURD_CONTAINER":
      return "CURD_CONTAINER";
    case "BUTTER_PACK":
      return "BUTTER_PACK";
    case "LASSI_BOTTLE":
      return "LASSI_BOTTLE";
    default:
      return "GLASS_BOTTLE";
  }
}

function infer3DVariant(conceptType?: string | null): "milk-bottle" | "ghee-jar" | "curd-jar" {
  switch (conceptType) {
    case "GHEE_JAR":
    case "BUTTER_PACK":
      return "ghee-jar";
    case "CURD_CONTAINER":
    case "PANEER_PACK":
      return "curd-jar";
    default:
      return "milk-bottle";
  }
}

/**
 * Polished illustrative dairy product collection covering Milk Products & Traditional Dairy.
 * Zero fabricated prices, nutrition tables, regulatory marks, or bestseller rankings.
 */
const ILLUSTRATIVE_PRODUCTS: PublicDairyProduct[] = [
  {
    id: "prod-cow-milk",
    productCode: "RDF-MILK-01",
    slug: "cow-milk",
    nameEn: "Cow Milk",
    namePa: "ਗਾਂ ਦਾ ਦੁੱਧ",
    category: {
      id: "cat-cow-milk",
      slug: "cow-milk",
      nameEn: "Cow Milk",
      namePa: "ਗਾਂ ਦਾ ਦੁੱਧ",
      categoryGroup: "MILK_PRODUCTS",
    },
    productType: "Fresh Farm Milk",
    shortSummary:
      "Fresh farm cow milk showcased in natural crystal-clear glass bottle packaging—preserving authentic color and freshness straight from Ranjeetpur.",
    description:
      "Presented in proposed crystal-clear glass bottle packaging with brushed Champagne Gold sealing. Final pack sizes, daily availability, and pricing are confirmed directly by Ranja Dairy Farmer.",
    ingredients: null,
    allergenInfo: "Contains dairy (milk).",
    storageInstructions: "Keep refrigerated upon receipt and consume fresh.",
    shelfLifeInfo: null,
    verifiedDetails: {
      Origin: "Ranja Dairy Farmer, Ranjeetpur",
      "Packaging Proposal": "Crystal-Clear Glass Bottle / Milk Pouch",
      "Pricing & Availability": "Direct Farm Confirmation",
    },
    packagingConceptType: "GLASS_BOTTLE",
    modelKey: "GLASS_BOTTLE",
    liquidTintHex: "#FAF0D7",
    packagingSizes: [
      {
        id: "sz-cm-1",
        labelEn: "Glass Bottle (Size Confirmed on Enquiry)",
        labelPa: "ਕੱਚ ਦੀ ਬੋਤਲ",
        measurementUnit: "LITRE",
        variationType: "Crystal-Clear Glass Bottle",
        variationImageUrl: "/images/product-cow-milk.jpg",
        modelKeyOverride: "GLASS_BOTTLE",
        price: null,
        currency: "INR",
        formattedPrice: null,
        isDefault: true,
      },
      {
        id: "sz-cm-2",
        labelEn: "Daily Milk Pouch (On Request)",
        labelPa: "ਰੋਜ਼ਾਨਾ ਪੈਕ",
        measurementUnit: "LITRE",
        variationType: "Branded Dairy Milk Pouch",
        variationImageUrl: "/images/product-buffalo-milk.jpg",
        modelKeyOverride: "MILK_POUCH",
        price: null,
        currency: "INR",
        formattedPrice: null,
        isDefault: false,
      },
    ],
    availabilityStatus: "ON_ENQUIRY",
    availabilityLabel: "Enquire for Availability",
    availabilityVariant: "emerald",
    availabilityNote: "Availability confirmed directly by Ranja Dairy Farmer.",
    startingPrice: null,
    formattedStartingPrice: null,
    primaryImage: {
      id: "img-cm-1",
      url: "/images/product-cow-milk.jpg",
      altText: "Proposed natural crystal-clear glass bottle of Ranja Dairy Farmer Cow Milk",
      caption: "Proposed Natural Clear Glass Milk Bottle Concept",
      mediaRole: "PACKAGING",
      isProposedConcept: true,
      isPrimary: true,
    },
    media: [
      {
        id: "img-cm-1",
        url: "/images/product-cow-milk.jpg",
        altText: "Proposed natural crystal-clear glass bottle of Ranja Dairy Farmer Cow Milk",
        caption: "Proposed Natural Clear Glass Milk Bottle Concept",
        mediaRole: "PACKAGING",
        isProposedConcept: true,
        isPrimary: true,
      },
    ],
    show360Viewer: true,
    model3dVariant: "milk-bottle",
    isFeatured: true,
    createdAt: "2026-12-27T08:00:00.000Z",
    isIllustrative: true,
  },
  {
    id: "prod-buffalo-milk",
    productCode: "RDF-MILK-02",
    slug: "buffalo-milk",
    nameEn: "Buffalo Milk",
    namePa: "ਮੱਝ ਦਾ ਦੁੱਧ",
    category: {
      id: "cat-buffalo-milk",
      slug: "buffalo-milk",
      nameEn: "Buffalo Milk",
      namePa: "ਮੱਝ ਦਾ ਦੁੱਧ",
      categoryGroup: "MILK_PRODUCTS",
    },
    productType: "Fresh Farm Milk",
    shortSummary:
      "Rich, creamy farm buffalo milk presented in heritage crystal-clear glass bottle packaging with matte Jet Black and emerald accents.",
    description:
      "Showcased in proposed transparent glass packaging highlighting its natural white richness. Contact Ranja Dairy Farmer for verified availability and packaging confirmation.",
    ingredients: null,
    allergenInfo: "Contains dairy (milk).",
    storageInstructions: "Keep chilled and boil/store as per household dairy practice.",
    shelfLifeInfo: null,
    verifiedDetails: {
      Origin: "Ranja Dairy Farmer, Ranjeetpur",
      "Packaging Proposal": "Crystal-Clear Glass Bottle / Milk Pouch",
    },
    packagingConceptType: "GLASS_BOTTLE",
    modelKey: "GLASS_BOTTLE",
    liquidTintHex: "#FCFBF7",
    packagingSizes: [
      {
        id: "sz-bm-1",
        labelEn: "Glass Bottle (Size Confirmed on Enquiry)",
        labelPa: "ਕੱਚ ਦੀ ਬੋਤਲ",
        measurementUnit: "LITRE",
        variationType: "Crystal-Clear Glass Bottle",
        price: null,
        currency: "INR",
        formattedPrice: null,
        isDefault: true,
      },
    ],
    availabilityStatus: "ON_ENQUIRY",
    availabilityLabel: "Enquire for Availability",
    availabilityVariant: "emerald",
    availabilityNote: null,
    startingPrice: null,
    formattedStartingPrice: null,
    primaryImage: {
      id: "img-bm-1",
      url: "/images/product-buffalo-milk.jpg",
      altText: "Proposed natural crystal-clear glass bottle of Ranja Dairy Farmer Buffalo Milk",
      caption: "Proposed Natural Clear Glass Buffalo Milk Bottle",
      mediaRole: "PACKAGING",
      isProposedConcept: true,
      isPrimary: true,
    },
    media: [
      {
        id: "img-bm-1",
        url: "/images/product-buffalo-milk.jpg",
        altText: "Proposed natural crystal-clear glass bottle of Ranja Dairy Farmer Buffalo Milk",
        caption: "Proposed Natural Clear Glass Buffalo Milk Bottle",
        mediaRole: "PACKAGING",
        isProposedConcept: true,
        isPrimary: true,
      },
    ],
    show360Viewer: true,
    model3dVariant: "milk-bottle",
    isFeatured: true,
    createdAt: "2026-12-27T07:50:00.000Z",
    isIllustrative: true,
  },
  {
    id: "prod-desi-ghee",
    productCode: "RDF-TRAD-01",
    slug: "desi-ghee",
    nameEn: "Desi Ghee",
    namePa: "ਦੇਸੀ ਘਿਉ",
    category: {
      id: "cat-desi-ghee",
      slug: "desi-ghee",
      nameEn: "Desi Ghee",
      namePa: "ਦੇਸੀ ਘਿਉ",
      categoryGroup: "TRADITIONAL_DAIRY",
    },
    productType: "Traditional Clarified Butter",
    shortSummary:
      "Traditional golden Desi Ghee presented in a crystal-clear glass apothecary jar revealing its natural luminous amber tone.",
    description:
      "Proposed clear glass apothecary packaging sealed with a brushed Champagne Gold lid. Final jar sizes and pricing will publish once confirmed by Ranja Dairy Farmer.",
    ingredients: null,
    allergenInfo: "Contains dairy (milk fat).",
    storageInstructions: "Store tightly closed in a cool, dry place away from moisture.",
    shelfLifeInfo: null,
    verifiedDetails: {
      Origin: "Ranja Dairy Farmer, Ranjeetpur",
      "Packaging Proposal": "Crystal-Clear Glass Apothecary Jar",
    },
    packagingConceptType: "GHEE_JAR",
    modelKey: "GHEE_JAR",
    liquidTintHex: "#D9981E",
    packagingSizes: [
      {
        id: "sz-dg-1",
        labelEn: "Glass Jar (Size Confirmed on Enquiry)",
        labelPa: "ਕੱਚ ਦਾ ਜਾਰ",
        measurementUnit: "GRAM",
        variationType: "Clear Apothecary Glass Jar",
        price: null,
        currency: "INR",
        formattedPrice: null,
        isDefault: true,
      },
    ],
    availabilityStatus: "ON_ENQUIRY",
    availabilityLabel: "Enquire for Availability",
    availabilityVariant: "emerald",
    availabilityNote: null,
    startingPrice: null,
    formattedStartingPrice: null,
    primaryImage: {
      id: "img-dg-1",
      url: "/images/product-desi-ghee.jpg",
      altText: "Proposed natural crystal-clear glass jar of Ranja Dairy Farmer Desi Ghee",
      caption: "Proposed Natural Clear Glass Desi Ghee Jar",
      mediaRole: "PACKAGING",
      isProposedConcept: true,
      isPrimary: true,
    },
    media: [
      {
        id: "img-dg-1",
        url: "/images/product-desi-ghee.jpg",
        altText: "Proposed natural crystal-clear glass jar of Ranja Dairy Farmer Desi Ghee",
        caption: "Proposed Natural Clear Glass Desi Ghee Jar",
        mediaRole: "PACKAGING",
        isProposedConcept: true,
        isPrimary: true,
      },
    ],
    show360Viewer: true,
    model3dVariant: "ghee-jar",
    isFeatured: true,
    createdAt: "2026-12-27T07:40:00.000Z",
    isIllustrative: true,
  },
  {
    id: "prod-paneer",
    productCode: "RDF-TRAD-02",
    slug: "paneer",
    nameEn: "Fresh Paneer",
    namePa: "ਤਾਜ਼ਾ ਪਨੀਰ",
    category: {
      id: "cat-paneer",
      slug: "paneer",
      nameEn: "Paneer",
      namePa: "ਪਨੀਰ",
      categoryGroup: "TRADITIONAL_DAIRY",
    },
    productType: "Fresh Dairy Cheese",
    shortSummary:
      "Fresh farm paneer presented cleanly in transparent glass packaging sealed with an emerald heritage band and gold emblem.",
    description:
      "Prepared with traditional dairy attention. Confirm fresh batch availability and pack weight directly with Ranja Dairy Farmer.",
    ingredients: null,
    allergenInfo: "Contains dairy (milk).",
    storageInstructions: "Keep refrigerated and enjoy fresh.",
    shelfLifeInfo: null,
    verifiedDetails: {
      Origin: "Ranja Dairy Farmer, Ranjeetpur",
      "Packaging Proposal": "Sealed Clear Glass / Chilled Pack",
    },
    packagingConceptType: "PANEER_PACK",
    modelKey: "PANEER_PACK",
    packagingSizes: [
      {
        id: "sz-pn-1",
        labelEn: "Fresh Pack (Weight Confirmed on Enquiry)",
        labelPa: "ਤਾਜ਼ਾ ਪੈਕ",
        measurementUnit: "GRAM",
        variationType: "Chilled Clear Glass / Pack",
        price: null,
        currency: "INR",
        formattedPrice: null,
        isDefault: true,
      },
    ],
    availabilityStatus: "ON_ENQUIRY",
    availabilityLabel: "Enquire for Availability",
    availabilityVariant: "emerald",
    availabilityNote: null,
    startingPrice: null,
    formattedStartingPrice: null,
    primaryImage: {
      id: "img-pn-1",
      url: "/images/product-paneer.jpg",
      altText: "Proposed clear glass packaging of Ranja Dairy Farmer Fresh Paneer",
      caption: "Proposed Fresh Paneer Glass Packaging",
      mediaRole: "PACKAGING",
      isProposedConcept: true,
      isPrimary: true,
    },
    media: [
      {
        id: "img-pn-1",
        url: "/images/product-paneer.jpg",
        altText: "Proposed clear glass packaging of Ranja Dairy Farmer Fresh Paneer",
        caption: "Proposed Fresh Paneer Glass Packaging",
        mediaRole: "PACKAGING",
        isProposedConcept: true,
        isPrimary: true,
      },
    ],
    show360Viewer: true,
    model3dVariant: "curd-jar",
    isFeatured: true,
    createdAt: "2026-12-27T07:30:00.000Z",
    isIllustrative: true,
  },
  {
    id: "prod-curd",
    productCode: "RDF-TRAD-03",
    slug: "curd",
    nameEn: "Traditional Dahi / Curd",
    namePa: "ਤਾਜ਼ਾ ਦਹੀਂ",
    category: {
      id: "cat-curd",
      slug: "curd",
      nameEn: "Dahi / Curd",
      namePa: "ਦਹੀਂ",
      categoryGroup: "TRADITIONAL_DAIRY",
    },
    productType: "Cultured Dairy",
    shortSummary:
      "Thick, naturally set traditional dahi presented in wide-mouth crystal-clear glass containers with brushed Champagne Gold lids.",
    description:
      "Showcased in proposed clear artisan curd jar packaging. Confirm current availability directly through Ranja Dairy Farmer.",
    ingredients: null,
    allergenInfo: "Contains dairy (milk).",
    storageInstructions: "Keep chilled in a refrigerator.",
    shelfLifeInfo: null,
    verifiedDetails: {
      Origin: "Ranja Dairy Farmer, Ranjeetpur",
      "Packaging Proposal": "Wide-Mouth Clear Glass Curd Jar",
    },
    packagingConceptType: "CURD_CONTAINER",
    modelKey: "CURD_CONTAINER",
    packagingSizes: [
      {
        id: "sz-cd-1",
        labelEn: "Curd Container (Size Confirmed on Enquiry)",
        labelPa: "ਦਹੀਂ ਜਾਰ",
        measurementUnit: "GRAM",
        variationType: "Clear Glass Container",
        price: null,
        currency: "INR",
        formattedPrice: null,
        isDefault: true,
      },
    ],
    availabilityStatus: "ON_ENQUIRY",
    availabilityLabel: "Enquire for Availability",
    availabilityVariant: "emerald",
    availabilityNote: null,
    startingPrice: null,
    formattedStartingPrice: null,
    primaryImage: {
      id: "img-cd-1",
      url: "/images/product-curd.jpg",
      altText: "Proposed crystal-clear glass container of Ranja Dairy Farmer Traditional Curd",
      caption: "Proposed Artisan Curd Glass Jar Concept",
      mediaRole: "PACKAGING",
      isProposedConcept: true,
      isPrimary: true,
    },
    media: [
      {
        id: "img-cd-1",
        url: "/images/product-curd.jpg",
        altText: "Proposed crystal-clear glass container of Ranja Dairy Farmer Traditional Curd",
        caption: "Proposed Artisan Curd Glass Jar Concept",
        mediaRole: "PACKAGING",
        isProposedConcept: true,
        isPrimary: true,
      },
    ],
    show360Viewer: true,
    model3dVariant: "curd-jar",
    isFeatured: true,
    createdAt: "2026-12-27T07:20:00.000Z",
    isIllustrative: true,
  },
  {
    id: "prod-butter",
    productCode: "RDF-TRAD-04",
    slug: "butter",
    nameEn: "Farm Butter",
    namePa: "ਤਾਜ਼ਾ ਮੱਖਣ",
    category: {
      id: "cat-butter",
      slug: "butter",
      nameEn: "Butter",
      namePa: "ਮੱਖਣ",
      categoryGroup: "TRADITIONAL_DAIRY",
    },
    productType: "Traditional Churned Butter",
    shortSummary:
      "Traditional churned farm butter presented in clear glass crock packaging highlighting its natural pale-gold creaminess.",
    description:
      "Proposed butter packaging format; final availability and batch schedule are confirmed directly by Ranja Dairy Farmer.",
    ingredients: null,
    allergenInfo: "Contains dairy (milk fat).",
    storageInstructions: "Store chilled.",
    shelfLifeInfo: null,
    verifiedDetails: {
      Origin: "Ranja Dairy Farmer, Ranjeetpur",
      "Packaging Proposal": "Clear Glass Crock / Sealed Wrap",
    },
    packagingConceptType: "BUTTER_PACK",
    modelKey: "BUTTER_PACK",
    packagingSizes: [
      {
        id: "sz-bt-1",
        labelEn: "Farm Butter Pack (Confirmed on Enquiry)",
        labelPa: "ਮੱਖਣ ਪੈਕ",
        measurementUnit: "GRAM",
        variationType: "Clear Glass Crock",
        price: null,
        currency: "INR",
        formattedPrice: null,
        isDefault: true,
      },
    ],
    availabilityStatus: "ON_ENQUIRY",
    availabilityLabel: "Enquire for Availability",
    availabilityVariant: "emerald",
    availabilityNote: null,
    startingPrice: null,
    formattedStartingPrice: null,
    primaryImage: {
      id: "img-bt-1",
      url: "/images/product-butter.jpg",
      altText: "Proposed crystal-clear glass jar of Ranja Dairy Farmer Butter",
      caption: "Proposed Farm Butter Packaging Concept",
      mediaRole: "PACKAGING",
      isProposedConcept: true,
      isPrimary: true,
    },
    media: [
      {
        id: "img-bt-1",
        url: "/images/product-butter.jpg",
        altText: "Proposed crystal-clear glass jar of Ranja Dairy Farmer Butter",
        caption: "Proposed Farm Butter Packaging Concept",
        mediaRole: "PACKAGING",
        isProposedConcept: true,
        isPrimary: true,
      },
    ],
    show360Viewer: false,
    model3dVariant: "ghee-jar",
    isFeatured: false,
    createdAt: "2026-12-27T07:10:00.000Z",
    isIllustrative: true,
  },
  {
    id: "prod-lassi",
    productCode: "RDF-TRAD-05",
    slug: "lassi",
    nameEn: "Traditional Lassi",
    namePa: "ਤਾਜ਼ਾ ਲੱਸੀ",
    category: {
      id: "cat-lassi",
      slug: "lassi",
      nameEn: "Lassi",
      namePa: "ਲੱਸੀ",
      categoryGroup: "TRADITIONAL_DAIRY",
    },
    productType: "Traditional Cultured Beverage",
    shortSummary:
      "Refreshing cultured dairy lassi presented in tapered crystal-clear glass carafe bottles inspired by Punjab's timeless hospitality.",
    description:
      "Proposed lassi bottle presentation; availability and packaging sizes will be published once confirmed by Ranja Dairy Farmer.",
    ingredients: null,
    allergenInfo: "Contains dairy (milk).",
    storageInstructions: "Serve chilled.",
    shelfLifeInfo: null,
    verifiedDetails: {
      Origin: "Ranja Dairy Farmer, Ranjeetpur",
      "Packaging Proposal": "Crystal-Clear Glass Carafe",
    },
    packagingConceptType: "LASSI_BOTTLE",
    modelKey: "LASSI_BOTTLE",
    packagingSizes: [
      {
        id: "sz-ls-1",
        labelEn: "Glass Carafe (Size Confirmed on Enquiry)",
        labelPa: "ਕੱਚ ਦੀ ਬੋਤਲ",
        measurementUnit: "ML",
        variationType: "Clear Glass Carafe",
        price: null,
        currency: "INR",
        formattedPrice: null,
        isDefault: true,
      },
    ],
    availabilityStatus: "ON_ENQUIRY",
    availabilityLabel: "Enquire for Availability",
    availabilityVariant: "emerald",
    availabilityNote: null,
    startingPrice: null,
    formattedStartingPrice: null,
    primaryImage: {
      id: "img-ls-1",
      url: "/images/product-lassi.jpg",
      altText: "Proposed crystal-clear glass bottle of Ranja Dairy Farmer Traditional Lassi",
      caption: "Proposed Traditional Lassi Glass Carafe Concept",
      mediaRole: "PACKAGING",
      isProposedConcept: true,
      isPrimary: true,
    },
    media: [
      {
        id: "img-ls-1",
        url: "/images/product-lassi.jpg",
        altText: "Proposed crystal-clear glass bottle of Ranja Dairy Farmer Traditional Lassi",
        caption: "Proposed Traditional Lassi Glass Carafe Concept",
        mediaRole: "PACKAGING",
        isProposedConcept: true,
        isPrimary: true,
      },
    ],
    show360Viewer: false,
    model3dVariant: "milk-bottle",
    isFeatured: false,
    createdAt: "2026-12-27T07:00:00.000Z",
    isIllustrative: true,
  },
  {
    id: "prod-buttermilk",
    productCode: "RDF-TRAD-06",
    slug: "buttermilk",
    nameEn: "Buttermilk",
    namePa: "ਮੱਖਣੀ",
    category: {
      id: "cat-buttermilk",
      slug: "buttermilk",
      nameEn: "Buttermilk",
      namePa: "ਮੱਖਣੀ",
      categoryGroup: "TRADITIONAL_DAIRY",
    },
    productType: "Traditional Cultured Beverage",
    shortSummary:
      "Light, refreshing traditional farm buttermilk prepared for seasonal enquiry in clear glass bottle packaging.",
    description:
      "Supported in the Ranja Dairy Farmer catalogue; confirmed availability is managed directly by the farm owner.",
    ingredients: null,
    allergenInfo: "Contains dairy (milk).",
    storageInstructions: "Keep refrigerated.",
    shelfLifeInfo: null,
    verifiedDetails: { Origin: "Ranja Dairy Farmer, Ranjeetpur" },
    packagingConceptType: "LASSI_BOTTLE",
    modelKey: "LASSI_BOTTLE",
    packagingSizes: [
      {
        id: "sz-bm2-1",
        labelEn: "Glass Bottle (Confirmed on Enquiry)",
        labelPa: "ਕੱਚ ਦੀ ਬੋਤਲ",
        measurementUnit: "ML",
        variationType: "Clear Glass Bottle",
        price: null,
        currency: "INR",
        formattedPrice: null,
        isDefault: true,
      },
    ],
    availabilityStatus: "SEASONAL",
    availabilityLabel: "Seasonal / On Enquiry",
    availabilityVariant: "gold",
    availabilityNote: null,
    startingPrice: null,
    formattedStartingPrice: null,
    primaryImage: {
      id: "img-btm-1",
      url: "/images/product-lassi.jpg",
      altText: "Proposed clear glass bottle concept for Ranja Dairy Farmer Buttermilk",
      caption: "Proposed Glass Beverage Concept",
      mediaRole: "PACKAGING",
      isProposedConcept: true,
      isPrimary: true,
    },
    media: [
      {
        id: "img-btm-1",
        url: "/images/product-lassi.jpg",
        altText: "Proposed clear glass bottle concept for Ranja Dairy Farmer Buttermilk",
        caption: "Proposed Glass Beverage Concept",
        mediaRole: "PACKAGING",
        isProposedConcept: true,
        isPrimary: true,
      },
    ],
    show360Viewer: false,
    model3dVariant: "milk-bottle",
    isFeatured: false,
    createdAt: "2026-12-26T09:00:00.000Z",
    isIllustrative: true,
  },
  {
    id: "prod-khoya",
    productCode: "RDF-TRAD-07",
    slug: "khoya",
    nameEn: "Traditional Khoya",
    namePa: "ਖੋਆ",
    category: {
      id: "cat-khoya",
      slug: "khoya",
      nameEn: "Khoya",
      namePa: "ਖੋਆ",
      categoryGroup: "TRADITIONAL_DAIRY",
    },
    productType: "Traditional Milk Solid",
    shortSummary:
      "Traditional dairy khoya prepared for festive and household orders upon direct farm confirmation.",
    description:
      "Supported in the Ranja Dairy Farmer catalogue; confirm availability, pack weights, and order lead time directly with the farm.",
    ingredients: null,
    allergenInfo: "Contains dairy (milk).",
    storageInstructions: "Keep refrigerated.",
    shelfLifeInfo: null,
    verifiedDetails: { Origin: "Ranja Dairy Farmer, Ranjeetpur" },
    packagingConceptType: "PANEER_PACK",
    modelKey: "PANEER_PACK",
    packagingSizes: [
      {
        id: "sz-kh-1",
        labelEn: "Sealed Pack (Weight Confirmed on Enquiry)",
        labelPa: "ਸੀਲਡ ਪੈਕ",
        measurementUnit: "GRAM",
        variationType: "Sealed Food Pack",
        price: null,
        currency: "INR",
        formattedPrice: null,
        isDefault: true,
      },
    ],
    availabilityStatus: "ON_ENQUIRY",
    availabilityLabel: "On Request",
    availabilityVariant: "gold",
    availabilityNote: null,
    startingPrice: null,
    formattedStartingPrice: null,
    primaryImage: {
      id: "img-kh-1",
      url: "/images/product-paneer.jpg",
      altText: "Proposed sealed clear jar concept for Ranja Dairy Farmer Khoya",
      caption: "Proposed Traditional Dairy Packaging Concept",
      mediaRole: "PACKAGING",
      isProposedConcept: true,
      isPrimary: true,
    },
    media: [
      {
        id: "img-kh-1",
        url: "/images/product-paneer.jpg",
        altText: "Proposed sealed clear jar concept for Ranja Dairy Farmer Khoya",
        caption: "Proposed Traditional Dairy Packaging Concept",
        mediaRole: "PACKAGING",
        isProposedConcept: true,
        isPrimary: true,
      },
    ],
    show360Viewer: false,
    model3dVariant: "curd-jar",
    isFeatured: false,
    createdAt: "2026-12-26T08:00:00.000Z",
    isIllustrative: true,
  },
  {
    id: "prod-cream",
    productCode: "RDF-TRAD-08",
    slug: "cream",
    nameEn: "Fresh Dairy Cream",
    namePa: "ਤਾਜ਼ਾ ਮਲਾਈ / ਕਰੀਮ",
    category: {
      id: "cat-cream",
      slug: "cream",
      nameEn: "Cream",
      namePa: "ਮਲਾਈ / ਕਰੀਮ",
      categoryGroup: "TRADITIONAL_DAIRY",
    },
    productType: "Fresh Cream",
    shortSummary:
      "Rich fresh farm dairy cream presented in clear artisan glass jar packaging upon direct enquiry.",
    description:
      "Supported in the Ranja Dairy Farmer catalogue; confirm fresh batch availability directly with Ranja Dairy Farmer.",
    ingredients: null,
    allergenInfo: "Contains dairy (milk).",
    storageInstructions: "Keep refrigerated.",
    shelfLifeInfo: null,
    verifiedDetails: { Origin: "Ranja Dairy Farmer, Ranjeetpur" },
    packagingConceptType: "CURD_CONTAINER",
    modelKey: "CURD_CONTAINER",
    packagingSizes: [
      {
        id: "sz-cr-1",
        labelEn: "Glass Jar (Size Confirmed on Enquiry)",
        labelPa: "ਕੱਚ ਦਾ ਜਾਰ",
        measurementUnit: "GRAM",
        variationType: "Clear Glass Jar",
        price: null,
        currency: "INR",
        formattedPrice: null,
        isDefault: true,
      },
    ],
    availabilityStatus: "ON_ENQUIRY",
    availabilityLabel: "On Request",
    availabilityVariant: "gold",
    availabilityNote: null,
    startingPrice: null,
    formattedStartingPrice: null,
    primaryImage: {
      id: "img-cr-1",
      url: "/images/product-curd.jpg",
      altText: "Proposed crystal-clear glass jar concept for Ranja Dairy Farmer Fresh Cream",
      caption: "Proposed Clear Glass Cream Jar Concept",
      mediaRole: "PACKAGING",
      isProposedConcept: true,
      isPrimary: true,
    },
    media: [
      {
        id: "img-cr-1",
        url: "/images/product-curd.jpg",
        altText: "Proposed crystal-clear glass jar concept for Ranja Dairy Farmer Fresh Cream",
        caption: "Proposed Clear Glass Cream Jar Concept",
        mediaRole: "PACKAGING",
        isProposedConcept: true,
        isPrimary: true,
      },
    ],
    show360Viewer: false,
    model3dVariant: "curd-jar",
    isFeatured: false,
    createdAt: "2026-12-26T07:00:00.000Z",
    isIllustrative: true,
  },
];

function sanitizeRecordMap(raw: unknown): Record<string, string> {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    if (typeof v === "string" && v.trim()) out[k] = v.trim();
  }
  return out;
}

async function loadPublishedProducts(): Promise<{
  dataSource: "database" | "illustrative-fallback";
  records: PublicDairyProduct[];
}> {
  if (!process.env.DATABASE_URL) {
    return { dataSource: "illustrative-fallback", records: ILLUSTRATIVE_PRODUCTS };
  }

  try {
    const dbProducts = await prisma.dairyProduct.findMany({
      where: { isPublished: true, isArchived: false },
      orderBy: [{ isFeatured: "desc" }, { displayOrder: "asc" }, { createdAt: "desc" }],
      include: {
        category: true,
        availability: true,
        packagingSizes: { where: { isActive: true }, orderBy: { displayOrder: "asc" } },
        media: {
          orderBy: [{ isPrimary: "desc" }, { sortOrder: "asc" }],
          include: { mediaAsset: true },
        },
      },
    });

    if (dbProducts.length === 0) {
      return { dataSource: "illustrative-fallback", records: ILLUSTRATIVE_PRODUCTS };
    }

    const mapped: PublicDairyProduct[] = dbProducts.map((p) => {
      const avail = mapAvailability(p.availability?.status);
      const sizes: PublicPackagingVariation[] = p.packagingSizes.map((s) => {
        const numericPrice = s.price !== null && s.price !== undefined ? Number(s.price) : null;
        return {
          id: s.id,
          labelEn: s.labelEn,
          labelPa: s.labelPa,
          measurementUnit: s.measurementUnit,
          variationType: s.variationType,
          variationImageUrl: s.variationImageUrl,
          price: numericPrice,
          currency: s.currency,
          formattedPrice:
            numericPrice !== null ? `${s.currency} ${numericPrice.toFixed(2)}` : null,
          isDefault: s.isDefault,
        };
      });

      const suppliedPrices = sizes
        .map((s) => s.price)
        .filter((val): val is number => val !== null);
      const minPrice = suppliedPrices.length > 0 ? Math.min(...suppliedPrices) : null;
      const currency = sizes[0]?.currency || "INR";

      const media: PublicProductMedia[] =
        p.media.length > 0
          ? p.media.map((m) => ({
              id: m.mediaAsset.id,
              url: m.mediaAsset.url,
              altText: m.mediaAsset.altTextEn,
              caption: m.mediaAsset.captionEn,
              mediaRole: m.mediaRole,
              isProposedConcept: m.isProposedConcept,
              isPrimary: m.isPrimary,
            }))
          : [
              {
                id: `${p.id}-default`,
                url: "/images/product-cow-milk.jpg",
                altText: `${p.nameEn} — Ranja Dairy Farmer`,
                caption: null,
                mediaRole: "FRONT",
                isProposedConcept: false,
                isPrimary: true,
              },
            ];

      return {
        id: p.id,
        productCode: p.productCode,
        slug: p.slug,
        nameEn: p.nameEn,
        namePa: p.namePa,
        category: {
          id: p.category.id,
          slug: p.category.slug,
          nameEn: p.category.nameEn,
          namePa: p.category.namePa,
          categoryGroup: p.category.categoryGroup as "MILK_PRODUCTS" | "TRADITIONAL_DAIRY",
        },
        productType: p.productType,
        shortSummary:
          p.shortSummaryEn || p.descriptionEn || `${p.nameEn} from Ranja Dairy Farmer.`,
        description: p.descriptionEn,
        ingredients: p.ingredientsEn,
        allergenInfo: p.allergenInfoEn,
        storageInstructions: p.storageInstructionsEn,
        shelfLifeInfo: p.shelfLifeInfoEn,
        verifiedDetails: sanitizeRecordMap(p.verifiedDetails),
        packagingConceptType: p.packagingConceptType,
        modelKey: normalizeModelKey(p.packagingConceptType),
        packagingSizes: sizes,
        availabilityStatus: avail.status,
        availabilityLabel: avail.label,
        availabilityVariant: avail.variant,
        availabilityNote: p.availability?.noteEn ?? null,
        startingPrice: minPrice,
        formattedStartingPrice:
          minPrice !== null ? `From ${currency} ${minPrice.toFixed(2)}` : null,
        primaryImage: media[0]!,
        media,
        show360Viewer: p.show360Viewer,
        model3dVariant: infer3DVariant(p.packagingConceptType),
        isFeatured: p.isFeatured,
        createdAt: p.createdAt.toISOString(),
        isIllustrative: false,
      };
    });

    return { dataSource: "database", records: mapped };
  } catch {
    return { dataSource: "illustrative-fallback", records: ILLUSTRATIVE_PRODUCTS };
  }
}

export async function queryPublicProducts(
  params: ProductQueryParams = {}
): Promise<ProductQueryResult> {
  const { dataSource, records } = await loadPublishedProducts();

  const collection = params.collection ?? "all";
  const categorySlug = (params.categorySlug ?? "").trim().toLowerCase();
  const search = (params.search ?? "").trim().toLowerCase();
  const packagingSize = (params.packagingSize ?? "").trim().toLowerCase();
  const availability = (params.availability ?? "").trim().toUpperCase();
  const pricedOnly = Boolean(params.pricedOnly);
  const sort: ProductSortOption = params.sort ?? (collection === "newest" ? "newest" : "featured");
  const page = Math.max(1, params.page ?? 1);
  const pageSize = Math.min(24, Math.max(1, params.pageSize ?? 8));

  const categoryMap = new Map<
    string,
    {
      slug: string;
      nameEn: string;
      namePa: string | null;
      categoryGroup: "MILK_PRODUCTS" | "TRADITIONAL_DAIRY";
      count: number;
    }
  >();
  const sizeLabels = new Set<string>();

  for (const p of records) {
    const existing = categoryMap.get(p.category.slug);
    if (existing) existing.count += 1;
    else {
      categoryMap.set(p.category.slug, {
        slug: p.category.slug,
        nameEn: p.category.nameEn,
        namePa: p.category.namePa,
        categoryGroup: p.category.categoryGroup,
        count: 1,
      });
    }
    for (const s of p.packagingSizes) {
      sizeLabels.add(s.measurementUnit);
    }
  }

  const counts = {
    all: records.length,
    featured: records.filter((p) => p.isFeatured).length,
    milk: records.filter((p) => p.category.categoryGroup === "MILK_PRODUCTS").length,
    traditional: records.filter((p) => p.category.categoryGroup === "TRADITIONAL_DAIRY").length,
    available: records.filter(
      (p) => p.availabilityStatus === "AVAILABLE" || p.availabilityStatus === "ON_ENQUIRY"
    ).length,
  };

  let filtered = records.filter((p) => {
    if (collection === "featured" && !p.isFeatured) return false;
    if (collection === "milk" && p.category.categoryGroup !== "MILK_PRODUCTS") return false;
    if (collection === "traditional" && p.category.categoryGroup !== "TRADITIONAL_DAIRY") return false;
    if (
      collection === "available" &&
      p.availabilityStatus !== "AVAILABLE" &&
      p.availabilityStatus !== "ON_ENQUIRY"
    ) {
      return false;
    }
    if (categorySlug && p.category.slug.toLowerCase() !== categorySlug) return false;
    if (availability && p.availabilityStatus !== availability) return false;
    if (pricedOnly && p.startingPrice === null) return false;
    if (
      packagingSize &&
      !p.packagingSizes.some(
        (s) =>
          s.measurementUnit.toLowerCase() === packagingSize ||
          s.labelEn.toLowerCase().includes(packagingSize)
      )
    ) {
      return false;
    }
    if (search) {
      const hay = [
        p.nameEn,
        p.namePa ?? "",
        p.productCode ?? "",
        p.category.nameEn,
        p.shortSummary,
        p.description ?? "",
        ...p.packagingSizes.map((s) => `${s.labelEn} ${s.measurementUnit}`),
      ]
        .join(" ")
        .toLowerCase();
      if (!hay.includes(search)) return false;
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
      case "price-asc":
        return (a.startingPrice ?? Number.MAX_SAFE_INTEGER) - (b.startingPrice ?? Number.MAX_SAFE_INTEGER);
      case "price-desc":
        return (b.startingPrice ?? -1) - (a.startingPrice ?? -1);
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
    categories: Array.from(categoryMap.values()),
    packagingSizeOptions: Array.from(sizeLabels),
    totalCount,
    page: safePage,
    pageSize,
    totalPages,
    counts,
  };
}

export async function getPublicProductBySlug(slug: string): Promise<{
  product: PublicDairyProduct | null;
  related: PublicDairyProduct[];
  allProducts: PublicDairyProduct[];
}> {
  const { records } = await loadPublishedProducts();
  const product = records.find((p) => p.slug.toLowerCase() === slug.toLowerCase()) ?? null;
  if (!product) return { product: null, related: [], allProducts: records };

  const related = records
    .filter((p) => p.id !== product.id)
    .sort((a, b) => {
      const sameGroupA = a.category.categoryGroup === product.category.categoryGroup ? 1 : 0;
      const sameGroupB = b.category.categoryGroup === product.category.categoryGroup ? 1 : 0;
      return sameGroupB - sameGroupA;
    })
    .slice(0, 4);

  return { product, related, allProducts: records };
}
