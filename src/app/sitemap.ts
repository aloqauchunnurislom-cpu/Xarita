import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { practiceSubjects } from "@/content/practice";
import { differenceSubjects } from "@/content/differences";
import { listeningSubjects } from "@/content/listening";
import { readingSubjects } from "@/content/reading";
import { conversationHref, differencesHref, idiomsHref, listeningHref, mapHref, numbersHref, practiceHref, vocabularyHref, readingHref, themesHref, translationHref, writingHref } from "@/map/links";
import { mapSubjects } from "@/map/registry";
import { themeSubjects } from "@/map/themes";

/** Public pages only: the main map, thematic topics, the reading list, the practice section, level check. Members-only pages and /admin stay out. */
export default function sitemap(): MetadataRoute.Sitemap {
  const url = (p: string, priority: number) => ({ url: `${site.url}${p}`, priority });
  return [
    url("", 1),
    // station pages are members only (2026-11-29): only the map itself
    ...mapSubjects.map((s) => url(mapHref(s.id), 0.9)),
    ...themeSubjects.map((id) => url(themesHref(id), 0.7)),
    // the list of reading texts is public; the texts themselves are members only
    ...readingSubjects.map((id) => url(readingHref(id), 0.6)),
    // the practice section: the hub, the conversation and idiom lists, the translation page (its trainer needs a profile)
    ...practiceSubjects.flatMap((id) => [url(practiceHref(id), 0.7), url(conversationHref(id), 0.6), url(idiomsHref(id), 0.6), url(writingHref(id), 0.6), url(translationHref(id), 0.5)]),
    ...listeningSubjects.map((id) => url(listeningHref(id), 0.6)),
    // numbers, dates, time: the rules are public, the trainer needs a profile
    url(numbersHref("english"), 0.6),
    url(vocabularyHref("english"), 0.6),
    // «Farqlar»: the list (the differences themselves are public too; their tests need a profile)
    ...differenceSubjects.flatMap((id) => [url(differencesHref(id), 0.6)]),
    url("/level-check", 0.5),
    url("/yol-2027", 0.6),
    url("/maslahatlar", 0.6),
    url("/maxfiylik", 0.2),
  ];
}
