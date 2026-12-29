import { NextResponse } from "next/server";
import { BRAND_INFO } from "@/config/brand";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET() {
  const started = Date.now();
  const dbConfigured = Boolean(process.env.DATABASE_URL);
  let dbStatus: "connected" | "unconfigured" | "unreachable" = dbConfigured
    ? "unreachable"
    : "unconfigured";
  let dbLatencyMs: number | null = null;

  if (dbConfigured) {
    try {
      const dbStart = Date.now();
      await prisma.$queryRaw`SELECT 1`;
      dbLatencyMs = Date.now() - dbStart;
      dbStatus = "connected";
    } catch {
      dbStatus = "unreachable";
    }
  }

  return NextResponse.json(
    {
      status: dbStatus === "unreachable" ? "degraded" : "ok",
      platform: BRAND_INFO.businessName,
      platformPa: BRAND_INFO.businessNamePa,
      established: BRAND_INFO.establishedYear,
      supportedLocales: BRAND_INFO.supportedLocales,
      database: {
        status: dbStatus,
        latencyMs: dbLatencyMs,
      },
      uptimeSeconds: Math.floor(process.uptime()),
      responseMs: Date.now() - started,
      timestamp: new Date().toISOString(),
    },
    {
      status: 200,
      headers: {
        "Cache-Control": "no-store, max-age=0",
      },
    }
  );
}
