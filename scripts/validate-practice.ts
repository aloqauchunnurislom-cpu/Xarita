/**
 * Checks the conversation pairs, idioms, translation sentences, writing samples and the theme sentences to learn by heart
 * (docs/sifat-mezonlari.md, docs/daraja-mezoni.md) and prints every problem.
 *   npm run validate:practice
 * Exit code 1 when there are errors. The goal is 0 errors · 0 warnings.
 */
import { existsSync, readFileSync } from "node:fs";
import { englishDifferences } from "../src/content/differences/index.ts";
import { englishConversation } from "../src/content/conversation/english.ts";
import { englishIdioms } from "../src/content/idioms/english.ts";
import { englishPlacement } from "../src/content/placement/english.ts";
import { englishVocabulary } from "../src/content/vocabulary/english.ts";
import { english, englishAllLessons } from "../src/content/lessons/english/index.ts";
import { checkPractice } from "../src/content/practice/check.ts";
import { englishTranslation } from "../src/content/translation/english.ts";
import { englishThemeWork } from "../src/content/themes/english.ts";
import { englishWriting } from "../src/content/writing/english.ts";
import { irregularVerbs } from "../src/content/verbs/english.ts";
import type { WordLists } from "../src/content/practice/vocab.ts";

interface MapFile {
  levels: { nodes: { id: string; type: string }[] }[];
}
const map = JSON.parse(readFileSync("data/xarita_topics.json", "utf8")) as MapFile;
const order = map.levels.flatMap((l) => l.nodes).filter((n) => n.type === "module").map((n) => n.id);

// Cambridge word lists (git-ignored, scripts/build-wordlists.py); without them the vocabulary check is skipped
const WORDS = "manba/tashqi/wordlists.json";
const words = existsSync(WORDS) ? (JSON.parse(readFileSync(WORDS, "utf8")) as WordLists) : undefined;
if (!words) console.log(`(${WORDS} not found: vocabulary check skipped — python3 -I scripts/build-wordlists.py)`);
const irregular: Record<string, string> = {};
for (const v of irregularVerbs)
  for (const f of [...v.v2.split(" / "), ...v.v3.split(" / ")]) irregular[f.trim()] = v.v1;

const issues = checkPractice({ conversation: englishConversation, idioms: englishIdioms, translation: englishTranslation, writing: englishWriting, themes: englishThemeWork, differences: englishDifferences, placement: englishPlacement, vocabulary: englishVocabulary, lessons: english, wordLessons: englishAllLessons, order, words, irregular });
const pairs = englishConversation.reduce((n, s) => n + s.pairs.length, 0);
const idioms = Object.values(englishIdioms).reduce((n, l) => n + l.length, 0);
const sentences = englishTranslation.reduce((n, t) => n + t.toEn.length + t.toUz.length, 0);
const memorize = Object.values(englishThemeWork).reduce((n, w) => n + w.memorize.reduce((k, g) => k + g.items.length, 0), 0);
console.log(`\nsuhbat: ${pairs} pairs · idiomalar: ${idioms} · tarjima: ${sentences} sentences · yozish: ${englishWriting.length} samples · tema: ${memorize} to learn · farqlar: ${englishDifferences.length} (${englishDifferences.reduce((n, f) => n + f.quiz.length, 0)} test items)`);
const only = process.argv[2];
for (const severity of ["error", "warning"] as const)
  for (const i of issues.filter((x) => x.severity === severity && (!only || x.at === only)))
    console.log(`  ${severity.toUpperCase().padEnd(8)} ${i.lesson.padEnd(34)} ${i.at.padEnd(8)} ${i.message}`);
const errors = issues.filter((i) => i.severity === "error").length;
const byKind = new Map<string, number>();
for (const i of issues) byKind.set(i.at, (byKind.get(i.at) ?? 0) + 1);
console.log(`  → ${errors} error · ${issues.length - errors} warning   (${[...byKind].map(([k, v]) => `${k}: ${v}`).join(", ")})`);
process.exitCode = errors > 0 ? 1 : 0;
