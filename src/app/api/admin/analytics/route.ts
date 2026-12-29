import { NextResponse } from "next/server";
import { recordAdminAudit, requireAdminPermission } from "@/lib/auth/adminGuard";
import { prisma } from "@/lib/prisma";
import { neutralizeCsvCell } from "@/lib/security/sanitize";

export async function GET(request: Request) {
  const guard = await requireAdminPermission("ANALYTICS_VIEW");
  if (!guard.ok) return guard.response;

  const { searchParams } = new URL(request.url);
  const period = searchParams.get("period") || "monthly"; // daily | weekly | monthly | custom
  const format = searchParams.get("format") || "json"; // json | csv
  const fromParam = searchParams.get("from");
  const toParam = searchParams.get("to");

  const now = new Date();
  let startDate = new Date(now);
  if (period === "daily") {
    startDate.setDate(now.getDate() - 1);
  } else if (period === "weekly") {
    startDate.setDate(now.getDate() - 7);
  } else if (period === "custom" && fromParam) {
    const parsedFrom = new Date(fromParam);
    if (!Number.isNaN(parsedFrom.getTime())) startDate = parsedFrom;
  } else {
    startDate.setDate(now.getDate() - 30);
  }

  const endDate =
    period === "custom" && toParam && !Number.isNaN(new Date(toParam).getTime())
      ? new Date(toParam)
      : now;

  let enquiryByType: Array<{ category: string; count: number }> = [];
  let dailySnapshots: Array<{
    date: string;
    pageViews: number;
    productViews: number;
    livestockViews: number;
    enquiryCount: number;
    visitRequestCount: number;
  }> = [];
  let storageBytes = 0;
  let adminActionsCount = 0;
  let availableProducts = 0;
  let totalProducts = 0;

  if (process.env.DATABASE_URL) {
    try {
      const [enquiries, snapshots, mediaAgg, auditCount, prodTotal, prodAvail] = await Promise.all([
        prisma.customerEnquiry.groupBy({
          by: ["enquiryType"],
          where: { createdAt: { gte: startDate, lte: endDate } },
          _count: { _all: true },
        }),
        prisma.analyticsDailySnapshot.findMany({
          where: { date: { gte: startDate, lte: endDate } },
          orderBy: { date: "asc" },
        }),
        prisma.mediaAsset.aggregate({ _sum: { sizeBytes: true } }),
        prisma.adminAuditLog.count({
          where: { createdAt: { gte: startDate, lte: endDate } },
        }),
        prisma.dairyProduct.count({ where: { isArchived: false } }),
        prisma.productAvailability.count({ where: { status: "AVAILABLE" } }),
      ]);

      enquiryByType = enquiries.map((row) => ({
        category: row.enquiryType,
        count: row._count._all,
      }));
      dailySnapshots = snapshots.map((s) => ({
        date: s.date.toISOString().slice(0, 10),
        pageViews: s.pageViews,
        productViews: s.productViews,
        livestockViews: s.livestockViews,
        enquiryCount: s.enquiryCount,
        visitRequestCount: s.visitRequestCount,
      }));
      storageBytes = mediaAgg._sum.sizeBytes ?? 0;
      adminActionsCount = auditCount;
      totalProducts = prodTotal;
      availableProducts = prodAvail;
    } catch {
      // Actual zero-record fallback when database unavailable
    }
  }

  if (format === "csv") {
    await recordAdminAudit({
      actorId: guard.session.sub,
      action: "ANALYTICS_CSV_EXPORTED",
      entityType: "AnalyticsReport",
      entityId: period,
      summary: `Exported aggregated analytics CSV (${period}: ${startDate.toISOString().slice(0, 10)} to ${endDate.toISOString().slice(0, 10)}).`,
    });

    const header = [
      "Date",
      "Page Views",
      "Product Views",
      "Livestock Views",
      "Customer Enquiries",
      "Farm Visit Requests",
    ]
      .map(neutralizeCsvCell)
      .join(",");

    const rows = dailySnapshots.map((row) =>
      [
        row.date,
        row.pageViews,
        row.productViews,
        row.livestockViews,
        row.enquiryCount,
        row.visitRequestCount,
      ]
        .map(neutralizeCsvCell)
        .join(",")
    );

    const csvBody = [header, ...rows].join("\n");
    return new NextResponse(csvBody, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="ranja-dairy-analytics-${period}.csv"`,
        "Cache-Control": "no-store",
      },
    });
  }

  return NextResponse.json({
    ok: true,
    databaseConnected: Boolean(process.env.DATABASE_URL),
    period,
    dateRange: { from: startDate.toISOString(), to: endDate.toISOString() },
    summary: {
      enquiryByType,
      dailySnapshots,
      storageBytes,
      adminActionsCount,
      availableProducts,
      totalProducts,
    },
  });
}
