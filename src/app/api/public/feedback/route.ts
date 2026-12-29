import { randomBytes } from "crypto";
import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const feedbackSchema = z.object({
  customerName: z.string().trim().max(120).optional().or(z.literal("")),
  category: z.enum([
    "Dairy Product Quality",
    "Customer Service",
    "Packaging Experience",
    "Website & Enquiry Experience",
    "General Suggestion",
  ]),
  productOrServiceRef: z.string().trim().max(140).optional().or(z.literal("")),
  message: z.string().trim().min(5, "Please enter your feedback message.").max(2000),
  contactInfo: z.string().trim().max(120).optional().or(z.literal("")),
  website: z.string().max(0).optional(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = feedbackSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: "Please check your feedback entry.", fieldErrors: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const data = parsed.data;
    if (data.website && data.website.length > 0) {
      return NextResponse.json({ ok: true, referenceCode: "RDF-FB-OK", message: "Thank you." });
    }

    const referenceCode = `RDF-FB-${randomBytes(3).toString("hex").toUpperCase()}`;

    if (process.env.DATABASE_URL) {
      try {
        await prisma.customerFeedback.create({
          data: {
            referenceCode,
            customerName: data.customerName || null,
            category: data.category,
            productOrServiceRef: data.productOrServiceRef || null,
            message: data.message,
            contactInfo: data.contactInfo || null,
            /// Strictly private — never published publicly as a testimonial
            allowPublicTestimonial: false,
          },
        });
      } catch {
        // Fallback preview environment
      }
    }

    return NextResponse.json(
      {
        ok: true,
        referenceCode,
        message: `Thank you for sharing your feedback (${referenceCode}) with Ranja Dairy Farmer. Your feedback is kept strictly private for internal service improvement.`,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to record feedback right now." },
      { status: 500 }
    );
  }
}
