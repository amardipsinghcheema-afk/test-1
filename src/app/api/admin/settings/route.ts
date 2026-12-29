import { NextResponse } from "next/server";
import { z } from "zod";
import { BRAND_INFO } from "@/config/brand";
import { recordAdminAudit, requireAdminPermission } from "@/lib/auth/adminGuard";
import { prisma } from "@/lib/prisma";

const updateSettingsSchema = z.object({
  businessName: z.string().trim().min(2).max(120).optional(),
  taglineEn: z.string().trim().min(2).max(180).optional(),
  taglinePa: z.string().trim().max(180).optional().nullable(),
  logoAssetUrl: z.string().trim().min(1).max(300).optional(),
  address: z.string().trim().min(2).max(200).optional(),
  mobile: z.string().trim().min(7).max(24).optional(),
  whatsappEnabled: z.boolean().optional(),
  whatsappNumber: z.string().trim().max(24).optional(),
  businessHoursEn: z.string().trim().max(240).optional().nullable(),
  businessHoursPa: z.string().trim().max(240).optional().nullable(),
  verifiedFullAddress: z.string().trim().max(300).optional().nullable(),
  verifiedMapLat: z.number().min(-90).max(90).optional().nullable(),
  verifiedMapLng: z.number().min(-180).max(180).optional().nullable(),
  verifiedMapEmbedUrl: z.string().trim().url().optional().nullable().or(z.literal("")),
  isMapActivated: z.boolean().optional(),
  socialLinks: z.record(z.string(), z.string().url()).optional().nullable(),
  /// Explicit confirmation required before altering locked approved brand identity
  confirmBrandIdentityChange: z.boolean().optional(),
});

export async function GET() {
  const guard = await requireAdminPermission("SETTINGS_MANAGE");
  if (!guard.ok) return guard.response;

  const lockedDefaults = {
    singletonKey: "OFFICIAL",
    businessName: BRAND_INFO.businessName,
    establishedYear: BRAND_INFO.establishedYear,
    address: BRAND_INFO.address,
    mobile: BRAND_INFO.mobile,
    whatsappEnabled: false,
    whatsappNumber: BRAND_INFO.mobile,
    taglineEn: BRAND_INFO.tagline,
    taglinePa: BRAND_INFO.taglinePa,
    logoAssetUrl: "/brand/logo-placeholder.svg",
    businessHoursEn: null,
    businessHoursPa: null,
    verifiedFullAddress: null,
    verifiedMapLat: null,
    verifiedMapLng: null,
    verifiedMapEmbedUrl: null,
    isMapActivated: false,
    socialLinks: null,
  };

  if (!process.env.DATABASE_URL) {
    return NextResponse.json({ ok: true, databaseConnected: false, settings: lockedDefaults });
  }

  try {
    const dbSettings = await prisma.businessSetting.findUnique({
      where: { singletonKey: "OFFICIAL" },
    });
    return NextResponse.json({
      ok: true,
      databaseConnected: true,
      settings: dbSettings ?? lockedDefaults,
    });
  } catch {
    return NextResponse.json({ ok: true, databaseConnected: false, settings: lockedDefaults });
  }
}

export async function PUT(request: Request) {
  const guard = await requireAdminPermission("SETTINGS_MANAGE");
  if (!guard.ok) return guard.response;

  try {
    const body = await request.json();
    const parsed = updateSettingsSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid settings payload." },
        { status: 400 }
      );
    }

    // Protect locked official branding unless explicitly confirmed by an authorized owner
    const touchesLockedBrand =
      (parsed.data.businessName && parsed.data.businessName !== BRAND_INFO.businessName) ||
      (parsed.data.taglineEn && parsed.data.taglineEn !== BRAND_INFO.tagline) ||
      (parsed.data.logoAssetUrl && parsed.data.logoAssetUrl !== "/brand/logo-placeholder.svg");

    if (touchesLockedBrand && !parsed.data.confirmBrandIdentityChange) {
      return NextResponse.json(
        {
          ok: false,
          requiresBrandConfirmation: true,
          error:
            "Changing the approved business name, official tagline, or logo requires explicit brand-lock confirmation (confirmBrandIdentityChange: true).",
        },
        { status: 409 }
      );
    }

    if (!process.env.DATABASE_URL) {
      return NextResponse.json(
        { ok: false, error: "Database connection required to persist business settings." },
        { status: 503 }
      );
    }

    const updated = await prisma.businessSetting.upsert({
      where: { singletonKey: "OFFICIAL" },
      update: {
        ...(parsed.data.businessName ? { businessName: parsed.data.businessName } : {}),
        ...(parsed.data.taglineEn ? { taglineEn: parsed.data.taglineEn } : {}),
        ...(parsed.data.taglinePa !== undefined ? { taglinePa: parsed.data.taglinePa } : {}),
        ...(parsed.data.logoAssetUrl ? { logoAssetUrl: parsed.data.logoAssetUrl } : {}),
        ...(parsed.data.address ? { address: parsed.data.address } : {}),
        ...(parsed.data.mobile ? { mobile: parsed.data.mobile } : {}),
        ...(parsed.data.whatsappEnabled !== undefined ? { whatsappEnabled: parsed.data.whatsappEnabled } : {}),
        ...(parsed.data.whatsappNumber ? { whatsappNumber: parsed.data.whatsappNumber } : {}),
        ...(parsed.data.businessHoursEn !== undefined ? { businessHoursEn: parsed.data.businessHoursEn } : {}),
        ...(parsed.data.businessHoursPa !== undefined ? { businessHoursPa: parsed.data.businessHoursPa } : {}),
        ...(parsed.data.verifiedFullAddress !== undefined
          ? { verifiedFullAddress: parsed.data.verifiedFullAddress }
          : {}),
        ...(parsed.data.verifiedMapLat !== undefined ? { verifiedMapLat: parsed.data.verifiedMapLat } : {}),
        ...(parsed.data.verifiedMapLng !== undefined ? { verifiedMapLng: parsed.data.verifiedMapLng } : {}),
        ...(parsed.data.verifiedMapEmbedUrl !== undefined
          ? { verifiedMapEmbedUrl: parsed.data.verifiedMapEmbedUrl || null }
          : {}),
        ...(parsed.data.isMapActivated !== undefined ? { isMapActivated: parsed.data.isMapActivated } : {}),
        ...(parsed.data.socialLinks !== undefined
          ? { socialLinks: parsed.data.socialLinks ? JSON.parse(JSON.stringify(parsed.data.socialLinks)) : undefined }
          : {}),
        updatedById: guard.session.sub,
      },
      create: {
        singletonKey: "OFFICIAL",
        businessName: parsed.data.businessName ?? BRAND_INFO.businessName,
        establishedYear: BRAND_INFO.establishedYear,
        address: parsed.data.address ?? BRAND_INFO.address,
        mobile: parsed.data.mobile ?? BRAND_INFO.mobile,
        taglineEn: parsed.data.taglineEn ?? BRAND_INFO.tagline,
        taglinePa: parsed.data.taglinePa ?? BRAND_INFO.taglinePa,
        logoAssetUrl: parsed.data.logoAssetUrl ?? "/brand/logo-placeholder.svg",
        updatedById: guard.session.sub,
      },
    });

    await recordAdminAudit({
      actorId: guard.session.sub,
      action: "BUSINESS_SETTINGS_UPDATED",
      entityType: "BusinessSetting",
      entityId: updated.id,
      summary: `Updated official business settings (brand lock override: ${Boolean(touchesLockedBrand)}).`,
    });

    return NextResponse.json({ ok: true, settings: updated });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to update website settings." },
      { status: 500 }
    );
  }
}
