import { NextResponse } from "next/server";
import {
  queryPublicProducts,
  type ProductCollectionFilter,
  type ProductSortOption,
} from "@/lib/products/queries";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const rawCollection = searchParams.get("collection") || "all";
    const collection: ProductCollectionFilter =
      rawCollection === "featured" ||
      rawCollection === "milk" ||
      rawCollection === "traditional" ||
      rawCollection === "newest" ||
      rawCollection === "available"
        ? rawCollection
        : "all";

    const rawSort = searchParams.get("sort") || "featured";
    const sort: ProductSortOption =
      rawSort === "newest" ||
      rawSort === "name-asc" ||
      rawSort === "name-desc" ||
      rawSort === "price-asc" ||
      rawSort === "price-desc"
        ? rawSort
        : "featured";

    const result = await queryPublicProducts({
      collection,
      categorySlug: searchParams.get("category") || undefined,
      search: searchParams.get("search") || undefined,
      packagingSize: searchParams.get("size") || undefined,
      availability: searchParams.get("availability") || undefined,
      pricedOnly: searchParams.get("pricedOnly") === "true",
      sort,
      page: Number(searchParams.get("page") || "1") || 1,
      pageSize: Number(searchParams.get("pageSize") || "8") || 8,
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
      { ok: false, error: "Unable to query dairy products catalogue." },
      { status: 500 }
    );
  }
}
