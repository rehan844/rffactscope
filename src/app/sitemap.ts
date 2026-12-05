import type { MetadataRoute } from "next";
import { articles } from "@/lib/articles";

const BASE = "https://rffactscope.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${BASE}/`, lastModified: now, changeFrequency: "hourly", priority: 1 },
    { url: `${BASE}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    ...articles.map((a) => ({
      url: `${BASE}/article/${a.slug}`,
      lastModified: new Date(a.dateISO),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}
