import type { Metadata } from "next";
import { AdminProtectedLayout } from "@/components/admin/AdminAuthGate";
import {
  AnalyticsReportsModule,
  type AnalyticsSnapshotRow,
} from "@/components/admin/AnalyticsReportsModule";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Business Analytics & Reports", robots: { index: false, follow: false } };

export default async function AdminAnalyticsPage() {
  let snapshots: AnalyticsSnapshotRow[] = [];
  let enquiryByType: Array<{ category: string; count: number }> = [];
  let storageBytes = 0;
  let adminActionsCount = 0;
  let availableProducts = 0;
  let totalProducts = 0;

  if (process.env.DATABASE_URL) {
    try {
      const [dbSnaps, dbEnq, mediaAgg, auditCount, prodTotal, prodAvail] = await Promise.all([
        prisma.analyticsDailySnapshot.findMany({ orderBy: { date: "asc" }, take: 30 }),
        prisma.customerEnquiry.groupBy({ by: ["enquiryType"], _count: { _all: true } }),
        prisma.mediaAsset.aggregate({ _sum: { sizeBytes: true } }),
        prisma.adminAuditLog.count(),
        prisma.dairyProduct.count({ where: { isArchived: false } }),
        prisma.productAvailability.count({ where: { status: "AVAILABLE" } }),
      ]);
      snapshots = dbSnaps.map((s) => ({
        date: s.date.toISOString().slice(0, 10),
        pageViews: s.pageViews,
        productViews: s.productViews,
        livestockViews: s.livestockViews,
        enquiryCount: s.enquiryCount,
        visitRequestCount: s.visitRequestCount,
      }));
      enquiryByType = dbEnq.map((e) => ({ category: e.enquiryType, count: e._count._all }));
      storageBytes = mediaAgg._sum.sizeBytes ?? 0;
      adminActionsCount = auditCount;
      totalProducts = prodTotal;
      availableProducts = prodAvail;
    } catch {
      // Zero-record fallback
    }
  }

  return (
    <AdminProtectedLayout
      permission="ANALYTICS_VIEW"
      pageTitle="Business Analytics & Reporting"
      pageSubtitle="Privacy-conscious daily, weekly, monthly, and custom date-range operational reports with audited CSV exports."
    >
      {() => (
        <AnalyticsReportsModule
          initialSnapshots={snapshots}
          enquiryByType={enquiryByType}
          storageBytes={storageBytes}
          adminActionsCount={adminActionsCount}
          availableProducts={availableProducts}
          totalProducts={totalProducts}
        />
      )}
    </AdminProtectedLayout>
  );
}
