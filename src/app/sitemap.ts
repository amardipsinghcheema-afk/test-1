import type { MetadataRoute } from "next";
import { getBreedDirectory, queryPublicLivestock } from "@/lib/livestock/queries";
import { queryPublicProducts } from "@/lib/products/queries";

/**
 * Multilingual XML Sitemap (English default + Punjabi `/pa/...`) with hreflang alternates.
 * Strictly excludes private administrative routes (`/admin*`).
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://ranjadairyfarmer.local";
  const now = new Date();

  const buildPair = (
    logicalPath: string,
    lastModified: Date,
    changeFrequency: "weekly" | "monthly",
    priority: number
  ): MetadataRoute.Sitemap => {
    const clean = logicalPath === "/" ? "" : logicalPath;
    const enUrl = `${baseUrl}${clean || "/"}`;
    const paUrl = `${baseUrl}/pa${clean}`;
    const alternates = {
      languages: {
        en: enUrl,
        pa: paUrl,
      },
    };
    return [
      { url: enUrl, lastModified, changeFrequency, priority, alternates },
      { url: paUrl, lastModified, changeFrequency, priority: Math.max(0.5, priority - 0.05), alternates },
    ];
  };

  const staticPaths = [
    "/",
    "/about",
    "/livestock",
    "/cows",
    "/buffaloes",
    "/breeds",
    "/products",
    "/products/compare",
    "/gallery",
    "/virtual-tour",
    "/enquiries",
    "/contact",
    "/privacy-policy",
    "/terms-and-conditions",
  ];

  const staticEntries = staticPaths.flatMap((path) =>
    buildPair(path, now, "weekly", path === "/" ? 1 : 0.8)
  );

  const [livestock, breeds, products] = await Promise.all([
    queryPublicLivestock({ pageSize: 100 }),
    getBreedDirectory(),
    queryPublicProducts({ pageSize: 100 }),
  ]);

  const animalEntries = livestock.items.flatMap((animal) =>
    buildPair(
      `/${animal.species === "BUFFALO" ? "buffaloes" : "cows"}/${animal.slug}`,
      new Date(animal.createdAt),
      "weekly",
      0.75
    )
  );

  const breedEntries = breeds.flatMap((breed) =>
    buildPair(`/breeds/${breed.slug}`, now, "monthly", 0.65)
  );

  const productEntries = products.items.flatMap((product) =>
    buildPair(`/products/${product.slug}`, new Date(product.createdAt), "weekly", 0.85)
  );

  return [...staticEntries, ...productEntries, ...animalEntries, ...breedEntries];
}
