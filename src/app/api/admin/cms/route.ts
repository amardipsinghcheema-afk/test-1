import { NextResponse } from "next/server";
import { z } from "zod";
import { recordAdminAudit, requireAdminPermission } from "@/lib/auth/adminGuard";
import { prisma } from "@/lib/prisma";
import { sanitizeRichTextHtml } from "@/lib/security/sanitize";

const DEFAULT_CMS_PAGES = [
  { pageKey: "about-our-farm", titleEn: "About Our Farm", titlePa: "ਸਾਡੇ ਫਾਰਮ ਬਾਰੇ", publishStatus: "PUBLISHED" },
  { pageKey: "verified-farm-history", titleEn: "Verified Farm History (Est. 2017)", titlePa: "ਫਾਰਮ ਦਾ ਇਤਿਹਾਸ", publishStatus: "PUBLISHED" },
  { pageKey: "business-values", titleEn: "Business Values & Quality Pledge", titlePa: "ਵਪਾਰਕ ਮੁੱਲ", publishStatus: "PUBLISHED" },
  { pageKey: "contact-information", titleEn: "Contact Information", titlePa: "ਸੰਪਰਕ ਜਾਣਕਾਰੀ", publishStatus: "PUBLISHED" },
  { pageKey: "farm-team-profiles", titleEn: "Authorized Farm Team Profiles", titlePa: "ਫਾਰਮ ਟੀਮ", publishStatus: "DRAFT" },
  { pageKey: "privacy-policy", titleEn: "Privacy Policy", titlePa: "ਗੋਪਨੀਯਤਾ ਨੀਤੀ", publishStatus: "PUBLISHED" },
  { pageKey: "terms-and-conditions", titleEn: "Terms and Conditions", titlePa: "ਨਿਯਮ ਅਤੇ ਸ਼ਰਤਾਂ", publishStatus: "PUBLISHED" },
] as const;

const upsertCmsSchema = z.object({
  pageKey: z.string().trim().min(2).max(80).regex(/^[a-z0-9-]+$/),
  titleEn: z.string().trim().min(2).max(180),
  titlePa: z.string().trim().max(180).optional().nullable(),
  bodyHtmlEn: z.string().max(50000).default(""),
  bodyHtmlPa: z.string().max(50000).optional().nullable(),
  seoTitleEn: z.string().trim().max(160).optional().nullable(),
  seoDescEn: z.string().trim().max(320).optional().nullable(),
  publishStatus: z.enum(["DRAFT", "SCHEDULED", "PUBLISHED", "ARCHIVED"]).default("DRAFT"),
  scheduledPublishAt: z.string().datetime().optional().nullable(),
  changeSummary: z.string().trim().max(240).optional(),
});

export async function GET() {
  const guard = await requireAdminPermission("CONTENT_MANAGE");
  if (!guard.ok) return guard.response;

  if (!process.env.DATABASE_URL) {
    return NextResponse.json({ ok: true, databaseConnected: false, pages: DEFAULT_CMS_PAGES });
  }

  try {
    const pages = await prisma.websiteContent.findMany({
      include: {
        revisions: {
          orderBy: { versionNumber: "desc" },
          take: 5,
          select: {
            id: true,
            versionNumber: true,
            changeSummary: true,
            createdAt: true,
          },
        },
      },
      orderBy: { updatedAt: "desc" },
    });

    return NextResponse.json({
      ok: true,
      databaseConnected: true,
      pages: pages.length > 0 ? pages : DEFAULT_CMS_PAGES,
    });
  } catch {
    return NextResponse.json({ ok: true, databaseConnected: false, pages: DEFAULT_CMS_PAGES });
  }
}

export async function PUT(request: Request) {
  const guard = await requireAdminPermission("CONTENT_MANAGE");
  if (!guard.ok) return guard.response;

  try {
    const body = await request.json();
    const parsed = upsertCmsSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid CMS payload." },
        { status: 400 }
      );
    }

    if (!process.env.DATABASE_URL) {
      return NextResponse.json(
        { ok: false, error: "Database connection required to publish CMS content revisions." },
        { status: 503 }
      );
    }

    const sanitizedEn = sanitizeRichTextHtml(parsed.data.bodyHtmlEn);
    const sanitizedPa = parsed.data.bodyHtmlPa ? sanitizeRichTextHtml(parsed.data.bodyHtmlPa) : null;

    const existing = await prisma.websiteContent.findUnique({
      where: { pageKey: parsed.data.pageKey },
      include: { revisions: { orderBy: { versionNumber: "desc" }, take: 1 } },
    });

    const nextVersion = (existing?.revisions[0]?.versionNumber ?? 0) + 1;

    const saved = await prisma.websiteContent.upsert({
      where: { pageKey: parsed.data.pageKey },
      update: {
        titleEn: parsed.data.titleEn,
        titlePa: parsed.data.titlePa ?? null,
        contentBlocksEn: { html: sanitizedEn },
        contentBlocksPa: sanitizedPa ? { html: sanitizedPa } : undefined,
        seoTitleEn: parsed.data.seoTitleEn ?? null,
        seoDescEn: parsed.data.seoDescEn ?? null,
        publishStatus: parsed.data.publishStatus,
        scheduledPublishAt: parsed.data.scheduledPublishAt
          ? new Date(parsed.data.scheduledPublishAt)
          : null,
        approvedAt: parsed.data.publishStatus === "PUBLISHED" ? new Date() : existing?.approvedAt,
        updatedById: guard.session.sub,
      },
      create: {
        pageKey: parsed.data.pageKey,
        titleEn: parsed.data.titleEn,
        titlePa: parsed.data.titlePa ?? null,
        contentBlocksEn: { html: sanitizedEn },
        contentBlocksPa: sanitizedPa ? { html: sanitizedPa } : undefined,
        seoTitleEn: parsed.data.seoTitleEn ?? null,
        seoDescEn: parsed.data.seoDescEn ?? null,
        publishStatus: parsed.data.publishStatus,
        scheduledPublishAt: parsed.data.scheduledPublishAt
          ? new Date(parsed.data.scheduledPublishAt)
          : null,
        approvedAt: parsed.data.publishStatus === "PUBLISHED" ? new Date() : null,
        updatedById: guard.session.sub,
      },
    });

    await prisma.contentRevision.create({
      data: {
        websiteContentId: saved.id,
        versionNumber: nextVersion,
        titleEn: parsed.data.titleEn,
        titlePa: parsed.data.titlePa ?? null,
        bodySnapshotJson: { htmlEn: sanitizedEn, htmlPa: sanitizedPa },
        seoSnapshotJson: { seoTitleEn: parsed.data.seoTitleEn, seoDescEn: parsed.data.seoDescEn },
        changeSummary: parsed.data.changeSummary || `Revision v${nextVersion} (${parsed.data.publishStatus})`,
        createdById: guard.session.sub,
      },
    });

    await recordAdminAudit({
      actorId: guard.session.sub,
      action: "CMS_CONTENT_SAVED",
      entityType: "WebsiteContent",
      entityId: saved.id,
      summary: `Saved CMS page "${saved.pageKey}" v${nextVersion} (${saved.publishStatus}).`,
    });

    return NextResponse.json({ ok: true, page: saved, versionNumber: nextVersion });
  } catch {
    return NextResponse.json({ ok: false, error: "Unable to save CMS content." }, { status: 500 });
  }
}
