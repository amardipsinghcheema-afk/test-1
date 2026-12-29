import type { Metadata } from "next";
import { AdminProtectedLayout } from "@/components/admin/AdminAuthGate";
import {
  TranslationManagerModule,
  type TranslationItem,
} from "@/components/admin/TranslationManagerModule";
import { DEFAULT_TRANSLATION_ENTRIES } from "@/lib/i18n/defaultTranslations";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Bilingual Translation Management (EN / PA)",
  robots: { index: false, follow: false },
};

export default async function AdminTranslationsPage() {
  let entries: TranslationItem[] = DEFAULT_TRANSLATION_ENTRIES.map((e) => ({
    namespace: e.namespace as TranslationItem["namespace"],
    key: e.key,
    textEn: e.textEn,
    textPa: e.textPa,
    status: e.status,
  }));

  if (process.env.DATABASE_URL) {
    try {
      const dbEntries = await prisma.translationEntry.findMany({
        orderBy: [{ namespace: "asc" }, { key: "asc" }],
      });
      if (dbEntries.length > 0) {
        entries = dbEntries.map((e) => ({
          namespace: e.namespace as TranslationItem["namespace"],
          key: e.key,
          textEn: e.textEn,
          textPa: e.textPa ?? "",
          status: e.status,
        }));
      }
    } catch {
      // Keep default bilingual catalog
    }
  }

  return (
    <AdminProtectedLayout
      permission="CONTENT_MANAGE"
      pageTitle="Bilingual Translation Management (English & ਪੰਜਾਬੀ)"
      pageSubtitle="Manage English and Gurmukhi Punjabi copy, missing translation reports, approval workflows, and official dairy terminology locks."
    >
      {() => <TranslationManagerModule initialEntries={entries} />}
    </AdminProtectedLayout>
  );
}
