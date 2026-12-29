import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { z } from "zod";
import { recordAdminAudit, requireAdminPermission } from "@/lib/auth/adminGuard";
import { prisma } from "@/lib/prisma";

const createTourZoneSchema = z.object({
  slug: z.string().trim().min(2).max(100).regex(/^[a-z0-9-]+$/),
  zoneType: z.enum([
    "ENTRANCE",
    "COW_AREA",
    "BUFFALO_AREA",
    "FEEDING_AREA",
    "DAIRY_DISPLAY",
    "FARM_SURROUNDINGS",
    "OTHER_PUBLIC",
  ]),
  nameEn: z.string().trim().min(2).max(140),
  namePa: z.string().trim().max(140).optional().nullable(),
  descriptionEn: z.string().trim().min(10).max(2000),
  panoramaUrl: z.string().url().optional().nullable(),
  previewImageUrl: z.string().url().optional().nullable(),
  isIllustrative3D: z.boolean().default(true),
  isPublicApproved: z.boolean().default(false),
  isPublished: z.boolean().default(false),
  displayOrder: z.number().int().min(0).default(0),
});

export async function GET() {
  const guard = await requireAdminPermission("CONTENT_MANAGE");
  if (!guard.ok) return guard.response;

  try {
    const locations = await prisma.virtualTourLocation.findMany({
      orderBy: { displayOrder: "asc" },
      include: { hotspots: { orderBy: { sortOrder: "asc" } } },
    });
    return NextResponse.json({ ok: true, locations });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Database connection required for virtual tour management." },
      { status: 503 }
    );
  }
}

export async function POST(request: Request) {
  const guard = await requireAdminPermission("CONTENT_MANAGE");
  if (!guard.ok) return guard.response;

  try {
    const body = await request.json();
    const parsed = createTourZoneSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: "Validation failed.", fieldErrors: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const created = await prisma.virtualTourLocation.create({ data: parsed.data });

    await recordAdminAudit({
      actorId: guard.session.sub,
      action: "CREATE_VIRTUAL_TOUR_LOCATION",
      entityType: "VirtualTourLocation",
      entityId: created.id,
      summary: `Created virtual tour zone "${created.nameEn}" (${created.zoneType})`,
    });

    revalidatePath("/virtual-tour");
    return NextResponse.json({ ok: true, location: created }, { status: 201 });
  } catch {
    return NextResponse.json({ ok: false, error: "Unable to create virtual tour location." }, { status: 500 });
  }
}
