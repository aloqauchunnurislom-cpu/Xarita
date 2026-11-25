import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  // the map and the resources are for members only (they show a sign-up card to visitors)
  const pages = ["", "/level-check", "/login"];
  return pages.map((p) => ({ url: `${site.url}${p}`, priority: p === "" ? 1 : 0.5 }));
}
