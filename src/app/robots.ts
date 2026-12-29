import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://ranjadairyfarmer.local";
  return {
    rules: {
      userAgent: "*",
      allow: ["/", "/pa/"],
      disallow: ["/admin/", "/pa/admin/", "/api/admin/"],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
