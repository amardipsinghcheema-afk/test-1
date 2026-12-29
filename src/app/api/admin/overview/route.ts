import { NextResponse } from "next/server";
import { requireAdminPermission } from "@/lib/auth/adminGuard";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const guard = await requireAdminPermission("OVERVIEW_VIEW");
  if (!guard.ok) return guard.response;

  const health = {
    databaseConfigured: Boolean(process.env.DATABASE_URL),
    authSecretConfigured: Boolean(
      process.env.AUTH_SESSION_SECRET && process.env.AUTH_SESSION_SECRET.length >= 32
    ),
    emailProviderActive: process.env.EMAIL_PROVIDER_ENABLED === "true",
    whatsappActive: process.env.NEXT_PUBLIC_WHATSAPP_ACTIVE === "true",
    serverTimestamp: new Date().toISOString(),
  };

  if (!process.env.DATABASE_URL) {
    return NextResponse.json({
      ok: true,
      databaseConnected: false,
      metrics: {
        totalLivestock: 0,
        publishedCows: 0,
        publishedBuffaloes: 0,
        totalProducts: 0,
        availableProducts: 0,
        unavailableProducts: 0,
        newEnquiries: 0,
        pendingEnquiries: 0,
        farmVisitRequests: 0,
        publishedContentPages: 0,
        mediaAssetsCount: 0,
      },
      recentAuditLogs: [],
      health,
    });
  }

  try {
    const [
      totalCows,
      publishedCows,
      totalBuffaloes,
      publishedBuffaloes,
      totalProducts,
      availableProducts,
      unavailableProducts,
      newEnquiries,
      pendingEnquiries,
      farmVisitRequests,
      publishedContentPages,
      mediaAssetsCount,
      recentAuditLogs,
    ] = await Promise.all([
      prisma.cowProfile.count({ where: { isArchived: false } }),
      prisma.cowProfile.count({ where: { isPublished: true, isArchived: false } }),
      prisma.buffaloProfile.count({ where: { isArchived: false } }),
      prisma.buffaloProfile.count({ where: { isPublished: true, isArchived: false } }),
      prisma.dairyProduct.count({ where: { isArchived: false } }),
      prisma.productAvailability.count({ where: { status: "AVAILABLE" } }),
      prisma.productAvailability.count({ where: { status: "UNAVAILABLE" } }),
      prisma.customerEnquiry.count({ where: { status: "NEW", isArchived: false } }),
      prisma.customerEnquiry.count({ where: { status: "IN_PROGRESS", isArchived: false } }),
      prisma.farmVisitEnquiry.count(),
      prisma.websiteContent.count({ where: { publishStatus: "PUBLISHED" } }),
      prisma.mediaAsset.count({ where: { isArchived: false } }),
      prisma.adminAuditLog.findMany({
        orderBy: { createdAt: "desc" },
        take: 12,
        include: { actor: { select: { fullName: true, email: true } } },
      }),
    ]);

    return NextResponse.json({
      ok: true,
      databaseConnected: true,
      metrics: {
        totalLivestock: totalCows + totalBuffaloes,
        publishedCows,
        publishedBuffaloes,
        totalProducts,
        availableProducts,
        unavailableProducts,
        newEnquiries,
        pendingEnquiries,
        farmVisitRequests,
        publishedContentPages,
        mediaAssetsCount,
      },
      recentAuditLogs: recentAuditLogs.map((log) => ({
        id: log.id,
        action: log.action,
        entityType: log.entityType,
        summary: log.summary,
        actorName: log.actor?.fullName ?? "System",
        createdAt: log.createdAt.toISOString(),
      })),
      health,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to query overview metrics from database." },
      { status: 500 }
    );
  }
}
