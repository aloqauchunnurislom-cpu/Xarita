import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { mapHref, themesHref } from "@/map/links";
import { mapSubjects } from "@/map/registry";
import { themeSubjects } from "@/map/themes";

/** Public pages only: the main map, thematic topics, level check. Members-only pages and /admin stay out. */
export default function sitemap(): MetadataRoute.Sitemap {
  const url = (p: string, priority: number) => ({ url: `${site.url}${p}`, priority });
  return [
    url("", 1),
    // station pages are members only (2026-11-29): only the map itself
    ...mapSubjects.map((s) => url(mapHref(s.id), 0.9)),
    ...themeSubjects.map((id) => url(themesHref(id), 0.7)),
    url("/level-check", 0.5),
    url("/maslahatlar", 0.6),
  ];
}
