import { createHash, randomBytes } from "crypto";
import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const farmVisitSchema = z.object({
  visitorName: z.string().trim().min(2, "Please enter your name.").max(120),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9+\-\s()]{7,20}$/, "Please enter a valid contact number."),
  preferredDate: z.string().trim().min(4, "Please choose a preferred date.").max(40),
  visitorCount: z.coerce.number().int().min(1).max(25).default(1),
  purpose: z.string().trim().min(3, "Please select or describe your purpose of visit.").max(200),
  message: z.string().trim().max(1500).optional().or(z.literal("")),
  preferredLanguage: z.enum(["en", "pa"]).default("en"),
  website: z.string().max(0).optional(),
});

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 5;
const DEDUPE_MS = 60 * 1000;
const bucket = new Map<string, number[]>();
const recentVisits = new Map<string, { ref: string; exp: number }>();

export async function POST(request: Request) {
  try {
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
    const now = Date.now();
    const hits = (bucket.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
    if (hits.length >= RATE_MAX) {
      return NextResponse.json(
        { ok: false, error: "Too many visit requests submitted recently. Please wait a few minutes." },
        { status: 429 }
      );
    }
    hits.push(now);
    bucket.set(ip, hits);

    const body = await request.json();
    const parsed = farmVisitSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: "Please check the highlighted fields.", fieldErrors: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const data = parsed.data;
    if (data.website && data.website.length > 0) {
      return NextResponse.json({ ok: true, referenceCode: "RDF-VISIT-OK", message: "Enquiry received." });
    }

    const fp = createHash("sha256")
      .update(`${ip}|${data.phone}|${data.preferredDate}|${data.purpose}`)
      .digest("hex");
    const dup = recentVisits.get(fp);
    if (dup && dup.exp > now) {
      return NextResponse.json({
        ok: true,
        duplicatePrevented: true,
        referenceCode: dup.ref,
        message: `Your farm visit enquiry (${dup.ref}) was already received. Please await direct confirmation from Ranja Dairy Farmer.`,
      });
    }

    const referenceCode = `RDF-VISIT-${randomBytes(3).toString("hex").toUpperCase()}`;
    recentVisits.set(fp, { ref: referenceCode, exp: now + DEDUPE_MS });

    let persisted = false;
    if (process.env.DATABASE_URL) {
      try {
        await prisma.farmVisitEnquiry.create({
          data: {
            referenceCode,
            visitorName: data.visitorName,
            phone: data.phone,
            preferredDate: data.preferredDate,
            visitorCount: data.visitorCount,
            purpose: data.purpose,
            message: data.message || null,
            preferredLanguage: data.preferredLanguage,
          },
        });
        persisted = true;
      } catch {
        persisted = false;
      }
    }

    return NextResponse.json(
      {
        ok: true,
        referenceCode,
        persisted,
        message: `Thank you, ${data.visitorName}. Your farm visit enquiry (${referenceCode}) has been submitted. Please note: this is an enquiry only—all visits require direct confirmation from Ranja Dairy Farmer.`,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to submit farm visit enquiry right now." },
      { status: 500 }
    );
  }
}
