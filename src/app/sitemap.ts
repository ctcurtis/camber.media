import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

// Only public routes are listed. The brand-identity route is intentionally
// omitted so crawlers cannot discover it through the sitemap.
// Built once at build time (required for the static export in next.config.ts).
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: `${siteUrl}/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${siteUrl}/privacy/`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${siteUrl}/terms/`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
