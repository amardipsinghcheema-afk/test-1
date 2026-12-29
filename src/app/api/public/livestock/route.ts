import { NextResponse } from "next/server";
import {
  queryPublicLivestock,
  type LivestockSortOption,
} from "@/lib/livestock/queries";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const rawSpecies = (searchParams.get("species") || "ALL").toUpperCase();
    const species =
      rawSpecies === "COW" || rawSpecies === "BUFFALO" ? rawSpecies : "ALL";
    const search = searchParams.get("search") || undefined;
    const breedSlug = searchParams.get("breed") || undefined;
    const featuredOnly = searchParams.get("featured") === "true";
    const rawSort = searchParams.get("sort") || "featured";
    const sort: LivestockSortOption =
      rawSort === "newest" || rawSort === "name-asc" || rawSort === "name-desc"
        ? rawSort
        : "featured";
    const page = Number(searchParams.get("page") || "1") || 1;
    const pageSize = Number(searchParams.get("pageSize") || "9") || 9;

    const result = await queryPublicLivestock({
      species,
      search,
      breedSlug,
      featuredOnly,
      sort,
      page,
      pageSize,
    });

    return NextResponse.json(
      { ok: true, ...result },
      {
        headers: {
          "Cache-Control": "public, s-maxage=30, stale-while-revalidate=60",
        },
      }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to query public livestock catalogue." },
      { status: 500 }
    );
  }
}
