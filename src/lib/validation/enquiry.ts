import { z } from "zod";

export const createEnquirySchema = z.object({
  enquiryType: z
    .enum([
      "PRODUCT",
      "COW_MILK",
      "BUFFALO_MILK",
      "PANEER",
      "GHEE",
      "CURD",
      "COW",
      "BUFFALO",
      "LIVESTOCK",
      "BULK_SUPPLY",
      "RETAILER_DISTRIBUTOR",
      "GENERAL",
      "FARM_VISIT",
    ])
    .default("GENERAL"),
  customerName: z.string().trim().min(2, "Please enter your full name.").max(120),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9+\-\s()]{7,20}$/, "Please enter a valid mobile or phone number."),
  email: z.string().trim().email("Please enter a valid email address.").optional().or(z.literal("")),
  preferredLanguage: z.enum(["en", "pa"]).default("en"),
  selectedPackaging: z.string().trim().max(120).optional(),
  requestedQuantity: z.string().trim().max(80).optional(),
  selectedProducts: z.array(z.string().trim().min(1).max(80)).max(12).optional(),
  verifiedBreed: z.string().trim().max(120).optional(),
  message: z.string().trim().min(5, "Please share a brief enquiry message.").max(2000),
  productId: z.string().cuid().optional(),
  cowId: z.string().cuid().optional(),
  buffaloId: z.string().cuid().optional(),
  consentAccepted: z.boolean().default(true),
  /// Honeypot field — must stay empty for legitimate human submissions
  website: z.string().max(0).optional(),
});

export type CreateEnquiryInput = z.infer<typeof createEnquirySchema>;
