/**
 * Checks map files and prints every problem. Exit code 1 when there are errors.
 *   npm run validate:map                  every data/*_topics.json
 *   npm run validate:map -- path/to.json  one file
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { validateMap } from "../src/map/validate.ts";
import { checkTitles } from "../src/map/titles.ts";
import type { Severity } from "../src/map/types.ts";

/** JSON.parse silently keeps the last of two equal keys, which would hide a topic id used twice. */
function duplicateKeys(json: string): string[] {
  const found: string[] = [];
  const open: (Set<string> | null)[] = []; // one entry per open { or [ (null for lists)
  for (const m of json.matchAll(/"((?:[^"\\]|\\.)*)"(\s*:)?|[{}[\]]/g)) {
    if (m[0] === "{") open.push(new Set());
    else if (m[0] === "[") open.push(null);
    else if (m[0] === "}" || m[0] === "]") open.pop();
    else if (m[2]) {
      const keys = open.at(-1);
      if (keys?.has(m[1])) found.push(m[1]);
      keys?.add(m[1]);
    }
  }
  return found;
}

const args = process.argv.slice(2);
const files = args.length > 0 ? args : readdirSync("data").filter((f) => f.endsWith("_topics.json")).map((f) => join("data", f));
let failed = files.length === 0;
if (failed) console.error("No map files found.");

for (const path of files) {
  console.log(`\n${path}`);
  const json = readFileSync(path, "utf8");
  let data: unknown;
  try {
    data = JSON.parse(json);
  } catch (e) {
    console.log(`  ERROR    not valid JSON: ${(e as Error).message}`);
    failed = true;
    continue;
  }
  const { file, issues } = validateMap(data);
  for (const key of duplicateKeys(json)) issues.unshift({ severity: "error", code: "duplicate-key", at: "file", message: `JSON key "${key}" appears twice in one object` });

  // The Uzbek titles live next to the map file: x_topics.json → x_titles.uz.json
  const titlesPath = path.replace(/_topics\.json$/, "_titles.uz.json");
  if (file && titlesPath !== path && existsSync(titlesPath)) {
    try {
      const titles = JSON.parse(readFileSync(titlesPath, "utf8"));
      issues.push(...checkTitles(file, titles));
      console.log(`  ${titlesPath}: ${Object.keys(titles).length} Uzbek titles`);
    } catch (e) {
      issues.unshift({ severity: "error", code: "titles-file", at: "titles", message: `cannot read ${titlesPath}: ${(e as Error).message}` });
    }
  }

  if (file) {
    const nodes = file.levels.flatMap((l) => l.nodes);
    const parked = Object.values(file.topics).filter((t) => t.status === "parked").length;
    const total = Object.keys(file.topics).length;
    console.log(
      `  ${file.levels.length} levels · ${nodes.filter((n) => n.type === "module").length} modules · ${nodes.filter((n) => n.type === "review").length} reviews · ` +
        `${nodes.reduce((sum, n) => sum + n.prerequisites.length, 0)} edges · ${total - parked} active topics · ${parked} parked · ${file.strands.length} strands`,
    );
  }
  const severities: Severity[] = ["error", "warning", "info"];
  for (const severity of severities)
    for (const i of issues.filter((x) => x.severity === severity))
      console.log(`  ${severity.toUpperCase().padEnd(8)} ${i.code.padEnd(21)} ${i.at.padEnd(9)} ${i.message}`);
  console.log(`  → ${severities.map((s) => `${issues.filter((i) => i.severity === s).length} ${s}`).join(" · ")}`);
  if (issues.some((i) => i.severity === "error")) failed = true;
}
process.exitCode = failed ? 1 : 0;
