import english from "../../data/xarita_topics.json" with { type: "json" };
import englishTitles from "../../data/xarita_titles.uz.json" with { type: "json" };
import diskret from "../../data/diskret_topics.json" with { type: "json" };
import diskretTitles from "../../data/diskret_titles.uz.json" with { type: "json" };
import type { Titles } from "./titles.ts";

export interface SubjectEntry {
  /** URL slug: /xarita/<id> */
  id: string;
  /** Shown to learners (Uzbek). */
  title: string;
  /** Language of module and topic titles (for screen readers), e.g. "en"; titles.uz.json ones are Uzbek. */
  contentLang: string;
  /** Raw file content; only `load.ts` reads it, after validation. */
  file: unknown;
  /** Uzbek titles for levels, reviews and strands. */
  titles: Titles;
}

/** Every subject with a graph map. To add one: put its JSON files in `data/` and add a line here. */
export const mapSubjects: SubjectEntry[] = [
  { id: "english", title: "Ingliz tili", contentLang: "en", file: english, titles: englishTitles },
  // Diskret tuzilmalar (2026-12-02): built from the course's lectures, see data/diskret_topics.json meta
  { id: "diskret", title: "Diskret tuzilmalar", contentLang: "uz", file: diskret, titles: diskretTitles },
];
