import type { MetadataRoute } from "next";
import { SEO_PAGES, absoluteUrl, siteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    {
      url: siteUrl(),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...SEO_PAGES.map((page) => ({
      url: absoluteUrl(`/${page.slug}`),
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority:
        page.slug === "typing-games-for-kids"
          ? 0.9
          : page.slug === "home-row-keys-for-kids"
            ? 0.85
            : 0.8,
    })),
  ];
}
