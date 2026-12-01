/**
 * Checks the station lessons (src/content/lessons) and prints every problem. Exit code 1 when there are errors.
 *   npm run validate:lessons
 * Errors: broken test items, unbalanced [ ] marks, wrong Uzbek letters, a lesson id that is not a module on the map.
 * Warnings: English that may use grammar from a later station (docs/daraja-mezoni.md) — read and decide.
 */
import { readFileSync } from "node:fs";
import { english } from "../src/content/lessons/english/index.ts";
import { checkLessons } from "../src/content/lessons/check.ts";

interface MapFile {
  levels: { nodes: { id: string; type: string }[] }[];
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
const errors = issues.filter((i) => i.severity === "error").length;
console.log(`  → ${errors} error · ${issues.length - errors} warning`);
process.exitCode = errors > 0 ? 1 : 0;
