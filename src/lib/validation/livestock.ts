import { z } from "zod";

export const animalBreedSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2)
    .max(100)
    .regex(/^[a-z0-9-]+$/, "Slug must contain lowercase letters, numbers, and hyphens only."),
  species: z.enum(["COW", "BUFFALO"]),
  breedGroup: z.enum(["INDIAN_COW", "INTERNATIONAL_CROSSBRED_COW", "BUFFALO"]),
  nameEn: z.string().trim().min(2).max(120),
  namePa: z.string().trim().max(120).optional().nullable(),
  originRegion: z.string().trim().max(180).optional().nullable(),
  descriptionEn: z.string().trim().max(2500).optional().nullable(),
  descriptionPa: z.string().trim().max(2500).optional().nullable(),
  generalCharacteristicsEn: z.string().trim().max(2500).optional().nullable(),
  generalCharacteristicsPa: z.string().trim().max(2500).optional().nullable(),
  dairyFarmingNotesEn: z.string().trim().max(2500).optional().nullable(),
  dairyFarmingNotesPa: z.string().trim().max(2500).optional().nullable(),
  imageUrl: z.string().trim().max(500).optional().nullable(),
  isPresentAtFarm: z.boolean().default(false),
  isVerified: z.boolean().default(false),
  displayOrder: z.number().int().min(0).default(0),
});

export const livestockProfileSchema = z.object({
  species: z.enum(["COW", "BUFFALO"]),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(120)
    .regex(/^[a-z0-9-]+$/, "Slug must contain lowercase letters, numbers, and hyphens only."),
  nameEn: z.string().trim().min(2).max(120),
  namePa: z.string().trim().max(120).optional().nullable(),
  tagCode: z.string().trim().max(60).optional().nullable(),
  breedId: z.string().cuid().optional().nullable(),
  ageLabelEn: z.string().trim().max(80).optional().nullable(),
  ageLabelPa: z.string().trim().max(80).optional().nullable(),
  verifiedSummaryEn: z.string().trim().max(3000).optional().nullable(),
  verifiedSummaryPa: z.string().trim().max(3000).optional().nullable(),
  generalCharacteristicsEn: z.string().trim().max(2500).optional().nullable(),
  generalCharacteristicsPa: z.string().trim().max(2500).optional().nullable(),
  publicFarmNotesEn: z.string().trim().max(2500).optional().nullable(),
  publicFarmNotesPa: z.string().trim().max(2500).optional().nullable(),
  verifiedAttributes: z.record(z.string(), z.string()).optional().nullable(),
  isFeatured: z.boolean().default(false),
  isPublished: z.boolean().default(false),
  isArchived: z.boolean().default(false),
  displayOrder: z.number().int().min(0).default(0),
  mediaAssetIds: z.array(z.string().cuid()).optional(),
});

export const livestockUpdateSchema = livestockProfileSchema.omit({ species: true }).partial();

export type AnimalBreedInput = z.infer<typeof animalBreedSchema>;
export type LivestockProfileInput = z.infer<typeof livestockProfileSchema>;
