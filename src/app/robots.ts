import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    // /profile only shows data from the visitor's own browser; /admin and /api are not for search engines
    rules: { userAgent: "*", allow: "/", disallow: ["/profile", "/admin", "/api/"] },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
