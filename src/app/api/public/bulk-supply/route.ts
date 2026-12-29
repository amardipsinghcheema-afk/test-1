import { createHash, randomBytes } from "crypto";
import { NextResponse } from "next/server";
import { z } from "zod";
import { dispatchOptionalEmailNotification } from "@/lib/communications/emailService";
import { prisma } from "@/lib/prisma";

const bulkSupplySchema = z.object({
  businessName: z.string().trim().min(2, "Please enter your business name.").max(140),
  businessType: z.enum([
    "RETAIL_SHOP",
    "GROCERY",
    "RESTAURANT",
    "HOTEL",
    "DISTRIBUTOR",
    "COMMERCIAL_OTHER",
  ]),
  contactPerson: z.string().trim().min(2, "Please enter contact person name.").max(120),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9+\-\s()]{7,20}$/, "Please enter a valid contact number."),
  email: z.string().trim().email("Enter a valid email.").optional().or(z.literal("")),
  requestedProducts: z
    .array(z.string().trim().min(1).max(80))
    .min(1, "Please select at least one dairy product."),
  estimatedQuantity: z.string().trim().min(2, "Please share estimated quantity.").max(140),
  supplyFrequency: z.string().trim().min(2, "Please select preferred supply frequency.").max(80),
  deliveryArea: z.string().trim().min(2, "Please specify delivery area.").max(160),
  requirements: z.string().trim().max(2000).optional().or(z.literal("")),
  preferredLanguage: z.enum(["en", "pa"]).default("en"),
  consentAccepted: z.boolean().refine((v) => v === true, "Consent is required to respond to your enquiry."),
  website: z.string().max(0).optional(),
});

const RATE_WINDOW_MS = 10 * 60 * 1000;
const DEDUPE_MS = 60 * 1000;
const bucket = new Map<string, number[]>();
const recentBulk = new Map<string, { ref: string; exp: number }>();

export async function POST(request: Request) {
  try {
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
    const now = Date.now();
    const hits = (bucket.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
    if (hits.length >= 5) {
      return NextResponse.json(
        { ok: false, error: "Too many commercial requests submitted recently. Please wait a few minutes." },
        { status: 429 }
      );
    }
    hits.push(now);
    bucket.set(ip, hits);

    const body = await request.json();
    const parsed = bulkSupplySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: "Please check the highlighted fields.", fieldErrors: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const data = parsed.data;
    if (data.website && data.website.length > 0) {
      return NextResponse.json({ ok: true, referenceCode: "RDF-BULK-OK", message: "Received." });
    }

    const fp = createHash("sha256")
      .update(`${ip}|${data.businessName}|${data.phone}|${data.estimatedQuantity}`)
      .digest("hex");
    const dup = recentBulk.get(fp);
    if (dup && dup.exp > now) {
      return NextResponse.json({
        ok: true,
        duplicatePrevented: true,
        referenceCode: dup.ref,
        message: `Your bulk supply enquiry (${dup.ref}) was already received moments ago. No duplicate entry was created.`,
      });
    }

    const referenceCode = `RDF-BULK-${randomBytes(3).toString("hex").toUpperCase()}`;
    recentBulk.set(fp, { ref: referenceCode, exp: now + DEDUPE_MS });

    let persisted = false;
    if (process.env.DATABASE_URL) {
      try {
        await prisma.bulkSupplyEnquiry.create({
          data: {
            referenceCode,
            businessName: data.businessName,
            businessType: data.businessType,
            contactPerson: data.contactPerson,
            phone: data.phone,
            email: data.email || null,
            requestedProducts: data.requestedProducts,
            estimatedQuantity: data.estimatedQuantity,
            supplyFrequency: data.supplyFrequency,
            deliveryArea: data.deliveryArea,
            requirements: data.requirements || null,
            preferredLanguage: data.preferredLanguage,
            consentAccepted: data.consentAccepted,
          },
        });
        persisted = true;
      } catch {
        persisted = false;
      }
    }

    await dispatchOptionalEmailNotification({
      recipientEmail: data.email || null,
      templateSlug: "bulk-supply-ack",
      referenceCode,
      consentGiven: data.consentAccepted,
      variables: {
        contactPerson: data.contactPerson,
        businessName: data.businessName,
        referenceCode,
      },
    });

    return NextResponse.json(
      {
        ok: true,
        referenceCode,
        persisted,
        message: `Thank you, ${data.contactPerson} (${data.businessName}). Your commercial bulk supply enquiry (${referenceCode}) has been received. All pricing, availability, and supply terms will be confirmed directly by authorized Ranja Dairy Farmer representatives.`,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to submit bulk supply enquiry right now." },
      { status: 500 }
    );
  }
}
