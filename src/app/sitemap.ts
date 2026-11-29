import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { mapHref, nodeHref, themesHref } from "@/map/links";
import { getMap } from "@/map/load";
import { mapSubjects } from "@/map/registry";
import { themeSubjects } from "@/map/themes";

/** Public pages only: the main map with every station, thematic topics. Members-only pages and /admin stay out. */
export default function sitemap(): MetadataRoute.Sitemap {
  const url = (p: string, priority: number) => ({ url: `${site.url}${p}`, priority });
  return [
    url("", 1),
    ...mapSubjects.flatMap((s) => [url(mapHref(s.id), 0.9), ...[...(getMap(s.id)?.nodes.keys() ?? [])].map((id) => url(nodeHref(s.id, id), 0.6))]),
    ...themeSubjects.map((id) => url(themesHref(id), 0.7)),
    url("/level-check", 0.5),
  ];
}
