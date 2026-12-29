import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { z } from "zod";
import { recordAdminAudit, requireAdminPermission } from "@/lib/auth/adminGuard";
import { prisma } from "@/lib/prisma";

const createGallerySchema = z.object({
  url: z.string().url(),
  storageKey: z.string().trim().min(3).max(240),
  assetType: z.enum(["IMAGE", "VIDEO", "PANORAMA_360"]).default("IMAGE"),
  galleryCategory: z.enum([
    "OUR_COWS",
    "OUR_BUFFALOES",
    "FARM_LANDSCAPES",
    "DAIRY_PRODUCTS",
    "FARM_FACILITIES",
    "FARM_ACTIVITIES",
    "PRODUCT_PACKAGING",
    "FARM_VIDEOS",
  ]),
  altTextEn: z.string().trim().min(3).max(240),
  altTextPa: z.string().trim().max(240).optional().nullable(),
  captionEn: z.string().trim().max(400).optional().nullable(),
  thumbnailUrl: z.string().url().optional().nullable(),
  videoEmbedUrl: z.string().url().optional().nullable(),
  captionsUrl: z.string().url().optional().nullable(),
  ownershipSource: z.string().trim().min(3).max(200),
  isFeatured: z.boolean().default(false),
  isIllustrative: z.boolean().default(false),
  isPublished: z.boolean().default(false),
});

export async function GET() {
  const guard = await requireAdminPermission("MEDIA_MANAGE");
  if (!guard.ok) return guard.response;

  try {
    const items = await prisma.mediaAsset.findMany({
      orderBy: [{ isFeatured: "desc" }, { createdAt: "desc" }],
    });
    return NextResponse.json({ ok: true, items });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Database connection required for gallery management." },
      { status: 503 }
    );
  }
}

export async function POST(request: Request) {
  const guard = await requireAdminPermission("MEDIA_MANAGE");
  if (!guard.ok) return guard.response;

  try {
    const body = await request.json();
    const parsed = createGallerySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: "Validation failed.", fieldErrors: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const created = await prisma.mediaAsset.create({
      data: {
        ...parsed.data,
        folder: parsed.data.assetType === "PANORAMA_360" ? "VIRTUAL_TOUR" : "GALLERY",
      },
    });

    await recordAdminAudit({
      actorId: guard.session.sub,
      action: "CREATE_GALLERY_MEDIA",
      entityType: "MediaAsset",
      entityId: created.id,
      summary: `Added ${created.assetType} to ${created.galleryCategory}`,
    });

    revalidatePath("/gallery");
    revalidatePath("/");

    return NextResponse.json({ ok: true, item: created }, { status: 201 });
  } catch {
    return NextResponse.json({ ok: false, error: "Unable to create gallery item." }, { status: 500 });
  }
}
