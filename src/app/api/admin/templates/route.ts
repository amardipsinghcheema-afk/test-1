import { NextResponse } from "next/server";
import { z } from "zod";
import { recordAdminAudit, requireAdminPermission } from "@/lib/auth/adminGuard";
import { DEFAULT_COMMUNICATION_TEMPLATES } from "@/lib/communications/templates";
import { prisma } from "@/lib/prisma";

const templateSchema = z.object({
  slug: z.string().trim().min(2).max(100).regex(/^[a-z0-9-]+$/),
  category: z.string().trim().min(2).max(60),
  titleEn: z.string().trim().min(2).max(160),
  titlePa: z.string().trim().max(160).optional().nullable(),
  subjectEn: z.string().trim().min(3).max(240),
  bodyEn: z.string().trim().min(10).max(5000),
  bodyPa: z.string().trim().max(5000).optional().nullable(),
  isActive: z.boolean().default(true),
});

export async function GET() {
  const guard = await requireAdminPermission("ENQUIRY_MANAGE");
  if (!guard.ok) return guard.response;

  if (!process.env.DATABASE_URL) {
    return NextResponse.json({ ok: true, templates: DEFAULT_COMMUNICATION_TEMPLATES });
  }

  try {
    const dbTemplates = await prisma.responseTemplate.findMany({ orderBy: { category: "asc" } });
    return NextResponse.json({
      ok: true,
      templates: dbTemplates.length > 0 ? dbTemplates : DEFAULT_COMMUNICATION_TEMPLATES,
    });
  } catch {
    return NextResponse.json({ ok: true, templates: DEFAULT_COMMUNICATION_TEMPLATES });
  }
}

export async function PUT(request: Request) {
  const guard = await requireAdminPermission("ENQUIRY_MANAGE");
  if (!guard.ok) return guard.response;

  try {
    const body = await request.json();
    const parsed = templateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: "Invalid template payload.", fieldErrors: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const saved = await prisma.responseTemplate.upsert({
      where: { slug: parsed.data.slug },
      update: parsed.data,
      create: parsed.data,
    });

    await recordAdminAudit({
      actorId: guard.session.sub,
      action: "UPSERT_COMMUNICATION_TEMPLATE",
      entityType: "ResponseTemplate",
      entityId: saved.id,
      summary: `Saved communication template "${saved.titleEn}"`,
    });

    return NextResponse.json({ ok: true, template: saved });
  } catch {
    return NextResponse.json({ ok: false, error: "Unable to save template." }, { status: 500 });
  }
}
