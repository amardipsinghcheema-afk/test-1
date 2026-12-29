import type { Metadata } from "next";
import { AdminProtectedLayout } from "@/components/admin/AdminAuthGate";
import { SettingsManagerModule, type SettingsFormState } from "@/components/admin/SettingsManagerModule";
import { BRAND_INFO } from "@/config/brand";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Website Settings Management", robots: { index: false, follow: false } };

export default async function AdminSettingsPage() {
  let initial: SettingsFormState = {
    businessName: BRAND_INFO.businessName,
    taglineEn: BRAND_INFO.tagline,
    taglinePa: BRAND_INFO.taglinePa,
    logoAssetUrl: "/brand/logo-placeholder.svg",
    address: BRAND_INFO.address,
    mobile: BRAND_INFO.mobile,
    businessHoursEn: "",
    verifiedFullAddress: "",
    isMapActivated: false,
    whatsappEnabled: false,
  };

  if (process.env.DATABASE_URL) {
    try {
      const s = await prisma.businessSetting.findUnique({ where: { singletonKey: "OFFICIAL" } });
      if (s) {
        initial = {
          businessName: s.businessName,
          taglineEn: s.taglineEn,
          taglinePa: s.taglinePa ?? "",
          logoAssetUrl: s.logoAssetUrl,
          address: s.address,
          mobile: s.mobile,
          businessHoursEn: s.businessHoursEn ?? "",
          verifiedFullAddress: s.verifiedFullAddress ?? "",
          isMapActivated: s.isMapActivated,
          whatsappEnabled: s.whatsappEnabled,
        };
      }
    } catch {
      // Keep official locked defaults
    }
  }

  return (
    <AdminProtectedLayout
      permission="SETTINGS_MANAGE"
      pageTitle="Website & Brand Settings"
      pageSubtitle="Manage official business information, operating hours, verified location map, notifications, and feature visibility."
    >
      {() => <SettingsManagerModule initial={initial} />}
    </AdminProtectedLayout>
  );
}
