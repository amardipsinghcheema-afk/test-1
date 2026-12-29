import { createHash, randomBytes } from "crypto";
import { NextResponse } from "next/server";
import { dispatchOptionalEmailNotification } from "@/lib/communications/emailService";
import { prisma } from "@/lib/prisma";
import { createEnquirySchema } from "@/lib/validation/enquiry";

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const DEDUPE_WINDOW_MS = 60 * 1000;
const rateBucket = new Map<string, number[]>();
const recentSubmissions = new Map<string, { referenceCode: string; expiresAt: number }>();

function makeSubmissionFingerprint(ip: string, phone: string, message: string): string {
  return createHash("sha256")
    .update(`${ip}|${phone.replace(/\s+/g, "")}|${message.trim().toLowerCase()}`)
    .digest("hex");
}

function isRateLimited(ipKey: string): boolean {
  const now = Date.now();
  const timestamps = (rateBucket.get(ipKey) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    rateBucket.set(ipKey, timestamps);
    return true;
  }
  timestamps.push(now);
  rateBucket.set(ipKey, timestamps);
  return false;
}

function generateReferenceCode(): string {
  const randomSuffix = randomBytes(3).toString("hex").toUpperCase();
  return `RDF-${new Date().getFullYear()}-${randomSuffix}`;
}

export async function POST(request: Request) {
  try {
    const forwarded = request.headers.get("x-forwarded-for");
    const ip = forwarded?.split(",")[0]?.trim() || "local-visitor";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Too many enquiry submissions from this connection. Please wait a few minutes and try again.",
        },
        { status: 429 }
      );
    }

    const body = await request.json();
    const parsed = createEnquirySchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please check the highlighted fields and try again.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;

    // Silent honeypot protection against automated bots
    if (data.website && data.website.length > 0) {
      return NextResponse.json({
        ok: true,
        referenceCode: generateReferenceCode(),
        message: "Thank you. Your enquiry has been received.",
      });
    }

    // 60-second duplicate submission prevention
    const now = Date.now();
    const fingerprint = makeSubmissionFingerprint(ip, data.phone, data.message);
    const existing = recentSubmissions.get(fingerprint);
    if (existing && existing.expiresAt > now) {
      return NextResponse.json(
        {
          ok: true,
          duplicatePrevented: true,
          referenceCode: existing.referenceCode,
          message: `Your enquiry (${existing.referenceCode}) was already received moments ago. No duplicate record was created.`,
        },
        { status: 200 }
      );
    }

    const referenceCode = generateReferenceCode();
    recentSubmissions.set(fingerprint, {
      referenceCode,
      expiresAt: now + DEDUPE_WINDOW_MS,
    });

    let persistedToDatabase = false;
    if (process.env.DATABASE_URL) {
      try {
        await prisma.customerEnquiry.create({
          data: {
            referenceCode,
            enquiryType: data.enquiryType,
            customerName: data.customerName,
            phone: data.phone,
            email: data.email || null,
            preferredLanguage: data.preferredLanguage,
            selectedPackaging: data.selectedPackaging || null,
            requestedQuantity: data.requestedQuantity || null,
            selectedProducts: data.selectedProducts ?? undefined,
            verifiedBreed: data.verifiedBreed || null,
            consentAccepted: data.consentAccepted,
            message: data.message,
            productId: data.productId || null,
            cowId: data.cowId || null,
            buffaloId: data.buffaloId || null,
            sourceChannel: "WEB_FORM",
          },
        });
        persistedToDatabase = true;
      } catch {
        persistedToDatabase = false;
      }
    }

    await dispatchOptionalEmailNotification({
      recipientEmail: data.email || null,
      templateSlug: data.enquiryType === "GENERAL" ? "general-enquiry-ack" : "dairy-product-info",
      referenceCode,
      consentGiven: data.consentAccepted,
      variables: {
        customerName: data.customerName,
        referenceCode,
        productName:
          data.selectedProducts?.join(", ") ||
          data.selectedPackaging ||
          "Ranja Dairy Products",
      },
    });

    return NextResponse.json(
      {
        ok: true,
        referenceCode,
        persistedToDatabase,
        message: persistedToDatabase
          ? `Thank you, ${data.customerName}. Your enquiry (${referenceCode}) has been recorded for Ranja Dairy Farmer.`
          : `Thank you, ${data.customerName}. Your enquiry (${referenceCode}) passed validation cleanly. Note: Connect PostgreSQL (DATABASE_URL) to enable permanent database storage.`,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Unable to process your enquiry right now. Please verify your details or contact Ranja Dairy Farmer directly at 2366328231.",
      },
      { status: 500 }
    );
  }
}
