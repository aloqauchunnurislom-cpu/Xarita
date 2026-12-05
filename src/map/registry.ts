import english from "../../data/xarita_topics.json" with { type: "json" };
import englishTitles from "../../data/xarita_titles.uz.json" with { type: "json" };
import linux from "../../data/linux_topics.json" with { type: "json" };
import linuxTitles from "../../data/linux_titles.uz.json" with { type: "json" };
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
  // Linux (2026-12-05): built from the user's guide «Linux tizimi va kiberxavfsizlik asoslari», chapters 1–7 and 10
  { id: "linux", title: "Linux", contentLang: "uz", file: linux, titles: linuxTitles },
  // Diskret tuzilmalar (2026-12-02) was taken off the site on 2026-12-05 (user request); its data and lessons stay in the
  // repo (data/diskret_*.json, src/content/lessons/diskret, checked by validate:lessons). To bring it back, re-add:
  // { id: "diskret", title: "Diskret tuzilmalar", contentLang: "uz", file: diskret, titles: diskretTitles },
];
