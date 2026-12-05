/**
 * Checks the station lessons (src/content/lessons) and prints every problem. Exit code 1 when there are errors.
 *   npm run validate:lessons
 * Also the Diskret tuzilmalar lessons (math mode): structure, [ ] marks, Uzbek letters, every module has a lesson.
 * Errors: broken test items, unbalanced [ ] marks, wrong Uzbek letters, a lesson id that is not a module on the map.
 * Warnings: English that may use grammar from a later station (docs/daraja-mezoni.md) — read and decide.
 */
import { existsSync, readFileSync } from "node:fs";
import { diskret } from "../src/content/lessons/diskret/index.ts";
import { linux } from "../src/content/lessons/linux/index.ts";
import { english } from "../src/content/lessons/english/index.ts";
import { checkLessons, checkMathLessons, checkReading, checkReviews, checkThemes, checkVerbs, type ReadingPlace } from "../src/content/lessons/check.ts";
import { baseForms, levelWords, wordsAbove, type WordLists } from "../src/content/practice/vocab.ts";
import { englishReviews } from "../src/content/lessons/english/reviews.ts";
import { englishThemeWork } from "../src/content/themes/english.ts";
import { irregularVerbs, verbSentences } from "../src/content/verbs/english.ts";
import { englishReading } from "../src/content/reading/english.ts";

interface MapFile {
  levels: { id: string; title: string; nodes: { id: string; type: string; anchor?: number[]; satellites?: number[]; covers?: number[] }[] }[];
}

const map = JSON.parse(readFileSync("data/xarita_topics.json", "utf8")) as MapFile;
const nodes = map.levels.flatMap((l) => l.nodes);
const order = nodes.filter((n) => n.type === "module").map((n) => n.id);
const reviews = nodes.filter((n) => n.type === "review").map((n) => n.id);

const issues = checkLessons(english, order, reviews);
const ids = Object.keys(english);
const count = (k: "quiz" | "rules") => ids.reduce((n, id) => n + english[id][k].length, 0);
console.log(`\nsrc/content/lessons/english: ${ids.length} lessons · ${count("rules")} rules · ${count("quiz")} test questions`);
for (const severity of ["error", "warning"] as const)
  for (const i of issues.filter((x) => x.severity === severity)) console.log(`  ${severity.toUpperCase().padEnd(8)} ${i.lesson.padEnd(6)} ${i.at.padEnd(22)} ${i.message}`);
let errors = issues.filter((i) => i.severity === "error").length;
console.log(`  → ${errors} error · ${issues.length - errors} warning`);

// own tests of review stations (plan B18): the stations a review covers = the modules that teach its topics
const homeOf = (topic: number) => nodes.find((n) => n.type === "module" && [...(n.anchor ?? []), ...(n.satellites ?? [])].includes(topic))?.id;
const covers = Object.fromEntries(
  nodes.filter((n) => n.type === "review").map((n) => [n.id, [...new Set((n.covers ?? []).map(homeOf).filter((x): x is string => Boolean(x)))]]),
);
const reviewIssues = checkReviews(englishReviews, english, covers, order);
console.log(`\nsrc/content/lessons/english/reviews.ts: ${Object.keys(englishReviews).length} / ${Object.keys(covers).length} reviews have their own test`);
for (const severity of ["error", "warning"] as const)
  for (const i of reviewIssues.filter((x) => x.severity === severity)) console.log(`  ${severity.toUpperCase().padEnd(8)} ${i.lesson.padEnd(6)} ${i.at.padEnd(8)} ${i.message}`);
const reviewErrors = reviewIssues.filter((i) => i.severity === "error").length;
console.log(`  → ${reviewErrors} error · ${reviewIssues.length - reviewErrors} warning`);
errors += reviewErrors;

// reading texts (docs/daraja-mezoni.md §3): the norms follow the line of the station, the word level its CEFR name
// ("A1 · 1-qism" → A1)
const titles = JSON.parse(readFileSync("data/xarita_titles.uz.json", "utf8")) as Record<string, unknown>;
const placeOf = (nodeId: string): ReadingPlace | undefined => {
  const line = map.levels.findIndex((l) => l.nodes.some((n) => n.id === nodeId));
  if (line === -1) return undefined;
  const t = titles[map.levels[line].id];
  const title = (typeof t === "string" ? t : typeof t === "object" && t && "uz" in t ? String((t as { uz: unknown }).uz) : "") || map.levels[line].title || "";
  const level = /\b(A1|A2|B1)\b/.exec(title)?.[1] as ReadingPlace["level"] | undefined;
  return level ? { line, level } : undefined;
};
// Cambridge word lists (git-ignored, scripts/build-wordlists.py): without them the word level of the texts is not checked
const WORDS = "manba/tashqi/wordlists.json";
const lists = existsSync(WORDS) ? (JSON.parse(readFileSync(WORDS, "utf8")) as WordLists) : undefined;
const irregular: Record<string, string> = {};
for (const v of irregularVerbs) for (const f of [...v.v2.split(" / "), ...v.v3.split(" / ")]) irregular[f.trim()] = v.v1;
let above: ((s: string, level: ReadingPlace["level"]) => string[]) | undefined;
if (lists) {
  const lessonText: Record<"A1" | "A2" | "B1", string[]> = { A1: [], A2: [], B1: [] };
  for (const [id, l] of Object.entries(english)) {
    const t = lessonText[id.slice(0, 2) as "A1" | "A2" | "B1"];
    if (!t) continue;
    l.examples.forEach((g) => g.items.forEach((x) => t.push(x.en.replace(/\[|\]/g, ""))));
    l.rules.forEach((r) => r.examples?.forEach((x) => t.push(x.en.replace(/\[|\]/g, ""))));
  }
  const known = levelWords(lists, lessonText);
  above = (s, level) => wordsAbove(s, level, known, irregular);
} else console.log(`\n(${WORDS} not found: the word level of the reading texts is not checked)`);
const readingIssues = checkReading(englishReading, order, placeOf, above, (w) => baseForms(w, irregular));
console.log(`\nsrc/content/reading/english.ts: ${englishReading.length} texts · ${englishReading.reduce((n, r) => n + r.questions.length, 0)} questions`);
for (const severity of ["error", "warning"] as const)
  for (const i of readingIssues.filter((x) => x.severity === severity)) console.log(`  ${severity.toUpperCase().padEnd(8)} ${i.lesson.padEnd(22)} ${i.at.padEnd(18)} ${i.message}`);
const readingErrors = readingIssues.filter((i) => i.severity === "error").length;
console.log(`  → ${readingErrors} error · ${readingIssues.length - readingErrors} warning`);
errors += readingErrors;

// irregular verbs (plan §4 N)
const verbIssues = checkVerbs(irregularVerbs, verbSentences);
console.log(`\nsrc/content/verbs/english.ts: ${irregularVerbs.length} verbs · ${verbSentences.length} sentences`);
for (const i of verbIssues) console.log(`  ${i.severity.toUpperCase().padEnd(8)} ${i.lesson.padEnd(12)} ${i.at.padEnd(8)} ${i.message}`);
console.log(`  → ${verbIssues.length} error`);
errors += verbIssues.length;

// thematic topics (plan §4 W)
const themes = JSON.parse(readFileSync("data/xarita_themes.json", "utf8")) as { themes: { id: string }[] };
const themeIssues = checkThemes(englishThemeWork, themes.themes.map((th) => th.id));
console.log(`\nsrc/content/themes/english.ts: ${Object.keys(englishThemeWork).length} theme workbooks`);
for (const i of themeIssues) console.log(`  ${i.severity.toUpperCase().padEnd(8)} ${i.lesson.padEnd(18)} ${i.at.padEnd(20)} ${i.message}`);
const themeErrors = themeIssues.filter((i) => i.severity === "error").length;
console.log(`  → ${themeErrors} error · ${themeIssues.length - themeErrors} warning`);
errors += themeErrors;

// Diskret tuzilmalar (math mode, 2026-12-02): every module station has a lesson, items and marks are sound
const dmap = JSON.parse(readFileSync("data/diskret_topics.json", "utf8")) as MapFile;
const dnodes = dmap.levels.flatMap((l) => l.nodes);
const mathIssues = checkMathLessons(
  diskret,
  dnodes.filter((n) => n.type === "module").map((n) => n.id),
  dnodes.filter((n) => n.type === "review").map((n) => n.id),
);
const dids = Object.keys(diskret);
console.log(`\nsrc/content/lessons/diskret: ${dids.length} lessons · ${dids.reduce((n, id) => n + diskret[id].quiz.length, 0)} test questions · ${dids.reduce((n, id) => n + (diskret[id].practice?.solve?.length ?? 0), 0)} problems`);
for (const severity of ["error", "warning"] as const)
  for (const i of mathIssues.filter((x) => x.severity === severity)) console.log(`  ${severity.toUpperCase().padEnd(8)} ${i.lesson.padEnd(6)} ${i.at.padEnd(26)} ${i.message}`);
const mathErrors = mathIssues.filter((i) => i.severity === "error").length;
console.log(`  → ${mathErrors} error · ${mathIssues.length - mathErrors} warning`);
errors += mathErrors;

// Linux (tech mode, 2026-12-05): the same checks; \[ \] are plain brackets there
const lmap = JSON.parse(readFileSync("data/linux_topics.json", "utf8")) as MapFile;
const lnodes = lmap.levels.flatMap((l) => l.nodes);
const techIssues = checkMathLessons(
  linux,
  lnodes.filter((n) => n.type === "module").map((n) => n.id),
  lnodes.filter((n) => n.type === "review").map((n) => n.id),
  "tech",
);
const lids = Object.keys(linux);
console.log(`\nsrc/content/lessons/linux: ${lids.length} lessons · ${lids.reduce((n, id) => n + linux[id].quiz.length, 0)} test questions · ${lids.reduce((n, id) => n + (linux[id].practice?.solve?.length ?? 0), 0)} questions with answers`);
for (const severity of ["error", "warning"] as const)
  for (const i of techIssues.filter((x) => x.severity === severity)) console.log(`  ${severity.toUpperCase().padEnd(8)} ${i.lesson.padEnd(6)} ${i.at.padEnd(26)} ${i.message}`);
const techErrors = techIssues.filter((i) => i.severity === "error").length;
console.log(`  → ${techErrors} error · ${techIssues.length - techErrors} warning`);
errors += techErrors;
process.exitCode = errors > 0 ? 1 : 0;
