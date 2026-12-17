import type { MetadataRoute } from "next";
import { privateRoutes, siteUrl } from "@/lib/site";

// Built once at build time (required for the static export in next.config.ts).
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: privateRoutes,
    },
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
