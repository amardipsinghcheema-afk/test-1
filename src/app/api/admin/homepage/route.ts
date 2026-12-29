import { NextResponse } from "next/server";
import { z } from "zod";
import { recordAdminAudit, requireAdminPermission } from "@/lib/auth/adminGuard";
import { prisma } from "@/lib/prisma";

const DEFAULT_HOMEPAGE_SECTIONS = [
  { sectionKey: "HERO_BANNER", titleEn: "Cinematic 3D Sunrise Hero", titlePa: "ਸਵੇਰ ਦਾ 3D ਫਾਰਮ ਹੀਰੋ", isVisible: true, sortOrder: 1, publishStatus: "PUBLISHED" },
  { sectionKey: "DAIRY_PRODUCTS", titleEn: "Highlighted Dairy Products Showcase", titlePa: "ਪ੍ਰਮੁੱਖ ਡੇਅਰੀ ਉਤਪਾਦ", isVisible: true, sortOrder: 2, publishStatus: "PUBLISHED" },
  { sectionKey: "INTERACTIVE_3D", titleEn: "Interactive 3D Natural Glass Showcase", titlePa: "3D ਕੱਚ ਦੀਆਂ ਬੋਤਲਾਂ ਅਤੇ ਜਾਰ", isVisible: true, sortOrder: 3, publishStatus: "PUBLISHED" },
  { sectionKey: "OUR_COWS", titleEn: "Our Cows Showcase", titlePa: "ਸਾਡੀਆਂ ਗਾਵਾਂ", isVisible: true, sortOrder: 4, publishStatus: "PUBLISHED" },
  { sectionKey: "OUR_BUFFALOES", titleEn: "Our Buffaloes Showcase", titlePa: "ਸਾਡੀਆਂ ਮੱਝਾਂ", isVisible: true, sortOrder: 5, publishStatus: "PUBLISHED" },
  { sectionKey: "FARM_STORY", titleEn: "Our Farm Story (Est. 2017)", titlePa: "ਸਾਡੇ ਫਾਰਮ ਦੀ ਕਹਾਣੀ", isVisible: true, sortOrder: 6, publishStatus: "PUBLISHED" },
  { sectionKey: "FARM_GALLERY", titleEn: "Farm Gallery & Video Preview", titlePa: "ਫਾਰਮ ਗੈਲਰੀ", isVisible: true, sortOrder: 7, publishStatus: "PUBLISHED" },
  { sectionKey: "BUSINESS_VALUES", titleEn: "Business Values & Lab Quality Pledge", titlePa: "ਸਾਡੇ ਮੁੱਲ ਅਤੇ ਗੁਣਵੱਤਾ ਵਾਅਦਾ", isVisible: true, sortOrder: 8, publishStatus: "PUBLISHED" },
  { sectionKey: "CUSTOMER_ENQUIRY", titleEn: "Customer Enquiry Section", titlePa: "ਗਾਹਕ ਪੁੱਛਗਿੱਛ", isVisible: true, sortOrder: 9, publishStatus: "PUBLISHED" },
] as const;

const updateSectionSchema = z.object({
  sectionKey: z.string().min(2).max(64),
  titleEn: z.string().trim().min(2).max(160),
  titlePa: z.string().trim().max(160).optional().nullable(),
  subtitleEn: z.string().trim().max(400).optional().nullable(),
  subtitlePa: z.string().trim().max(400).optional().nullable(),
  isVisible: z.boolean(),
  sortOrder: z.number().int().min(1).max(20),
  publishStatus: z.enum(["DRAFT", "SCHEDULED", "PUBLISHED", "ARCHIVED"]).default("PUBLISHED"),
  scheduledPublishAt: z.string().datetime().optional().nullable(),
});

export async function GET() {
  const guard = await requireAdminPermission("BANNER_MANAGE");
  if (!guard.ok) return guard.response;

  if (!process.env.DATABASE_URL) {
    return NextResponse.json({
      ok: true,
      databaseConnected: false,
      sections: DEFAULT_HOMEPAGE_SECTIONS,
    });
  }

  try {
    const dbRows = await prisma.homepageSectionConfig.findMany({
      orderBy: { sortOrder: "asc" },
    });
    return NextResponse.json({
      ok: true,
      databaseConnected: true,
      sections: dbRows.length > 0 ? dbRows : DEFAULT_HOMEPAGE_SECTIONS,
    });
  } catch {
    return NextResponse.json({ ok: true, databaseConnected: false, sections: DEFAULT_HOMEPAGE_SECTIONS });
  }
}

export async function PUT(request: Request) {
  const guard = await requireAdminPermission("BANNER_MANAGE");
  if (!guard.ok) return guard.response;

  try {
    const body = await request.json();
    const parsed = updateSectionSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid section configuration." },
        { status: 400 }
      );
    }

    if (!process.env.DATABASE_URL) {
      return NextResponse.json(
        { ok: false, error: "Database connection required to persist homepage configuration." },
        { status: 503 }
      );
    }

    const updated = await prisma.homepageSectionConfig.upsert({
      where: { sectionKey: parsed.data.sectionKey },
      update: {
        titleEn: parsed.data.titleEn,
        titlePa: parsed.data.titlePa ?? null,
        subtitleEn: parsed.data.subtitleEn ?? null,
        subtitlePa: parsed.data.subtitlePa ?? null,
        isVisible: parsed.data.isVisible,
        sortOrder: parsed.data.sortOrder,
        publishStatus: parsed.data.publishStatus,
        scheduledPublishAt: parsed.data.scheduledPublishAt ? new Date(parsed.data.scheduledPublishAt) : null,
        updatedById: guard.session.sub,
      },
      create: {
        sectionKey: parsed.data.sectionKey,
        titleEn: parsed.data.titleEn,
        titlePa: parsed.data.titlePa ?? null,
        subtitleEn: parsed.data.subtitleEn ?? null,
        subtitlePa: parsed.data.subtitlePa ?? null,
        isVisible: parsed.data.isVisible,
        sortOrder: parsed.data.sortOrder,
        publishStatus: parsed.data.publishStatus,
        scheduledPublishAt: parsed.data.scheduledPublishAt ? new Date(parsed.data.scheduledPublishAt) : null,
        updatedById: guard.session.sub,
      },
    });

    await recordAdminAudit({
      actorId: guard.session.sub,
      action: "HOMEPAGE_SECTION_UPDATED",
      entityType: "HomepageSectionConfig",
      entityId: updated.id,
      summary: `Updated homepage section ${updated.sectionKey} (visible: ${updated.isVisible}, status: ${updated.publishStatus}).`,
    });

    return NextResponse.json({ ok: true, section: updated });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to save homepage configuration." },
      { status: 500 }
    );
  }
}
