import { z } from "zod";

export const productCategorySchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2)
    .max(100)
    .regex(/^[a-z0-9-]+$/),
  categoryGroup: z.enum(["MILK_PRODUCTS", "TRADITIONAL_DAIRY"]).default("TRADITIONAL_DAIRY"),
  nameEn: z.string().trim().min(2).max(120),
  namePa: z.string().trim().max(120).optional().nullable(),
  descriptionEn: z.string().trim().max(2000).optional().nullable(),
  descriptionPa: z.string().trim().max(2000).optional().nullable(),
  displayOrder: z.number().int().min(0).default(0),
  isPublished: z.boolean().default(false),
});

export const packagingSizeSchema = z.object({
  skuCode: z.string().trim().max(60).optional().nullable(),
  labelEn: z.string().trim().min(1).max(80),
  labelPa: z.string().trim().max(80).optional().nullable(),
  sizeValue: z.number().positive().max(100000).optional().nullable(),
  measurementUnit: z.enum(["ML", "LITRE", "GRAM", "KG", "PACK", "PIECE"]).default("LITRE"),
  variationType: z.string().trim().max(80).optional().nullable(),
  /// Optional price — strictly supplied by farm owner or left null
  price: z.number().nonnegative().max(1000000).optional().nullable(),
  currency: z.string().trim().length(3).default("INR"),
  isDefault: z.boolean().default(false),
  isActive: z.boolean().default(true),
  displayOrder: z.number().int().min(0).default(0),
});

export const dairyProductSchema = z.object({
  productCode: z.string().trim().max(60).optional().nullable(),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(120)
    .regex(/^[a-z0-9-]+$/),
  categoryId: z.string().cuid(),
  productType: z.string().trim().max(80).optional().nullable(),
  nameEn: z.string().trim().min(2).max(140),
  namePa: z.string().trim().max(140).optional().nullable(),
  shortSummaryEn: z.string().trim().max(400).optional().nullable(),
  shortSummaryPa: z.string().trim().max(400).optional().nullable(),
  descriptionEn: z.string().trim().max(4000).optional().nullable(),
  descriptionPa: z.string().trim().max(4000).optional().nullable(),
  ingredientsEn: z.string().trim().max(2000).optional().nullable(),
  ingredientsPa: z.string().trim().max(2000).optional().nullable(),
  allergenInfoEn: z.string().trim().max(1000).optional().nullable(),
  allergenInfoPa: z.string().trim().max(1000).optional().nullable(),
  storageInstructionsEn: z.string().trim().max(1000).optional().nullable(),
  storageInstructionsPa: z.string().trim().max(1000).optional().nullable(),
  verifiedDetails: z.record(z.string(), z.string()).optional().nullable(),
  packagingConceptType: z
    .enum([
      "GLASS_BOTTLE",
      "MILK_POUCH",
      "GHEE_JAR",
      "PANEER_PACK",
      "CURD_CONTAINER",
      "BUTTER_PACK",
      "LASSI_BOTTLE",
      "CUSTOM",
    ])
    .default("GLASS_BOTTLE"),
  model3dAssetUrl: z.string().url().optional().nullable(),
  show360Viewer: z.boolean().default(false),
  isFeatured: z.boolean().default(false),
  isPublished: z.boolean().default(false),
  isArchived: z.boolean().default(false),
  displayOrder: z.number().int().min(0).default(0),
  availabilityStatus: z
    .enum(["AVAILABLE", "LIMITED", "SEASONAL", "ON_ENQUIRY", "UNAVAILABLE"])
    .default("ON_ENQUIRY"),
  availabilityNoteEn: z.string().trim().max(240).optional().nullable(),
  availabilityNotePa: z.string().trim().max(240).optional().nullable(),
  packagingSizes: z.array(packagingSizeSchema).optional(),
  mediaAssetIds: z.array(z.string().cuid()).optional(),
});

export const dairyProductUpdateSchema = dairyProductSchema.partial();

export type ProductCategoryInput = z.infer<typeof productCategorySchema>;
export type DairyProductInput = z.infer<typeof dairyProductSchema>;
