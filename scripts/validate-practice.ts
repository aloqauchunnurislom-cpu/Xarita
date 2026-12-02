/**
 * Checks the conversation pairs, idioms and translation sentences (docs/sifat-mezonlari.md) and prints every problem.
 *   npm run validate:practice
 * Exit code 1 when there are errors. The goal is 0 errors · 0 warnings.
 */
import { readFileSync } from "node:fs";
import { englishConversation } from "../src/content/conversation/english.ts";
import { englishIdioms } from "../src/content/idioms/english.ts";
import { english } from "../src/content/lessons/english/index.ts";
import { checkPractice } from "../src/content/practice/check.ts";
import { englishTranslation } from "../src/content/translation/english.ts";
import { englishWriting } from "../src/content/writing/english.ts";

interface MapFile {
  levels: { nodes: { id: string; type: string }[] }[];
}
const map = JSON.parse(readFileSync("data/xarita_topics.json", "utf8")) as MapFile;
const order = map.levels.flatMap((l) => l.nodes).filter((n) => n.type === "module").map((n) => n.id);

const issues = checkPractice({ conversation: englishConversation, idioms: englishIdioms, translation: englishTranslation, writing: englishWriting, lessons: english, order });
const pairs = englishConversation.reduce((n, s) => n + s.pairs.length, 0);
const idioms = Object.values(englishIdioms).reduce((n, l) => n + l.length, 0);
const sentences = englishTranslation.reduce((n, t) => n + t.toEn.length + t.toUz.length, 0);
console.log(`\nsuhbat: ${pairs} pairs · idiomalar: ${idioms} · tarjima: ${sentences} sentences · yozish: ${englishWriting.length} samples`);
const only = process.argv[2];
for (const severity of ["error", "warning"] as const)
  for (const i of issues.filter((x) => x.severity === severity && (!only || x.at === only)))
    console.log(`  ${severity.toUpperCase().padEnd(8)} ${i.lesson.padEnd(34)} ${i.at.padEnd(8)} ${i.message}`);
const errors = issues.filter((i) => i.severity === "error").length;
const byKind = new Map<string, number>();
for (const i of issues) byKind.set(i.at, (byKind.get(i.at) ?? 0) + 1);
console.log(`  → ${errors} error · ${issues.length - errors} warning   (${[...byKind].map(([k, v]) => `${k}: ${v}`).join(", ")})`);
process.exitCode = errors > 0 ? 1 : 0;
