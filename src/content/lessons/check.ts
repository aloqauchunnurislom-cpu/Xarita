import type { StationLesson } from "./types.ts";

/**
 * Checks of the station lessons for `npm run validate:lessons` (plan docs/reja.md, K5). Errors break the page or the
 * test; warnings are sentences that may use grammar a learner meets only at a later station (docs/daraja-mezoni.md,
 * criterion 1) — read them, fix the sentence or keep it as a deliberate ready-made phrase.
 */
export interface LessonIssue {
  severity: "error" | "warning";
  lesson: string;
  at: string;
  message: string;
}

/** A form that belongs to station `from` (graph node id); `from: null` = not taught on these lines at all. */
interface LevelRule {
  from: string | null;
  what: string;
  re: RegExp;
}

const ING_WORDS = "interesting|boring|amazing|exciting|morning|evening|something|nothing|everything|thing|spring|king|ring|building|swimming pool";
const EST_WORDS = "rest|west|test|nest|forest|guest|best friend";

/** Forms by the station that teaches them (learning order of data/xarita_topics.json). */
export const LEVEL_RULES: LevelRule[] = [
  { from: "A1-05", what: "my / your / his… (A1-05)", re: /\b(my|your|his|her|its|our|their)\b/i },
  { from: "A1-06", what: "this / that / these / those (A1-06)", re: /\b(this|that|these|those)\b/i },
  { from: "A1-07", what: "’s possessive (A1-07)", re: /\b(?!(?:it|he|she|that|what|where|who|there|here|let|how)'s\b)\w+'s\b(?! got\b)/i },
  { from: "A1-08", what: "mine / yours… (A1-08)", re: /\b(mine|yours|hers|ours|theirs)\b/i },
  { from: "A1-09", what: "there is / are (A1-09)", re: /\b(there (is|are|isn't|aren't|'s)|(is|are) there)\b/i },
  { from: "A1-12", what: "have got (A1-12)", re: /\b(have|has|haven't|hasn't|'ve|'s) got\b/i },
  { from: "A1-13", what: "imperative Don't / Let's (A1-13)", re: /(^|[.!?]\s+)Don't\b|\blet's\b/i },
  { from: "A1-14", what: "can (A1-14)", re: /\b(can|can't|cannot)\b/i },
  { from: "A1-37", what: "would like / 'd like (A1-37)", re: /\b(would|wouldn't)\b|'d like\b/i },
  { from: "A1-16", what: "some / any (A1-16)", re: /\b(some|any)\b/i },
  { from: "A1-17", what: "much / many / a lot of / how many (A1-17)", re: /\b(a lot of|many|much)\b/i },
  { from: "A1-20", what: "always / never… (A1-20)", re: /\b(always|usually|often|sometimes|never)\b/i },
  { from: "A1-21", what: "doesn't / does (A1-21)", re: /\b(doesn't|does)\b/i },
  // a sentence-initial Don't is an imperative (A1-13); don't inside a sentence is the Present Simple negative
  { from: "A1-21", what: "don't in a statement (A1-21)", re: /(?<!^|[.!?—]\s?)\bdon't\b/i },
  { from: "A1-22", what: "Do / Does …? (A1-22)", re: /(^|[.!?—]\s*)(Do|Does)\s+(I|you|he|she|it|we|they|your|my|the|[A-Z][a-z]+)\b/ },
  { from: "A1-23", what: "wh-question with do / does (A1-23)", re: /\b(what|where|when|who|why|how)\b[^.!?]*\b(do|does)\b/i },
  { from: "A1-24", what: "me / him / us / them (A1-24)", re: /\b(me|him|us|them)\b/i },
  { from: "A1-25", what: "but / or (A1-25)", re: /\b(but|or)\b/i },
  { from: "A1-26", what: "because / so (A1-26)", re: /\bbecause\b|,\s*so\b/i },
  { from: "A1-28", what: "am / is / are + -ing (A1-28)", re: new RegExp(`\\b(am|is|are|'m|'s|'re|isn't|aren't)\\s+(not\\s+)?(?!(?:${ING_WORDS})\\b)\\w+ing\\b`, "i") },
  { from: "A1-29", what: "was / were (A1-29)", re: /\b(was|were|wasn't|weren't)\b/i },
  { from: "A1-38", what: "could / couldn't (A1-38)", re: /\b(could|couldn't)\b/i },
  { from: "A1-30", what: "irregular past (A1-30)", re: /\b(went|saw|ate|bought|came|had|made|took|gave)\b/i },
  { from: "A1-31", what: "did / didn't (A1-31)", re: /\b(did|didn't)\b/i },
  { from: "A1-32", what: "comparative than (A1-32)", re: /\bthan\b/i },
  { from: "A1-33", what: "superlative (A1-33)", re: new RegExp(`\\bthe (best|worst|most|(?!(?:${EST_WORDS})\\b)\\w+est)\\b`, "i") },
  { from: "A1-34", what: "going to + verb (A1-34)", re: /\bgoing to (?!(the|a|an|school|work|bed|my|your|his|her|our|their|[A-Z]\w*)\b)/i },
  { from: "A1-35", what: "like / love / hate + -ing (A1-35)", re: new RegExp(`\\b(like|likes|love|loves|hate|hates)\\s+(?!(?:${ING_WORDS})\\b)\\w+ing\\b`, "i") },
  // A2 (2026-12-01: the A2 line has its own stations, so these forms belong to them)
  { from: "A2-03", what: "was / were + -ing (A2-03)", re: new RegExp(`\\b(was|were|wasn't|weren't)\\s+(not\\s+)?(?!(?:${ING_WORDS})\\b)\\w+ing\\b`, "i") },
  { from: "A2-11", what: "will / 'll (A2-11)", re: /\b(will|won't)\b|'ll\b/i },
  { from: "A2-15", what: "Present Perfect (A2-15)", re: /\b(have|has|'ve|haven't|hasn't)\s+(ever\s+|never\s+|just\s+|already\s+)?(been|seen|done|gone|eaten|visited|lived|worked|finished|played|written|met|tried|made|lost|bought)\b/i },
  { from: "A2-24", what: "have to (A2-24)", re: /\b(have to|has to|had to)\b/i },
  { from: "A2-25", what: "must (A2-25)", re: /\b(must|mustn't)\b/i },
  { from: "A2-26", what: "should (A2-26)", re: /\b(should|shouldn't)\b/i },
  // case-sensitive: the month May is not the verb
  { from: "A2-28", what: "may / might (A2-28)", re: /\b(might|mightn't)\b|\bmay\b/ },
  { from: "A2-32", what: "used to (A2-32)", re: /\bused to\b/i },
];

const OKINA = /[oOgG]['‘’`´](?=[a-zA-Zʻ])/;
const ASCII_TUTUQ = /[a-zA-Zʻ]['’`´](?!(s|t|re|ve|ll|m|d|clock)\b)[a-zA-Zʻ]/;

const norm = (s: string) =>
  s
    .toLowerCase()
    .replace(/[’‘`]/g, "'")
    .replace(/\([^)]*\)/g, " ")
    .replace(/[^a-z0-9' ]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

/** All lessons; `order` = module node ids in learning order (file order of the map). */
export function checkLessons(lessons: Record<string, StationLesson>, order: string[], reviews: string[] = []): LessonIssue[] {
  const issues: LessonIssue[] = [];
  const pos = (id: string | null) => (id === null ? Infinity : order.indexOf(id) === -1 ? Infinity : order.indexOf(id));

  for (const [id, l] of Object.entries(lessons)) {
    const err = (at: string, message: string) => issues.push({ severity: "error", lesson: id, at, message });
    const warn = (at: string, message: string) => issues.push({ severity: "warning", lesson: id, at, message });
    if (reviews.includes(id)) err("id", "a review station gets its test from its stations — no lesson of its own");
    else if (!order.includes(id)) err("id", "no module station with this id on the map");

    // [highlight] marks must be closed; titles are not marked
    const marked: [string, string][] = [];
    l.rules.forEach((r, i) => {
      marked.push([`qoida ${i + 1} text`, r.text]);
      if (r.warn) marked.push([`qoida ${i + 1} warn`, r.warn]);
      if (r.tip) marked.push([`qoida ${i + 1} tip`, r.tip]);
      r.examples?.forEach((e, j) => marked.push([`qoida ${i + 1} misol ${j + 1}`, e.en]));
      r.switcher?.options.forEach((o, j) => marked.push([`qoida ${i + 1} tanlov ${j + 1}`, o.en]));
      if (/[[\]]/.test(r.title + (r.titleEn ?? ""))) err(`qoida ${i + 1} title`, "[ ] in a title is shown as is");
    });
    l.examples.forEach((g) => g.items.forEach((e, j) => marked.push([`misollar ${g.id} ${j + 1}`, e.en])));
    for (const [at, s] of marked) {
      const open = (s.match(/\[/g) ?? []).length;
      if (open !== (s.match(/]/g) ?? []).length || /\[[^\]]*\[/.test(s)) err(at, `unbalanced [ ]: "${s}"`);
    }

    l.quiz.forEach((q, i) => {
      const at = `q ${i + 1}`;
      const gaps = q.prompt.split("___").length - 1;
      if (q.answer < 0 || q.answer >= q.options.length) err(at, `answer ${q.answer} is not an option`);
      if (new Set(q.options.map(norm)).size !== q.options.length) err(at, `two options are the same: ${q.options.join(" | ")}`);
      if (!q.explain.trim()) err(at, "no explanation");
      if (gaps === 0 && !q.prompt.trim().endsWith("?")) err(at, `no ___ gap and not a question: "${q.prompt}"`);
      if (gaps > 1)
        for (const o of q.options) if (o.split(" / ").length !== gaps) err(at, `${gaps} gaps but option "${o}" has ${o.split(" / ").length} part(s)`);
      if (q.options.length !== 3) warn(at, `${q.options.length} options (the tests use 3)`);
    });

    const p = l.practice ?? {};
    p.translate?.forEach((t, i) => {
      if (t.en.length === 0 || t.en[0].startsWith("~")) err(`tr ${i + 1}`, "no answer to show (the first one must not start with ~)");
      if (new Set(t.en.map(norm)).size !== t.en.length) warn(`tr ${i + 1}`, "the same answer twice");
    });
    p.fix?.forEach((f, i) => {
      if (f.right.length === 0 || f.right[0].startsWith("~")) err(`fix ${i + 1}`, "no right answer to show (the first one must not start with ~)");
      if (f.right.some((r) => norm(r) === norm(f.wrong))) err(`fix ${i + 1}`, `the "wrong" sentence is already right: "${f.wrong}"`);
    });
    p.order?.forEach((o, i) => {
      if (o.words.join(" ") !== o.answer) err(`order ${i + 1}`, "words do not make the answer");
      if (o.words.length > 9) warn(`order ${i + 1}`, `${o.words.length} words — long for A1`);
    });

    // Uzbek typography in Uzbek-only fields: oʻ gʻ with U+02BB, tutuq with U+02BC
    const uz: [string, string][] = [["intro", l.intro]];
    l.rules.forEach((r, i) => {
      uz.push([`qoida ${i + 1} title`, r.title]);
      r.examples?.forEach((e, j) => uz.push([`qoida ${i + 1} misol ${j + 1} uz`, e.uz]));
      r.switcher?.options.forEach((o, j) => uz.push([`qoida ${i + 1} tanlov ${j + 1} uz`, o.uz]));
    });
    l.examples.forEach((g) => g.items.forEach((e, j) => uz.push([`misollar ${g.id} ${j + 1} uz`, e.uz])));
    l.quiz.forEach((q, i) => {
      if (q.uz) uz.push([`q ${i + 1} uz`, q.uz]);
      uz.push([`q ${i + 1} izoh`, q.explain]);
    });
    p.translate?.forEach((t, i) => uz.push([`tr ${i + 1} uz`, t.uz]));
    p.speaking?.forEach((s, i) => s.uz && uz.push([`sp ${i + 1} uz`, s.uz]));
    for (const [at, s] of uz) {
      if (OKINA.test(s)) err(at, `oʻ / gʻ must use ʻ (U+02BB): "${s}"`);
      else if (ASCII_TUTUQ.test(s)) warn(at, `apostrophe inside a word — tutuq is ʼ (U+02BC)? "${s}"`);
    }

    // level guard: English sentences a learner reads or writes on this station
    const here = pos(id);
    const english: [string, string][] = [];
    l.rules.forEach((r, i) => {
      r.examples?.forEach((e, j) => english.push([`qoida ${i + 1} misol ${j + 1}`, e.en]));
      r.switcher?.options.forEach((o, j) => english.push([`qoida ${i + 1} tanlov ${j + 1}`, o.en]));
    });
    l.examples.forEach((g) => g.items.forEach((e, j) => english.push([`misollar ${g.id} ${j + 1}`, e.en])));
    l.quiz.forEach((q, i) => english.push([`q ${i + 1}`, q.prompt], ...q.options.map((o, k): [string, string] => [`q ${i + 1} variant ${k + 1}`, o])));
    // "~" answers are accepted silently and the "wrong" sentence of a fix is wrong on purpose: neither is shown as a model
    p.translate?.forEach((t, i) => t.en.forEach((e) => !e.startsWith("~") && english.push([`tr ${i + 1}`, e])));
    p.fix?.forEach((f, i) => f.right.forEach((r) => !r.startsWith("~") && english.push([`fix ${i + 1}`, r])));
    p.order?.forEach((o, i) => english.push([`order ${i + 1}`, o.answer]));
    p.speaking?.forEach((s, i) => english.push([`sp ${i + 1}`, s.q], [`sp ${i + 1} namuna`, s.sample]));
    for (const [at, raw] of english) {
      const s = raw.replace(/\[|\]/g, "").replace(/\([^)]*\)/g, " ");
      for (const rule of LEVEL_RULES)
        if (pos(rule.from) > here && rule.re.test(s)) warn(at, `${rule.what} before its station: "${raw}"`);
    }
  }
  return issues;
}
