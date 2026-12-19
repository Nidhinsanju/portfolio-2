import type { MetadataRoute } from "next";
import { apps } from "@/lib/apps";
import { site } from "@/content/site";

/** Served at /sitemap.xml — updates itself when you add projects. */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: site.url, lastModified: now, changeFrequency: "monthly", priority: 1 },
    ...apps.map((a) => ({
      url: `${site.url}${a.route}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: a.id.startsWith("project:") ? 0.8 : 0.6,
    })),
  ];
}
