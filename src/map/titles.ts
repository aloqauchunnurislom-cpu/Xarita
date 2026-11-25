import type { Issue, MapFile } from "./types.ts";

/**
 * Uzbek titles for levels, reviews and strands (`data/<subject>_titles.uz.json`), keyed by id.
 * Module titles are English grammar terms and stay as they are in the map file.
 * `from` is the English title that was translated: when the map file changes it, the translation is out of date.
 */
export type Titles = Record<string, { from: string; uz: string }>;

/** The Uzbek title, or the original when there is none or it was written for an older title. */
export function titleOf(titles: Titles, item: { id: string; title: string }): string {
  const entry = titles[item.id];
  return entry && entry.from === item.title ? entry.uz : item.title;
}

/** Title problems are warnings at most: the map still works, it just shows the original title. */
export function checkTitles(file: MapFile, titles: Titles): Issue[] {
  const issues: Issue[] = [];
  const warn = (code: string, at: string, message: string) => issues.push({ severity: "warning", code, at, message });
  const nodes = file.levels.flatMap((l) => l.nodes);
  const items = new Map([...file.levels, ...nodes, ...file.strands].map((x) => [x.id, x.title]));

  for (const [id, entry] of Object.entries(titles)) {
    const title = items.get(id);
    if (title === undefined) warn("title-unknown-id", id, "has an Uzbek title but is not in the map file");
    else if (typeof entry?.uz !== "string" || !entry.uz.trim()) warn("title-empty", id, "Uzbek title is empty");
    else if (entry.from !== title) warn("title-outdated", id, `translated from "${entry.from}", now "${title}"`);
  }
  for (const x of [...file.levels, ...nodes.filter((n) => n.type === "review"), ...file.strands])
    if (!Object.hasOwn(titles, x.id)) warn("title-missing", x.id, `"${x.title}" has no Uzbek title`);
  return issues;
}
