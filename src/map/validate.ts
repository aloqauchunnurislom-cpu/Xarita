import { ancestors, impliedPrerequisites } from "./graph.ts";
import type { Issue, MapFile, MapNode, Severity } from "./types.ts";

/**
 * Checks a map file. It never changes or repairs the data.
 *   error   — the map cannot be trusted; `load.ts` refuses the file
 *   warning — loads fine, but the learning order probably needs a decision
 *   info    — worth knowing, nothing to fix
 * `file` is set only when there are no errors.
 */
export function validateMap(input: unknown): { file?: MapFile; issues: Issue[] } {
  const issues: Issue[] = [];
  const report = (severity: Severity, code: string, at: string, message: string) =>
    issues.push({ severity, code, at, message });

  // 1. Shape. The later checks read fields freely, so they run only on a well-formed file.
  checkShape(input, (at, message) => report("error", "shape", at, message), (at, message) => report("warning", "unknown-field", at, message));
  if (issues.some((i) => i.severity === "error")) return { issues };
  const file = input as MapFile;

  checkReferences(file, report);
  // 2. Learning-order checks walk the graph, so ids and edges must be sound first.
  if (!issues.some((i) => i.severity === "error")) checkOrder(file, report);
  return issues.some((i) => i.severity === "error") ? { issues } : { file, issues };
}

type Report = (severity: Severity, code: string, at: string, message: string) => void;

// ── Shape ────────────────────────────────────────────────────────────────────

const STATUSES = ["official", "estimated", "disputed", "parked"];
/** Node ids go into URLs. */
const ID = /^[A-Za-z0-9][A-Za-z0-9-]*$/;

function checkShape(input: unknown, bad: (at: string, msg: string) => void, unknownField: (at: string, msg: string) => void) {
  const isObj = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);
  const text = (v: unknown) => typeof v === "string" && v.trim() !== "";
  const topicIds = (v: unknown) => Array.isArray(v) && v.every((x) => Number.isInteger(x));
  const strings = (v: unknown) => Array.isArray(v) && v.every(text);
  /** A field this code does not know would be silently ignored on the site: say so. */
  const only = (at: string, o: Record<string, unknown>, known: string[]) => {
    for (const k of Object.keys(o)) if (!known.includes(k)) unknownField(at, `field "${k}" is not used by the map`);
  };

  if (!isObj(input)) return bad("file", "must be a JSON object");
  only("file", input, ["meta", "strands", "topics", "levels", "parked"]);
  if (!isObj(input.meta)) bad("meta", "must be an object");
  if (input.parked !== undefined && !topicIds(input.parked)) bad("parked", "must be a list of topic numbers");

  if (!isObj(input.topics)) bad("topics", "must be an object");
  else
    for (const [id, tp] of Object.entries(input.topics)) {
      const at = `topic ${id}`;
      if (!/^[1-9]\d*$/.test(id)) bad(at, "topic id must be a positive whole number");
      if (!isObj(tp)) {
        bad(at, "must be an object");
        continue;
      }
      only(at, tp, ["name", "cefr", "status", "note", "placed_at", "syntax"]);
      if (!text(tp.name)) bad(at, "name is missing");
      if (!text(tp.cefr)) bad(at, "cefr is missing");
      if (!STATUSES.includes(tp.status as string)) bad(at, `status must be one of: ${STATUSES.join(", ")}`);
      for (const k of ["note", "placed_at", "syntax"]) if (tp[k] !== undefined && !text(tp[k])) bad(at, `${k} must be non-empty text`);
    }

  if (!Array.isArray(input.strands)) bad("strands", "must be a list");
  else
    input.strands.forEach((s: unknown, i) => {
      const at = `strand ${isObj(s) ? s.id : i}`;
      if (!isObj(s)) return bad(at, "must be an object");
      only(at, s, ["id", "title", "starts_at", "runs_through"]);
      for (const k of ["id", "title", "starts_at", "runs_through"]) if (!text(s[k])) bad(at, `${k} is missing`);
    });

  if (!Array.isArray(input.levels) || input.levels.length === 0) return bad("levels", "must be a non-empty list");
  input.levels.forEach((l: unknown, i) => {
    const lat = `level ${isObj(l) ? l.id : i}`;
    if (!isObj(l)) return bad(lat, "must be an object");
    only(lat, l, ["id", "title", "nodes"]);
    if (!text(l.id) || !ID.test(l.id as string)) bad(lat, "id must be letters, digits and dashes");
    if (!text(l.title)) bad(lat, "title is missing");
    if (!Array.isArray(l.nodes) || l.nodes.length === 0) return bad(lat, "nodes must be a non-empty list");
    l.nodes.forEach((n: unknown, j) => {
      const at = isObj(n) ? String(n.id) : `${lat} node ${j}`;
      if (!isObj(n)) return bad(at, "must be an object");
      if (!text(n.id) || !ID.test(n.id as string)) bad(at, "id must be letters, digits and dashes");
      if (!text(n.title)) bad(at, "title is missing");
      if (!strings(n.prerequisites)) bad(at, "prerequisites must be a list of node ids");
      if (n.strands !== undefined && !strings(n.strands)) bad(at, "strands must be a list of strand ids");
      const base = ["id", "type", "title", "prerequisites", "strands"];
      if (n.type === "module") {
        only(at, n, [...base, "anchor", "satellites"]);
        if (!topicIds(n.anchor) || (n.anchor as number[]).length === 0) bad(at, "anchor must list at least one topic number");
        if (!topicIds(n.satellites)) bad(at, "satellites must be a list of topic numbers");
      } else if (n.type === "review") {
        only(at, n, [...base, "covers", "practice"]);
        if (n.practice !== undefined && typeof n.practice !== "boolean") bad(at, "practice must be true or false");
        if (!topicIds(n.covers) || (n.covers as number[]).length === 0) bad(at, "covers must list at least one topic number");
      } else bad(at, `type must be "module" or "review"`);
    });
  });
}

// ── References: ids, placements, edges ───────────────────────────────────────

const taught = (n: MapNode) => (n.type === "module" ? [...n.anchor, ...n.satellites] : []);
const mentioned = (n: MapNode) => (n.type === "module" ? taught(n) : n.covers);

function duplicates<T>(list: T[]): T[] {
  return [...new Set(list.filter((x, i) => list.indexOf(x) !== i))];
}

function checkReferences(file: MapFile, report: Report) {
  const all = file.levels.flatMap((l) => l.nodes);
  const nodes = new Map(all.map((n) => [n.id, n]));
  const levelIds = file.levels.map((l) => l.id);

  for (const id of duplicates(levelIds)) report("error", "duplicate-id", id, "level id is used twice");
  for (const id of duplicates(all.map((n) => n.id))) report("error", "duplicate-id", id, "node id is used twice");
  for (const id of duplicates(file.strands.map((s) => s.id))) report("error", "duplicate-id", id, "strand id is used twice");

  const placements = new Map<number, string[]>();
  const covered = new Map<number, string[]>();
  const push = (m: Map<number, string[]>, k: number, v: string) => m.set(k, [...(m.get(k) ?? []), v]);

  for (const n of all) {
    for (const t of mentioned(n)) {
      const topic = file.topics[t];
      if (!topic) report("error", "unknown-topic", n.id, `topic ${t} does not exist`);
      else if (topic.status === "parked") report("error", "parked-on-map", n.id, `topic ${t} "${topic.name}" is parked but used here`);
    }
    for (const t of taught(n)) push(placements, t, n.id);
    if (n.type === "review") {
      for (const t of n.covers) push(covered, t, n.id);
      for (const t of duplicates(n.covers)) report("error", "duplicate-placement", n.id, `covers topic ${t} twice`);
    }

    for (const p of n.prerequisites) if (!nodes.has(p)) report("error", "missing-prerequisite", n.id, `prerequisite "${p}" does not exist`);
    for (const p of duplicates(n.prerequisites)) report("error", "duplicate-prerequisite", n.id, `"${p}" is listed twice`);
    if (ancestors(nodes, n.id).has(n.id)) report("error", "cycle", n.id, "depends on itself through its prerequisites");
    for (const s of n.strands ?? []) if (!file.strands.some((x) => x.id === s)) report("error", "unknown-strand", n.id, `strand "${s}" does not exist`);
  }

  for (const [t, where] of placements)
    if (where.length > 1) report("error", "duplicate-placement", `topic ${t}`, `taught in ${where.join(" and ")}; a topic belongs to one module`);

  for (const [id, topic] of Object.entries(file.topics)) {
    const t = Number(id);
    if (topic.status === "parked" || placements.has(t)) continue;
    const reviews = covered.get(t);
    if (reviews) report("warning", "only-in-review", `topic ${t}`, `"${topic.name}" is taught in no module, only covered by ${reviews.join(", ")}`);
    else report("error", "unplaced-topic", `topic ${t}`, `"${topic.name}" is not parked but appears nowhere`);
  }

  // `parked` repeats the topic statuses, so the two can drift apart.
  if (file.parked) {
    const byStatus = Object.keys(file.topics).map(Number).filter((t) => file.topics[t].status === "parked");
    for (const t of byStatus) if (!file.parked.includes(t)) report("error", "parked-list", `topic ${t}`, "status is parked but it is not in the parked list");
    for (const t of file.parked) if (!byStatus.includes(t)) report("error", "parked-list", `topic ${t}`, "is in the parked list but its status is not parked");
  }

  for (const s of file.strands) {
    const start = file.levels.findIndex((l) => l.nodes.some((n) => n.id === s.starts_at));
    const end = levelIds.indexOf(s.runs_through);
    if (start < 0) report("error", "strand-range", s.id, `starts_at "${s.starts_at}" is not a node`);
    if (end < 0) report("error", "strand-range", s.id, `runs_through "${s.runs_through}" is not a level`);
    if (start >= 0 && end >= 0 && end < start) report("error", "strand-range", s.id, "ends before it starts");
  }
}

// ── Learning order ───────────────────────────────────────────────────────────

function checkOrder(file: MapFile, report: Report) {
  const all = file.levels.flatMap((l) => l.nodes);
  const nodes = new Map(all.map((n) => [n.id, n]));
  const position = new Map(all.map((n, i) => [n.id, i]));
  const before = new Map(all.map((n) => [n.id, ancestors(nodes, n.id)]));
  const reviewed = new Set(all.flatMap((n) => (n.type === "review" ? n.covers : [])));
  const name = (t: number) => `${t} "${file.topics[t].name}"`;

  /** A level's last review closes the level: it should need the whole level, and the next level should need it. */
  const finals = file.levels.map((l) => l.nodes.filter((n) => n.type === "review").at(-1));

  file.levels.forEach((level, i) => {
    const final = finals[i];
    if (!final) report("info", "no-final-review", level.id, "level has no review node");
    for (const n of level.nodes) {
      if (final && n !== final && !before.get(final.id)!.has(n.id))
        report("warning", "skippable", n.id, `final review ${final.id} can be reached without it`);
      const gate = i > 0 ? finals[i - 1] : undefined;
      if (gate && !before.get(n.id)!.has(gate.id))
        report("warning", "opens-early", n.id, `can be opened before ${gate.id}, the final review of ${file.levels[i - 1].id}`);
    }

    // Level titles that begin with a CEFR code ("A2 …") are compared with the topics taught there.
    const cefr = level.title.match(/^[ABC][12]\b/)?.[0];
    if (cefr)
      for (const t of level.nodes.flatMap(taught)) {
        const topic = file.topics[t];
        if (topic.cefr === cefr) continue;
        if (!topic.placed_at) report("warning", "cefr-mismatch", `topic ${t}`, `"${topic.name}" is ${topic.cefr}, taught in ${level.id} (${cefr}), and has no placed_at`);
        else if (topic.placed_at !== cefr) report("warning", "cefr-mismatch", `topic ${t}`, `placed_at ${topic.placed_at} but taught in ${level.id} (${cefr})`);
      }

    // Gaps in numbering within a level, e.g. L3-M3 → L3-M18.
    for (const kind of ["M", "R"]) {
      const nums = level.nodes.map((n) => Number(n.id.match(new RegExp(`-${kind}(\\d+)$`))?.[1])).filter((x) => x > 0).sort((a, b) => a - b);
      nums.forEach((x, k) => {
        if (k > 0 && x > nums[k - 1] + 1) report("info", "id-gap", level.id, `${kind} numbers jump from ${kind}${nums[k - 1]} to ${kind}${x}`);
      });
    }
  });

  for (const n of all) {
    const prior = before.get(n.id)!;
    for (const p of n.prerequisites) {
      if (position.get(p)! > position.get(n.id)!) report("warning", "file-order", n.id, `is listed before its prerequisite ${p}`);
    }
    for (const [p, via] of impliedPrerequisites(nodes, n.id)) report("info", "implied-edge", n.id, `prerequisite ${p} is already implied by ${via.join(", ")}`);
    if (n.type === "module") {
      if (n.anchor.length > 1) report("info", "several-anchors", n.id, `has ${n.anchor.length} anchor topics: ${n.anchor.map(name).join(", ")}`);
      const missed = n.anchor.filter((t) => !reviewed.has(t));
      if (missed.length > 0) report("info", "never-reviewed", n.id, `anchor in no review: ${missed.map(name).join(", ")}`);
    } else {
      for (const t of n.covers) {
        const home = all.find((m) => taught(m).includes(t));
        if (home && !prior.has(home.id)) report("warning", "covers-unlearned", n.id, `covers topic ${name(t)}, but ${home.id} is not required before it`);
      }
    }
  }

  const roots = all.filter((n) => n.prerequisites.length === 0);
  if (roots.length > 1) report("info", "several-starts", "levels", `nodes without prerequisites: ${roots.map((n) => n.id).join(", ")}`);

  // Book references are unverified and must never reach a page.
  const shown: [string, string | undefined][] = [
    ...all.map((n): [string, string] => [n.id, n.title]),
    ...Object.entries(file.topics).flatMap(([id, t]): [string, string | undefined][] => [[`topic ${id}`, t.name], [`topic ${id}`, t.note]]),
    ...file.strands.map((s): [string, string] => [s.id, s.title]),
  ];
  for (const [at, s] of shown)
    if (s && /\bunits?\s*\d|\bpp?\.\s*\d|\bpages?\s*\d|\bmurphy\b/i.test(s)) report("warning", "book-reference", at, `looks like a book reference: "${s}"`);
}
