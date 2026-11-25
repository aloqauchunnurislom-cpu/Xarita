import type { PromptKind, ResourceKind, Subject } from "./types";

/** Major topics are drawn as moons around the level's planet; more than this do not fit. */
export const MAX_MAJOR_TOPICS = 4;
const PROMPT_KINDS: PromptKind[] = ["explain", "practice", "check"];
const SLUG = /^[a-z0-9][a-z0-9-]{0,63}$/;
export const RESOURCE_KINDS: ResourceKind[] = ["website", "dictionary", "video", "book", "exercise"];
const STATUSES = ["draft", "published"];

/**
 * Structural checks for a subject's content. Returns every problem found
 * (empty = valid). Run when the registry loads, so a mistake in a content
 * file stops `npm run dev` / `npm run build` with a readable list instead of
 * rendering a broken map.
 */
export function validateSubject(s: Subject): string[] {
  const errors: string[] = [];
  const at = (path: string, msg: string) => errors.push(`${s.id}${path}: ${msg}`);
  const blank = (v: string | undefined) => !v || !v.trim();

  if (!SLUG.test(s.id)) at("", `id "${s.id}" must be a lowercase URL slug`);
  if (!STATUSES.includes(s.status)) at("", `status must be "draft" or "published"`);
  if (blank(s.title)) at("", "title is empty");
  if (s.levels.length === 0) at("", "has no levels");

  const levelIds = new Set<string>();
  const topicIds = new Set<string>();

  s.levels.forEach((level, li) => {
    const lp = ` › ${level.id || `level[${li}]`}`;
    if (!SLUG.test(level.id)) at(lp, `level id "${level.id}" must be a lowercase URL slug`);
    if (levelIds.has(level.id)) at(lp, "duplicate level id");
    levelIds.add(level.id);
    if (blank(level.code) || blank(level.title)) at(lp, "code or title is empty");
    if (level.topics.length === 0) at(lp, "has no topics");
    if (!STATUSES.includes(level.status)) at(lp, `status must be "draft" or "published"`);

    const major = level.topics.filter((tp) => tp.importance !== "minor").length;
    if (major > MAX_MAJOR_TOPICS) at(lp, `${major} major topics; at most ${MAX_MAJOR_TOPICS} fit as moons — mark the rest importance: "minor"`);

    for (const topic of level.topics) {
      const tp = `${lp} › ${topic.id}`;
      if (!SLUG.test(topic.id)) at(tp, "topic id must be a lowercase URL slug");
      if (topicIds.has(topic.id)) at(tp, "duplicate topic id (ids must be unique in the whole subject)");
      topicIds.add(topic.id);
      if (blank(topic.title)) at(tp, "title is empty");
      if (!STATUSES.includes(topic.status)) at(tp, `status must be "draft" or "published"`);
      if (topic.importance !== undefined && topic.importance !== "major" && topic.importance !== "minor") at(tp, `importance must be "major" or "minor"`);
      if (blank(topic.description)) at(tp, "description is empty");
      if (topic.shouldKnow.length === 0) at(tp, "shouldKnow is empty");
      if (topic.subtopics?.some((st) => blank(st.title))) at(tp, "a subtopic title is empty");

      const kinds = topic.prompts.map((p) => p.kind);
      if (topic.prompts.some((p) => !PROMPT_KINDS.includes(p.kind))) at(tp, "unknown prompt kind");
      for (const k of PROMPT_KINDS) if (!kinds.includes(k)) at(tp, `missing "${k}" prompt`);
      if (new Set(kinds).size !== kinds.length) at(tp, "duplicate prompt kind");
      if (topic.prompts.some((p) => blank(p.text))) at(tp, "a prompt text is empty");

      const urls = new Set<string>();
      for (const r of topic.resources) {
        if (!isHttpsUrl(r.url)) at(tp, `resource "${r.title}" must use an https:// URL`);
        if (!RESOURCE_KINDS.includes(r.kind)) at(tp, `resource "${r.title}" has an unknown kind`);
        if (blank(r.title)) at(tp, "a resource title is empty");
        if (urls.has(r.url)) at(tp, `resource ${r.url} listed twice`);
        urls.add(r.url);
      }
    }
  });

  const cpIds = new Set<string>();
  for (const cp of s.checkpoints) {
    if (cpIds.has(cp.id)) at(` › ${cp.id}`, "duplicate checkpoint id");
    cpIds.add(cp.id);
    if (!SLUG.test(cp.id)) at(` › ${cp.id}`, "checkpoint id must be a lowercase URL slug");
    if (cp.status !== "coming-soon" && cp.status !== "available") at(` › ${cp.id}`, `status must be "coming-soon" or "available"`);
    if (!levelIds.has(cp.afterLevelId)) at(` › ${cp.id}`, `afterLevelId "${cp.afterLevelId}" is not a level of this subject`);
  }
  return errors;
}

/** A well-formed absolute https URL (no credentials) — links are opened by learners. */
export function isHttpsUrl(v: string): boolean {
  try {
    const u = new URL(v);
    return u.protocol === "https:" && !u.username && !u.password && v.length <= 2000;
  } catch {
    return false;
  }
}

/* ---------- Shape checks for untrusted JSON (the admin editor's save request) ---------- */

type Shape = "string" | "string?" | "array" | "array?" | "object";
const isObj = (v: unknown): v is Record<string, unknown> => !!v && typeof v === "object" && !Array.isArray(v);

/** Strict field check: required fields of the right type, no unknown keys, strings ≤ max length. */
function fields(v: unknown, spec: Record<string, Shape>, path: string, errors: string[], max = 20000): v is Record<string, unknown> {
  if (!isObj(v)) {
    errors.push(`${path}: must be an object`);
    return false;
  }
  for (const key of Object.keys(v)) if (!(key in spec)) errors.push(`${path}: unknown field "${key}"`);
  for (const [key, shape] of Object.entries(spec)) {
    const val = v[key];
    const p = `${path}.${key}`;
    if ((shape === "string?" || shape === "array?") && val === undefined) continue;
    if (shape === "string" || shape === "string?") {
      if (typeof val !== "string") errors.push(`${p}: must be text`);
      else if (val.length > max) errors.push(`${p}: longer than ${max} characters`);
    } else if ((shape === "array" || shape === "array?") && !Array.isArray(val)) errors.push(`${p}: must be a list`);
    else if (shape === "object" && !isObj(val)) errors.push(`${p}: must be an object`);
  }
  return true;
}

/**
 * Checks that untrusted JSON has exactly the Subject structure (types, no extra fields, sane sizes),
 * then runs `validateSubject`. Used before the admin editor's data is written to a content file.
 */
export function parseSubject(v: unknown): { subject: Subject | null; errors: string[] } {
  const errors: string[] = [];
  const ok = fields(v, { id: "string", title: "string", description: "string", audience: "string", levels: "array", checkpoints: "array", status: "string" }, "subject", errors);
  if (ok && isObj(v)) {
    const levels = v.levels as unknown[];
    if (levels.length > 50) errors.push("subject: more than 50 levels");
    levels.forEach((l, li) => {
      if (!fields(l, { id: "string", code: "string", title: "string", summary: "string", topics: "array", status: "string" }, `levels[${li}]`, errors)) return;
      const topics = (l as Record<string, unknown>).topics as unknown[];
      if (topics.length > 200) errors.push(`levels[${li}]: more than 200 topics`);
      topics.forEach((tp, ti) => {
        const at = `levels[${li}].topics[${ti}]`;
        if (
          !fields(
            tp,
            { id: "string", title: "string", subtitle: "string?", description: "string", shouldKnow: "array", subtopics: "array?", prompts: "array", resources: "array", importance: "string?", status: "string" },
            at,
            errors,
          )
        )
          return;
        const t = tp as Record<string, unknown>;
        (t.shouldKnow as unknown[]).forEach((x, i) => typeof x !== "string" && errors.push(`${at}.shouldKnow[${i}]: must be text`));
        if (Array.isArray(t.subtopics))
          t.subtopics.forEach((x, i) => fields(x, { title: "string", note: "string?", source: "string?", level: "string?" }, `${at}.subtopics[${i}]`, errors));
        (t.prompts as unknown[]).forEach((x, i) => fields(x, { kind: "string", text: "string" }, `${at}.prompts[${i}]`, errors));
        (t.resources as unknown[]).forEach((x, i) => fields(x, { title: "string", url: "string", kind: "string", note: "string?" }, `${at}.resources[${i}]`, errors));
      });
    });
    (v.checkpoints as unknown[]).forEach((c, i) =>
      fields(c, { id: "string", title: "string", description: "string", afterLevelId: "string", status: "string" }, `checkpoints[${i}]`, errors),
    );
  }
  if (errors.length) return { subject: null, errors };
  const subject = v as Subject;
  const semantic = validateSubject(subject);
  return semantic.length ? { subject: null, errors: semantic } : { subject, errors: [] };
}

/** Throws with every problem of every subject listed. */
export function assertValidSubjects(subjects: Subject[]): void {
  const errors = subjects.flatMap(validateSubject);
  const ids = subjects.map((s) => s.id);
  ids.forEach((id, i) => ids.indexOf(id) !== i && errors.push(`duplicate subject id "${id}"`));
  if (errors.length) {
    throw new Error(`Invalid learning content (src/content/subjects):\n  - ${errors.join("\n  - ")}`);
  }
}
