import { NextResponse } from "next/server";
import { z } from "zod";
import { recordAdminAudit, requireAdminPermission } from "@/lib/auth/adminGuard";
import { DEFAULT_TRANSLATION_ENTRIES } from "@/lib/i18n/defaultTranslations";
import { prisma } from "@/lib/prisma";

const upsertTranslationSchema = z.object({
  namespace: z.enum(["UI", "PRODUCT", "LIVESTOCK", "BREED", "PAGE", "TEMPLATE"]),
  key: z.string().trim().min(2).max(120),
  textEn: z.string().trim().min(1).max(4000),
  textPa: z.string().trim().max(4000).optional().nullable(),
  status: z.enum(["DRAFT", "REVIEW", "APPROVED", "PUBLISHED"]).default("DRAFT"),
  changeSummary: z.string().trim().max(240).optional(),
});

export async function GET() {
  const guard = await requireAdminPermission("CONTENT_MANAGE");
  if (!guard.ok) return guard.response;

  if (!process.env.DATABASE_URL) {
    const missingCount = DEFAULT_TRANSLATION_ENTRIES.filter(
      (e) => !e.textPa || e.textPa.trim().length === 0
    ).length;
    return NextResponse.json({
      ok: true,
      databaseConnected: false,
      entries: DEFAULT_TRANSLATION_ENTRIES,
      missingTranslationsCount: missingCount,
    });
  }

  try {
    const entries = await prisma.translationEntry.findMany({
      include: {
        revisions: {
          orderBy: { versionNumber: "desc" },
          take: 5,
        },
      },
      orderBy: [{ namespace: "asc" }, { key: "asc" }],
    });
    const list = entries.length > 0 ? entries : DEFAULT_TRANSLATION_ENTRIES;
    const missingCount = list.filter((e) => !e.textPa || e.textPa.trim().length === 0).length;

    return NextResponse.json({
      ok: true,
      databaseConnected: true,
      entries: list,
      missingTranslationsCount: missingCount,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to load bilingual translations." },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  const guard = await requireAdminPermission("CONTENT_MANAGE");
  if (!guard.ok) return guard.response;

  try {
    const body = await request.json();
    const parsed = upsertTranslationSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid translation payload." },
        { status: 400 }
      );
    }

    // Strict Official Product Terminology Enforcement: Buttermilk MUST be "ਮੱਖਣੀ", never "ਛਾਛ"
    if (parsed.data.textPa && parsed.data.textPa.includes("ਛਾਛ")) {
      return NextResponse.json(
        {
          ok: false,
          error:
            'Official terminology violation: Use "ਮੱਖਣੀ" as the official Punjabi name for Buttermilk (do not use "ਛਾਛ").',
        },
        { status: 422 }
      );
    }

    if (!process.env.DATABASE_URL) {
      return NextResponse.json(
        { ok: false, error: "Database connection required to persist translation revisions." },
        { status: 503 }
      );
    }

    const existing = await prisma.translationEntry.findUnique({
      where: {
        namespace_key: {
          namespace: parsed.data.namespace,
          key: parsed.data.key,
        },
      },
      include: { revisions: { orderBy: { versionNumber: "desc" }, take: 1 } },
    });

    const nextVersion = (existing?.revisions[0]?.versionNumber ?? 0) + 1;

    const saved = await prisma.translationEntry.upsert({
      where: {
        namespace_key: {
          namespace: parsed.data.namespace,
          key: parsed.data.key,
        },
      },
      update: {
        textEn: parsed.data.textEn,
        textPa: parsed.data.textPa ?? null,
        status: parsed.data.status,
        approvedById:
          parsed.data.status === "APPROVED" || parsed.data.status === "PUBLISHED"
            ? guard.session.sub
            : existing?.approvedById,
        approvedAt:
          parsed.data.status === "APPROVED" || parsed.data.status === "PUBLISHED"
            ? new Date()
            : existing?.approvedAt,
        updatedById: guard.session.sub,
      },
      create: {
        namespace: parsed.data.namespace,
        key: parsed.data.key,
        textEn: parsed.data.textEn,
        textPa: parsed.data.textPa ?? null,
        status: parsed.data.status,
        approvedById:
          parsed.data.status === "APPROVED" || parsed.data.status === "PUBLISHED"
            ? guard.session.sub
            : null,
        approvedAt:
          parsed.data.status === "APPROVED" || parsed.data.status === "PUBLISHED"
            ? new Date()
            : null,
        updatedById: guard.session.sub,
      },
    });

    await prisma.translationRevision.create({
      data: {
        translationEntryId: saved.id,
        versionNumber: nextVersion,
        textEn: parsed.data.textEn,
        textPa: parsed.data.textPa ?? null,
        changeSummary:
          parsed.data.changeSummary || `Translation v${nextVersion} (${parsed.data.status})`,
        actorId: guard.session.sub,
      },
    });

    await recordAdminAudit({
      actorId: guard.session.sub,
      action: "TRANSLATION_UPDATED",
      entityType: "TranslationEntry",
      entityId: saved.id,
      summary: `Updated EN/PA translation "${saved.namespace}:${saved.key}" v${nextVersion} (${saved.status}).`,
    });

    return NextResponse.json({ ok: true, entry: saved, versionNumber: nextVersion });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to save bilingual translation." },
      { status: 500 }
    );
  }
}
