import type { ReadingText } from "../reading/types.ts";
import type { ThemeWork } from "../themes/english.ts";
import type { IrregularVerb, VerbSentence } from "../verbs/english.ts";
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
  { from: "A1-13", what: "imperative Don't / Let's (A1-13)", re: /(^|[.!?]\s+)Don't\b|\b[Ll]et's\b/ },
  { from: "A1-14", what: "can (A1-14)", re: /\b(can|can't|cannot)\b/i },
  { from: "A1-37", what: "would like / 'd like (A1-37)", re: /\b(would|wouldn't)\b|'d like\b/i },
  { from: "A1-16", what: "some / any (A1-16)", re: /\b(some|any)\b/i },
  { from: "A1-17", what: "much / many / a lot of / how many (A1-17)", re: /\b(a lot of|many|much)\b/i },
  { from: "A1-20", what: "always / never… (A1-20)", re: /\b(always|usually|often|sometimes|never)\b/i },
  { from: "A1-45", what: "doesn't / does (A1-45)", re: /\b(doesn't|does)\b/i },
  { from: "A1-44", what: "there isn't / is there…? (A1-44)", re: /\bthere (isn't|aren't|is no|are no)\b|\b(is|are) there\b/i },
  // a sentence-initial Don't is an imperative (A1-13); don't inside a sentence is the Present Simple negative
  { from: "A1-21", what: "don't in a statement (A1-21)", re: /(?<!^|[.!?—:\n]\s?)\bdon't\b/i },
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
  { from: "A2-32", what: "used to (A2-32)", re: /\b(?<!(am|is|are|was|were|be|been|'m|'s|'re|get|gets|got|getting)\s+)used to\b/i },
  // B1 (plan docs/reja.md §4 U0)
  { from: "B1-02", what: "Past Perfect had + V3 (B1-02)", re: /\b(had|hadn't)\s+(not\s+|never\s+|already\s+|just\s+)?(been|seen|done|gone|eaten|left|finished|started|arrived|met|lost|forgotten|bought|made|taken|written|heard|told|closed|cooked|visited|studied|stopped|broken|missed|planned|booked|spent|read|found|given)\b/i },
  { from: "B1-04", what: "Present Perfect Continuous (B1-04)", re: new RegExp(`\\b(have|has|'ve|haven't|hasn't)\\s+(not\\s+)?been\\s+(?!(?:${ING_WORDS})\\b)\\w+ing\\b|\\b(he|she|it)'s been\\s+(?!(?:${ING_WORDS})\\b)\\w+ing\\b`, "i") },
  { from: "B1-06", what: "passive be + V3 (B1-06)", re: /\b(is|are|was|were|isn't|aren't|wasn't|weren't)\s+(not\s+)?(made|built|written|sold|grown|spoken|stolen|invented|painted|cleaned|given|taken|used|found|sent|eaten|played|produced|opened|delivered|repaired|discovered|designed|translated|shown|watched|visited|known|told|asked|invited|kept|paid|held|caught|killed|damaged|destroyed|cancelled|checked|marked|served|cooked|washed)\b(?!\s+(of|with|about|in|on)\b(?!\s+\d))/i },
  { from: "B1-07", what: "passive with will / have / modal (B1-07)", re: /\b(will|can|must|should|might|may|could|has|have|had)\s+(not\s+)?been?\s+(made|built|written|sold|stolen|invented|painted|cleaned|given|taken|found|sent|delivered|repaired|opened|finished|done|invited|told|asked|paid|cancelled|closed|checked|served|translated|shown)\b|\b(is|are|was|were)\s+being\s+\w+(ed|en|t)\b/i },
  { from: "B1-09", what: "Future Continuous (B1-09)", re: new RegExp(`\\b(will|won't|'ll)\\s+(not\\s+)?be\\s+(?!(?:${ING_WORDS})\\b)\\w+ing\\b`, "i") },
  { from: "B1-10", what: "Second Conditional (B1-10)", re: /\bif\b[^.?!]*\b(were|had|knew|lived|could|didn't|weren't|wasn't|won|spoke|was)\b[^.?!]*\b(would|'d|wouldn't)\b|\b(would|'d|wouldn't)\s+(?!like\b)\w+[^.?!]*\bif\b[^.?!]*\b(were|had|knew|lived|didn't|weren't|won|spoke|was|could)\b|\bif I were\b/i },
  { from: "B1-12", what: "want / ask / tell someone to (B1-12)", re: /\b(want|wants|wanted|asked|asks|ask|tell|tells|told|would like|'d like|expect|expected|invite|invited|remind|reminded)\s+(me|him|her|us|them|you|my \w+|his \w+|her \w+)\s+(not\s+)?to\s+(?!(the|a|an|school|work|bed|my|your|his|her|our|their)\b)/i },
  { from: "B1-13", what: "be allowed to / needn't (B1-13)", re: /\b(allowed to|needn't|don't need to|doesn't need to|didn't need to|ought to)\b/i },
  { from: "B1-14", what: "must be / can't be — deduction (B1-14)", re: /\b(must|can't|cannot)\s+be\s+(?!(careful|quiet|late|on time|here|there|ready|back|done|made|built|sold|used|taken|seen|eaten|left|kept|paid|told|found|sent|put|written|finished|cleaned|checked|returned|recycled|repaired|signed|turned|switched|closed|opened|given|shown|answered|washed|cooked|delivered|completed|handed|filled|booked|protected|stored|worn|brought|parked|touched|moved|planted)\b)/i },
  { from: "B1-15", what: "modal + have + V3 (B1-15)", re: /\b(should|could|might|must|may|would|can't|couldn't|shouldn't|wouldn't|mightn't|'d)\s+(not\s+)?(have|'ve)\s+(been|done|gone|seen|told|taken|left|known|bought|got|made|eaten|come|said|won|lost|forgotten|\w+ed)\b/i },
  { from: "B1-16", what: "be / get used to (B1-16)", re: /\b(am|is|are|was|were|be|been|'m|'s|'re|get|gets|got|getting|isn't|aren't|wasn't|weren't)\s+(not\s+)?used to\b/i },
  { from: "B1-17", what: "indirect question (B1-17)", re: /\b(do you know|can you tell me|could you tell me|I wonder|I'm not sure|have you any idea|do you have any idea)\s+(where|what|when|who|why|how|if|whether|which)\b/i },
  { from: "B1-18", what: "question tag (B1-18)", re: /,\s*(isn't|aren't|don't|doesn't|didn't|wasn't|weren't|won't|can't|haven't|hasn't|shouldn't|couldn't|wouldn't|is|are|do|does|did|was|were|will|can|have|has|should|would|shall)\s+(it|he|she|they|you|we|I|there)\s*\?/i },
  { from: "B1-19", what: "so do I / neither / both / either (B1-19)", re: /\b(So|Neither|Nor)\s+(do|does|did|am|is|are|was|were|have|has|can|will|would|could)\s+(I|you|he|she|we|they|it)\b|\b(both|either|neither)\b/i },
  { from: "B1-20", what: "whose in a relative clause (B1-20)", re: /\b\w+,?\s+whose\s+\w+\s+(is|are|was|were|has|have|lives|works|\w+ed)\b/i },
  { from: "B1-21", what: "although / however / in spite of (B1-21)", re: /\b(although|even though|though|however|in spite of|despite)\b/i },
  { from: "B1-22", what: "such a / so … that (B1-22)", re: /\bsuch\s+(a|an)\b|\bsuch\s+\w+\s+\w+\s+that\b|\bso\s+\w+\s+that\b/i },
  { from: "B1-23", what: "reported statement (B1-23)", re: /\b(said|told \w+|explained|promised)\s+(that\s+)?(he|she|they|I|we|it|you)\s+(was|were|had|would|could|didn't|wasn't|weren't|'d)\b/i },
  { from: "B1-24", what: "reported question / order (B1-24)", re: /\b(asked|wanted to know|wondered)\s+(me|him|her|us|them)?\s*(if|whether|where|what|when|why|how|who)\b/i },
  { from: "B1-28", what: "wish (B1-28)", re: /\b(I|you|he|she|we|they)\s+wish(es)?\b/i },
  { from: "B1-29", what: "Third Conditional (B1-29)", re: /\bif\b[^.?!]*\bhad\b[^.?!]*\b(would|'d|could|might|wouldn't|couldn't)\s+have\b|\b(would|'d|wouldn't)\s+have\s+\w+[^.?!]*\bif\b[^.?!]*\bhad\b/i },
  { from: "B1-30", what: "have something done (B1-30)", re: /\b(have|has|had|get|got|gets|having|getting|'ve|'s)\s+(my|his|her|their|our|your|the|a|its)\s+(\w+\s+)?(cut|done|repaired|fixed|cleaned|painted|checked|delivered|washed|built|tested|serviced|stolen|taken|dyed|made|changed|printed|installed)\b/i },
];

export const OKINA = /[oOgG]['‘’`´](?=[a-zA-Zʻ])/;
export const ASCII_TUTUQ = /[a-zA-Zʻ]['’`´](?!(s|t|re|ve|ll|m|d|clock)\b)[a-zA-Zʻ]/;

const norm = (s: string) =>
  s
    .toLowerCase()
    .replace(/[’‘`]/g, "'")
    .replace(/\([^)]*\)/g, " ")
    .replace(/[^a-z0-9' ]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

/** Words of a sentence for the repetition check: no [ ] marks, (notes), punctuation or case. */
const words = (s: string) => norm(s.replace(/\[|\]/g, "")).split(" ").filter(Boolean);
/** Share of common words, 0–1 (1 = the same words). */
function overlap(a: string[], b: string[]): number {
  const B = new Set(b);
  const A = new Set(a);
  let n = 0;
  for (const w of A) if (B.has(w)) n++;
  return n / Math.max(A.size, B.size, 1);
}
/** A test item as the sentence the learner ends up with: the gaps filled with the right option (or the right option itself). */
const quizSentence = (q: StationLesson["quiz"][number]) => {
  const parts = (q.options[q.answer] ?? "").split(" / ");
  let i = 0;
  return q.prompt.includes("___") ? q.prompt.replace(/___/g, () => parts[i++] ?? "") : (q.options[q.answer] ?? "");
};
/** At or above this share of common words a practice sentence counts as "the same sentence again" (plan §4 V0). */
export const REPEAT_SHARE = 0.8;

/** All lessons; `order` = module node ids in learning order (file order of the map). */
export function checkLessons(lessons: Record<string, StationLesson>, order: string[], reviews: string[] = []): LessonIssue[] {
  const issues: LessonIssue[] = [];
  const pos = (id: string | null) => (id === null ? Infinity : order.indexOf(id) === -1 ? (id.startsWith("A1-") ? -1 : Infinity) : order.indexOf(id));
  /** practice sentences of every lesson so far: normalised text → "lesson at" */
  const practiceSeen = new Map<string, string>();
  /** test sentences and speaking questions of every lesson so far (a station must not repeat another one's) */
  const quizSeen = new Map<string, string>();
  const speakSeen = new Map<string, string>();

  for (const [id, l] of Object.entries(lessons)) {
    const err = (at: string, message: string) => issues.push({ severity: "error", lesson: id, at, message });
    const warn = (at: string, message: string) => issues.push({ severity: "warning", lesson: id, at, message });
    // A1 practice checkpoints (A1-P01…) carry their own reading text and exercises (user's text, 2026-12-09): structure is checked,
    // but not the level rules and repeats (the texts are the author's, the tests are True / False)
    const own = /^A1-P\d+$/.test(id);
    if (own) {
      if (!reviews.includes(id)) err("id", "no practice checkpoint with this id on the map");
    } else if (reviews.includes(id)) err("id", "a review station gets its test from its stations — no lesson of its own");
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
      if (!own && gaps === 0 && !q.prompt.trim().endsWith("?")) err(at, `no ___ gap and not a question: "${q.prompt}"`);
      if (gaps > 1)
        for (const o of q.options) if (o.split(" / ").length !== gaps) err(at, `${gaps} gaps but option "${o}" has ${o.split(" / ").length} part(s)`);
      if (!own && q.options.length !== 3) warn(at, `${q.options.length} options (the tests use 3)`);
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
    // rule texts mix Uzbek and English: only the Uzbek letters are checked (o'clock is English)
    l.rules.forEach((r, i) =>
      [r.text, r.warn ?? "", r.tip ?? ""].forEach((s, k) => {
        const at = `qoida ${i + 1} ${["text", "warn", "tip"][k]}`;
        if (/[oOgG]['‘’`´](?=[a-zA-Zʻ])(?!(clock|s|t|ll|re|ve|d|m)\b)/.test(s)) err(at, `oʻ / gʻ must use ʻ (U+02BB): "${s.slice(0, 80)}…"`);
        else if (/\b(ba|ma|ta|sa|e|qa|va|mas|jur|sur|san|qat|mo)['‘’`´](?=[a-zʻ])/.test(s)) warn(at, `tutuq is ʼ (U+02BC)? "${s.slice(0, 80)}…"`);
      }),
    );
    for (const [at, s] of uz) {
      if (OKINA.test(s)) err(at, `oʻ / gʻ must use ʻ (U+02BB): "${s}"`);
      else if (ASCII_TUTUQ.test(s)) warn(at, `apostrophe inside a word — tutuq is ʼ (U+02BC)? "${s}"`);
    }

    // repetition (plan §4 V): a practice sentence must be new — not a sentence of the rules, examples, test or another
    // practice item of this lesson, and not the practice sentence of another station
    const shown: [string, string][] = [];
    l.rules.forEach((r, i) => {
      r.examples?.forEach((e, j) => shown.push([`qoida ${i + 1} misol ${j + 1}`, e.en]));
      r.switcher?.options.forEach((o, j) => shown.push([`qoida ${i + 1} tanlov ${j + 1}`, o.en]));
    });
    l.examples.forEach((g) => g.items.forEach((e, j) => shown.push([`misollar ${g.id} ${j + 1}`, e.en])));
    if (own) continue;
    // a test item must not be a sentence the learner has just read in the rules or examples (plan §4 V3)
    const read = new Map(shown.map(([at, s]) => [words(s).join(" "), at]));
    l.quiz.forEach((q, i) => {
      const s = quizSentence(q);
      const same = read.get(words(s).join(" "));
      if (same) warn(`q ${i + 1}`, `the test sentence is ${same}: "${s}"`);
      const key = words(s).join(" ");
      const elsewhere = quizSeen.get(key);
      if (elsewhere && !elsewhere.startsWith(`${id} `)) warn(`q ${i + 1}`, `the same test sentence as ${elsewhere}: "${s}"`);
      else quizSeen.set(key, `${id} q ${i + 1}`);
      shown.push([`q ${i + 1}`, s]);
    });
    const practice: [string, string][] = [];
    p.translate?.forEach((t, i) => practice.push([`tr ${i + 1}`, t.en[0]]));
    p.fix?.forEach((f, i) => practice.push([`fix ${i + 1}`, f.right[0]]));
    p.order?.forEach((o, i) => practice.push([`order ${i + 1}`, o.answer]));
    p.speaking?.forEach((sp, i) => {
      const key = words(sp.q).join(" ");
      const elsewhere = speakSeen.get(key);
      if (elsewhere) warn(`sp ${i + 1}`, `the same speaking question as ${elsewhere}: "${sp.q}"`);
      else speakSeen.set(key, `${id} sp ${i + 1}`);
    });
    practice.forEach(([at, s], k) => {
      if (!s) return;
      const w = words(s);
      const others = [...shown, ...practice.slice(0, k)];
      const same = others.find(([, o]) => overlap(w, words(o)) >= REPEAT_SHARE);
      if (same) warn(at, `repeats ${same[0]}: "${s}" ~ "${same[1]}"`);
      const key = w.join(" ");
      const before = practiceSeen.get(key);
      if (before && !before.startsWith(`${id} `)) warn(at, `the same practice sentence as ${before}: "${s}"`);
      else practiceSeen.set(key, `${id} ${at}`);
    });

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

/**
 * Norms of a reading text by map line (docs/daraja-mezoni.md §3, user request 2026-12-04: "the texts are short and do not
 * match the levels"). Lengths follow the graded reading of Cambridge (A2 Key, B1 Preliminary) and British Council
 * LearnEnglish texts of each level: words of the text, the longest average sentence, the fewest questions, and how many
 * different words above the level's word list a text may use (each of them is in the glossary).
 */
export const READING_NORMS: { words: [number, number]; sentence: number; questions: number; above: number }[] = [
  { words: [120, 200], sentence: 9, questions: 6, above: 6 }, // A1 (the old A1 · 2-qism norms left with it, 2026-12-09)
  { words: [300, 450], sentence: 14, questions: 8, above: 12 }, // A2
  { words: [450, 650], sentence: 18, questions: 9, above: 15 }, // B1
];

/**
 * Norms of a story for extra reading (docs/daraja-mezoni.md §3.1, user request 2026-12-10: "30+ sentences, rich in phrases"):
 * longer than a station text and with more new words, because every one of them — and every idiom — is translated beside it.
 */
export const STORY_NORMS: { words: [number, number]; sentence: number; questions: number; above: number; idioms: number }[] = [
  { words: [280, 600], sentence: 9, questions: 8, above: 25, idioms: 10 }, // A1
  { words: [450, 800], sentence: 14, questions: 8, above: 32, idioms: 12 }, // A2
  { words: [600, 1000], sentence: 18, questions: 8, above: 40, idioms: 14 }, // B1
];
export const STORY_SENTENCES = 30;

/** Where a station is: its line (index into READING_NORMS) and the CEFR level of that line. */
export interface ReadingPlace {
  line: number;
  level: "A1" | "A2" | "B1";
}

/**
 * Checks of the reading texts (docs/daraja-mezoni.md §3): stable ids, a real station in `after`, the level guard of
 * LEVEL_RULES on every English sentence, test items, Uzbek letters, the norms of the line (length, sentence length,
 * questions) and — when the word lists are there — every word above the level is explained in the glossary.
 * `above(sentence, level)` gives the words of a sentence that the level's word list does not know.
 */
export function checkReading(
  texts: ReadingText[],
  order: string[],
  placeOf: (nodeId: string) => ReadingPlace | undefined,
  above?: (sentence: string, level: ReadingPlace["level"]) => string[],
  baseOf?: (word: string) => string[],
): LessonIssue[] {
  const issues: LessonIssue[] = [];
  const ids = new Set<string>();
  for (const r of texts) {
    const err = (at: string, message: string) => issues.push({ severity: "error", lesson: r.id, at, message });
    const warn = (at: string, message: string) => issues.push({ severity: "warning", lesson: r.id, at, message });
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(r.id)) err("id", "the id must be a lower-case slug");
    if (ids.has(r.id)) err("id", "two texts with the same id");
    ids.add(r.id);
    const here = order.indexOf(r.after);
    if (here === -1) err("after", `no module station ${r.after} on the map`);

    const english: [string, string][] = [];
    const story = r.kind === "story";
    const text = r.paragraphs.map((p) => p.en.replace(/[[\]]/g, ""));
    text.forEach((en, i) => english.push([`abzats ${i + 1}`, en]));
    // the idioms of a story are the [ ] marks of its text, in the same order
    const marks = r.paragraphs.flatMap((p) => p.en.match(/\[[^\]]+\]/g) ?? []);
    if (!story && (marks.length || r.idioms)) err("iboralar", "only a story has idioms and [ ] marks");
    if (story && marks.length !== (r.idioms?.length ?? 0)) err("iboralar", `${marks.length} marks in the text, ${r.idioms?.length ?? 0} idioms in the list`);
    if (r.paragraphs.some((p) => (p.en.match(/\[/g) ?? []).length !== (p.en.match(/\]/g) ?? []).length || /[[\]]/.test(p.uz))) err("matn", "unbalanced [ ] or a mark in the Uzbek");
    r.questions.forEach((q, i) => {
      english.push([`savol ${i + 1}`, q.prompt], ...q.options.map((o, k): [string, string] => [`savol ${i + 1} variant ${k + 1}`, o]));
      if (q.answer < 0 || q.answer >= q.options.length) err(`savol ${i + 1}`, `answer ${q.answer} is not an option`);
      if (new Set(q.options.map(norm)).size !== q.options.length) err(`savol ${i + 1}`, `two options are the same: ${q.options.join(" | ")}`);
      if (!q.explain.trim()) err(`savol ${i + 1}`, "no explanation");
    });
    for (const [at, raw] of english)
      for (const rule of LEVEL_RULES) {
        const from = rule.from === null ? Infinity : order.indexOf(rule.from);
        if ((from === -1 ? (rule.from?.startsWith("A1-") ? -1 : Infinity) : from) > here && rule.re.test(raw)) warn(at, `${rule.what} after ${r.after}: "${raw.slice(0, 90)}"`);
      }

    const uz: [string, string][] = [["title", r.title], ["topic", r.topic]];
    r.paragraphs.forEach((p, i) => uz.push([`abzats ${i + 1} uz`, p.uz]));
    r.glossary.forEach((g, i) => uz.push([`lugʻat ${i + 1}`, g.uz]));
    r.idioms?.forEach((g, i) => uz.push([`ibora ${i + 1}`, g.uz]));
    r.questions.forEach((q, i) => {
      if (q.uz) uz.push([`savol ${i + 1} uz`, q.uz]);
      uz.push([`savol ${i + 1} izoh`, q.explain]);
    });
    // explanations quote the English text, so English contractions and o'clock are not Uzbek letters
    for (const [at, s] of uz) if (/[oOgG]['‘’`´](?=[a-zA-Zʻ])(?!(clock|s|t|ll|re|ve|d|m)\b)/.test(s)) err(at, `oʻ / gʻ must use ʻ (U+02BB): "${s.slice(0, 80)}"`);

    if (r.paragraphs.length !== r.paragraphs.filter((p) => p.uz.trim()).length) err("matn", "a paragraph without a translation");
    const place = placeOf(r.after);
    if (!place) continue;
    const norms = story ? STORY_NORMS : READING_NORMS;
    const lim = norms[place.line] ?? norms[norms.length - 1];
    const count = (s: string) => s.split(/\s+/).filter((x) => /[A-Za-z]/.test(x)).length;
    const n = text.reduce((sum, en) => sum + count(en), 0);
    if (n < lim.words[0] || n > lim.words[1]) warn("matn", `${n} words — texts of this line have ${lim.words[0]}–${lim.words[1]}`);
    const lines = text.flatMap((en) => en.split(/(?<=[.!?…]['’]?)\s+|\n/)).filter((s) => count(s) > 0);
    if (story && lines.length < STORY_SENTENCES) warn("matn", `${lines.length} sentences — a story has at least ${STORY_SENTENCES}`);
    if (story && (r.idioms?.length ?? 0) < STORY_NORMS[place.line].idioms) warn("iboralar", `${r.idioms?.length ?? 0} idioms — at least ${STORY_NORMS[place.line].idioms} on this line`);
    const avg = n / Math.max(lines.length, 1);
    if (avg > lim.sentence) warn("matn", `${avg.toFixed(1)} words per sentence on average — at most ${lim.sentence} on this line`);
    for (const s of lines) if (count(s) > lim.sentence * 2.2) warn("matn", `a ${count(s)}-word sentence is too long for this line: "${s.slice(0, 80)}…"`);
    if (r.questions.length < lim.questions) warn("savollar", `${r.questions.length} questions — at least ${lim.questions} on this line`);

    // every glossary entry is a word or phrase of the text (in any form: "get lost" = "got lost", "loaf" = "loaves")
    const bases = (w: string) => (baseOf ? baseOf(w) : [w, w.replace(/(es|s|ed|ing|d)$/, "")]);
    const textBases = new Set(text.flatMap((en) => en.toLowerCase().match(/[a-z]+/g) ?? []).flatMap(bases));
    for (const g of r.glossary) {
      const forms = g.en.split(/\s*[/,;]\s*|\s+\(|\)/).map((x) => x.replace(/\(.*?\)|…|\.\.\./g, " ").trim()).filter(Boolean);
      const found = forms.some((f) => {
        const all = f.toLowerCase().match(/[a-z]+/g) ?? [];
        const main = all.filter((w) => w.length > 2 && !["the", "and", "something", "someone"].includes(w));
        const ws = main.length > 0 ? main : all;
        return ws.length > 0 && ws.every((w) => bases(w).some((b) => textBases.has(b)));
      });
      if (!found) warn("lugʻat", `"${g.en}" is not in the text`);
    }
    // words above the level: explained in the glossary, and not too many of them
    if (above && baseOf) {
      const glossed = new Set([...r.glossary.map((g) => g.en), ...(r.idioms ?? []).map((g) => g.en), ...marks].flatMap((s) => s.toLowerCase().match(/[a-z]+/g) ?? []).flatMap(baseOf));
      const hard = [...new Set(lines.flatMap((s) => above(s, place.level)))];
      const unexplained = hard.filter((w) => !baseOf(w).some((b) => glossed.has(b)));
      if (unexplained.length) warn("lugʻat", `above ${place.level}, not in the glossary: ${unexplained.join(", ")}`);
      if (hard.length > lim.above) warn("lugʻat", `${hard.length} words above ${place.level} (at most ${lim.above}): ${hard.join(", ")}`);
    }
  }
  return issues;
}

/** The irregular verbs page (plan §4 N): one row per verb, forms written as words, every sentence about a listed verb. */
export function checkVerbs(verbs: IrregularVerb[], sentences: VerbSentence[]): LessonIssue[] {
  const issues: LessonIssue[] = [];
  const err = (lesson: string, at: string, message: string) => issues.push({ severity: "error", lesson, at, message });
  const seen = new Set<string>();
  const forms = (x: string) => x.split(" / ").map((f) => f.trim());
  for (const v of verbs) {
    if (seen.has(v.v1)) err(v.v1, "v1", "the same verb twice");
    seen.add(v.v1);
    for (const f of [v.v1, ...forms(v.v2), ...forms(v.v3)]) if (!/^[a-z]+$/.test(f)) err(v.v1, "forms", `"${f}" is not a single lower-case word`);
    if (OKINA.test(v.uz)) err(v.v1, "uz", `oʻ / gʻ must use ʻ (U+02BB): "${v.uz}"`);
  }
  sentences.forEach((x, i) => {
    const at = `gap ${i + 1}`;
    const verb = verbs.find((v) => v.v1 === x.verb);
    if (!verb) return err(x.verb, at, "the verb is not in the list");
    if ((x.en.match(/___/g) ?? []).length !== 1) err(x.verb, at, "exactly one ___ gap expected");
    const right = [...forms(verb.v2), ...forms(verb.v3)];
    if (!x.answer.every((a) => right.includes(a))) err(x.verb, at, `answer ${x.answer.join(" / ")} is not V2 / V3 of ${verb.v1}`);
    if (!x.en.endsWith(`(${x.verb})`)) err(x.verb, at, "the sentence must end with the verb in brackets");
    if (OKINA.test(x.uz)) err(x.verb, at, `oʻ / gʻ must use ʻ (U+02BB): "${x.uz}"`);
  });
  return issues;
}

/**
 * The workbooks of the thematic topics: every theme has one, the parts are full, Uzbek letters are right, and a sentence to
 * learn by heart is new — not a sentence of the theme's reading, dialogue, writing or examples, and not one of another
 * theme. The sentences to learn come in situations (docs/daraja-mezoni.md §4): five groups of ten, each group going from
 * the simplest sentence to the hardest, `[ ]` marking the same personal parts in English and Uzbek. Their level and the
 * repeats across the practice collections are checked by `npm run validate:practice`.
 */
/** Sentences to learn by heart in each theme workbook: five situations of ten (user request 2026-12-02, grouped 2026-12-04). */
export const MEMORIZE_GROUPS = 5;
export const MEMORIZE_PER_GROUP = 10;
/** Two sentences to learn that share this much of their words are one sentence learned twice. */
const MEMORIZE_SAME = 0.6;
const LEVEL_RANK: Record<string, number> = { A1: 0, A2: 1, B1: 2 };
/** `[ ]` parts of a sentence; `bad` = a bracket left without its pair */
const slots = (s: string) => ({ n: (s.match(/\[[^\][]+\]/g) ?? []).length, bad: /[[\]]/.test(s.replace(/\[[^\][]+\]/g, "")) });

export function checkThemes(work: Record<string, ThemeWork>, themeIds: string[]): LessonIssue[] {
  const issues: LessonIssue[] = [];
  const err = (lesson: string, at: string, message: string) => issues.push({ severity: "error", lesson, at, message });
  const warn = (lesson: string, at: string, message: string) => issues.push({ severity: "warning", lesson, at, message });
  const uzBad = /[oOgG]['‘’`´](?=[a-zA-Zʻ])(?!(clock|s|t|ll|re|ve|d|m)\b)/;
  const sentences = (text: string) => text.split(/(?<=[.!?])\s+|\n/).map((x) => x.trim()).filter((x) => words(x).length >= 3);
  const learnt = new Map<string, string>();
  for (const id of themeIds) if (!work[id]) warn(id, "theme", "no workbook for this theme yet");
  for (const [id, wk] of Object.entries(work)) {
    if (!themeIds.includes(id)) err(id, "id", "no theme with this id in data/xarita_themes.json");
    if (wk.words.length < 12) warn(id, "words", `${wk.words.length} words (12–20 expected)`);
    if (wk.reading.questions.length < 3) warn(id, "reading", "fewer than 3 questions");
    if (wk.memorize.length !== MEMORIZE_GROUPS) warn(id, "memorize", `${wk.memorize.length} groups (${MEMORIZE_GROUPS} expected)`);
    const memorize = wk.memorize.flatMap((g, gi) => {
      if (g.items.length !== MEMORIZE_PER_GROUP) warn(id, `memorize ${gi + 1}`, `${g.items.length} sentences (${MEMORIZE_PER_GROUP} expected)`);
      if (!g.title.trim()) err(id, `memorize ${gi + 1}`, "a group without a title");
      return g.items.map((x, i) => ({ ...x, at: `memorize ${gi + 1}.${i + 1}`, group: gi, prev: g.items[i - 1] }));
    });
    const uz: [string, string][] = [
      ["reading title", wk.reading.title],
      ["dialogue title", wk.dialogue.title],
      ["writing task", wk.writing.task],
      ["writing sample uz", wk.writing.sample.uz],
      ...wk.words.map((x, i): [string, string] => [`word ${i + 1}`, x.uz]),
      ...wk.reading.paragraphs.map((x, i): [string, string] => [`reading ${i + 1} uz`, x.uz]),
      ...wk.reading.glossary.map((x, i): [string, string] => [`glossary ${i + 1}`, x.uz]),
      ...wk.dialogue.lines.map((x, i): [string, string] => [`dialogue ${i + 1} uz`, x.uz]),
      ...wk.dialogue.phrases.map((x, i): [string, string] => [`phrase ${i + 1} uz`, x.uz]),
      ...wk.memorize.flatMap((g, i): [string, string][] => [[`memorize ${i + 1} title`, g.title], [`memorize ${i + 1} hint`, g.hint ?? ""]]),
      ...memorize.map((x): [string, string] => [`${x.at} uz`, x.uz]),
      ...wk.writing.checklist.map((x, i): [string, string] => [`checklist ${i + 1}`, x]),
    ];
    for (const [at, s] of uz) if (uzBad.test(s)) err(id, at, `oʻ / gʻ must use ʻ (U+02BB): "${s.slice(0, 70)}"`);
    const others: [string, string][] = [
      ...wk.words.map((x, i): [string, string] => [`word ${i + 1} example`, x.example]),
      ...wk.reading.paragraphs.flatMap((x, i) => sentences(x.en).map((s): [string, string] => [`reading ${i + 1}`, s])),
      ...wk.dialogue.lines.map((x, i): [string, string] => [`dialogue ${i + 1}`, x.en]),
      ...sentences(wk.writing.sample.en).map((s): [string, string] => ["writing", s]),
    ];
    for (const m of memorize) {
      const at = m.at;
      if (!(m.level in LEVEL_RANK)) err(id, at, `unknown level "${m.level}"`);
      // a group goes from the simplest sentence to the hardest
      if (m.prev && LEVEL_RANK[m.level] < LEVEL_RANK[m.prev.level]) warn(id, at, `${m.level} after ${m.prev.level}: put the simpler sentences first`);
      const en = slots(m.en);
      const uzs = slots(m.uz);
      if (en.bad || uzs.bad) err(id, at, `a [ ] mark without its pair: "${m.en}" / "${m.uz}"`);
      else if (en.n !== uzs.n) warn(id, at, `${en.n} [ ] parts in English, ${uzs.n} in Uzbek: "${m.en}" / "${m.uz}"`);
      // one start of three words once per group: a list, not a template
      const start = words(m.en).slice(0, 3).join(" ");
      const twin = memorize.find((o, k) => k < memorize.indexOf(m) && o.group === m.group && words(o.en).length >= 4 && words(o.en).slice(0, 3).join(" ") === start);
      if (twin && words(m.en).length >= 4) warn(id, at, `starts like ${twin.at} ("${start} …"): "${m.en}"`);
      const same = others.find(([, o]) => overlap(words(m.en), words(o)) >= REPEAT_SHARE);
      if (same) warn(id, at, `repeats ${same[0]}: "${m.en}" ~ "${same[1]}"`);
      const key = words(m.en).join(" ");
      const before = learnt.get(key);
      if (before) warn(id, at, `the same sentence as ${before}`);
      else {
        // near-same: one frame with a word or two swapped, in this theme or another one
        const w = words(m.en);
        if (w.length >= 4)
          for (const [k2, where] of learnt) {
            const o = k2.split(" ");
            if (o.length >= 4 && overlap(w, o) >= MEMORIZE_SAME) {
              warn(id, at, `almost the same as ${where}: "${m.en}"`);
              break;
            }
          }
        learnt.set(key, `${id} ${at}`);
      }
    }
  }
  return issues;
}

/**
 * Own tests of review stations (plan B18): every item is well formed, uses only the grammar up to the last station the
 * review covers, and is not a sentence of the covered stations (rules, examples, test, practice) or of another review.
 */
export function checkReviews(
  reviews: Record<string, StationLesson["quiz"]>,
  lessons: Record<string, StationLesson>,
  covers: Record<string, string[]>,
  order: string[],
): LessonIssue[] {
  const issues: LessonIssue[] = [];
  const seenAll = new Map<string, string>();
  for (const [id, quiz] of Object.entries(reviews)) {
    const err = (at: string, message: string) => issues.push({ severity: "error", lesson: id, at, message });
    const warn = (at: string, message: string) => issues.push({ severity: "warning", lesson: id, at, message });
    const stations = covers[id];
    if (!stations) {
      err("id", "no review station with this id on the map");
      continue;
    }
    const here = Math.max(...stations.map((s) => order.indexOf(s)));
    const theirs: [string, string][] = [];
    for (const st of stations) {
      const l = lessons[st];
      if (!l) continue;
      l.rules.forEach((r) => r.examples?.forEach((e) => theirs.push([st, e.en])));
      l.examples.forEach((g) => g.items.forEach((e) => theirs.push([st, e.en])));
      l.quiz.forEach((q) => theirs.push([st, quizSentence(q)]));
      const p = l.practice ?? {};
      p.translate?.forEach((t) => theirs.push([st, t.en[0]]));
      p.fix?.forEach((f) => theirs.push([st, f.right[0]]));
      p.order?.forEach((o) => theirs.push([st, o.answer]));
    }
    quiz.forEach((q, i) => {
      const at = `q ${i + 1}`;
      if (q.answer < 0 || q.answer >= q.options.length) err(at, `answer ${q.answer} is not an option`);
      if (new Set(q.options.map(norm)).size !== q.options.length) err(at, `two options are the same: ${q.options.join(" | ")}`);
      if (!q.explain.trim()) err(at, "no explanation");
      const gaps = q.prompt.split("___").length - 1;
      if (gaps > 1) for (const o of q.options) if (o.split(" / ").length !== gaps) err(at, `${gaps} gaps but option "${o}" has ${o.split(" / ").length} part(s)`);
      for (const s of [q.uz ?? "", q.explain]) if (OKINA.test(s)) err(at, `oʻ / gʻ must use ʻ (U+02BB): "${s}"`);
      const s = quizSentence(q);
      const w = words(s);
      const same = theirs.find(([, o]) => overlap(w, words(o)) >= REPEAT_SHARE);
      if (same) warn(at, `repeats a sentence of ${same[0]}: "${s}" ~ "${same[1]}"`);
      const key = w.join(" ");
      const before = seenAll.get(key);
      if (before) warn(at, `the same sentence as ${before}`);
      else seenAll.set(key, `${id} ${at}`);
      for (const raw of [q.prompt, ...q.options])
        for (const rule of LEVEL_RULES) {
          const from = rule.from === null ? Infinity : order.indexOf(rule.from);
          if ((from === -1 ? (rule.from?.startsWith("A1-") ? -1 : Infinity) : from) > here && rule.re.test(raw.replace(/\[|\]/g, ""))) warn(at, `${rule.what} after the review's stations: "${raw}"`);
        }
    });
  }
  return issues;
}

/**
 * Checks of the math-mode lessons (Diskret tuzilmalar, 2026-12-02): broken test items, unbalanced [ ] marks (an interval
 * written as [a, b] would turn into a highlight), wrong Uzbek letters, and lesson ids ↔ the map's module stations.
 * `mode` = the mode every lesson must have ("tech" for Linux, 2026-12-05: there `\[` `\]` are plain brackets, and test
 * prompts / options are plain text, so brackets in them are not marks).
 */
export function checkMathLessons(lessons: Record<string, StationLesson>, order: string[], reviews: string[] = [], mode: "math" | "tech" = "math"): LessonIssue[] {
  const issues: LessonIssue[] = [];
  for (const id of order) if (!lessons[id]) issues.push({ severity: "error", lesson: id, at: "id", message: "module station without a lesson" });
  for (const [id, l] of Object.entries(lessons)) {
    const err = (at: string, message: string) => issues.push({ severity: "error", lesson: id, at, message });
    const warn = (at: string, message: string) => issues.push({ severity: "warning", lesson: id, at, message });
    if (reviews.includes(id)) err("id", "a review station gets its test from its stations — no lesson of its own");
    else if (!order.includes(id)) err("id", "no module station with this id on the map");
    if (l.mode !== mode) err("mode", `not a ${mode} lesson (mode: "${mode}")`);
    /** plain-text fields (test prompts and options of tech lessons): letters are checked, brackets are not marks */
    const plainText = new Set<string>();

    const texts: [string, string][] = [["intro", l.intro]];
    l.rules.forEach((r, i) => {
      const at = `qoida ${i + 1}`;
      if (/[[\]]/.test(r.title + (r.titleEn ?? ""))) err(`${at} title`, "[ ] in a title is shown as is");
      texts.push([`${at} text`, r.text]);
      if (r.warn) texts.push([`${at} warn`, r.warn]);
      if (r.tip) texts.push([`${at} tip`, r.tip]);
      r.examples?.forEach((e, j) => texts.push([`${at} misol ${j + 1}`, e.en], [`${at} misol ${j + 1} izoh`, e.uz]));
      r.formulas?.forEach((f, j) => texts.push([`${at} formula ${j + 1}`, f.expr + " " + (f.note ?? "")]));
      r.table?.rows.forEach((row, j) => {
        if (row.length !== r.table!.head.length) err(`${at} jadval ${j + 1}`, `${row.length} cells, the head has ${r.table!.head.length}`);
        row.forEach((c, k) => texts.push([`${at} jadval ${j + 1}.${k + 1}`, c]));
      });
    });
    l.examples.forEach((g) =>
      g.items.forEach((e, j) => {
        const at = `misollar ${g.id} ${j + 1}`;
        texts.push([at, e.en], [`${at} javob`, e.uz]);
        e.steps?.forEach((s, k) => texts.push([`${at} qadam ${k + 1}`, s]));
      }),
    );
    l.quiz.forEach((q, i) => {
      const at = `q ${i + 1}`;
      if (q.answer < 0 || q.answer >= q.options.length) err(at, `answer ${q.answer} is not an option`);
      if (new Set(q.options.map((o) => o.trim())).size !== q.options.length) err(at, `two options are the same: ${q.options.join(" | ")}`);
      if (q.options.length < 3) err(at, `${q.options.length} options`);
      if (!q.explain.trim()) err(at, "no explanation");
      const items: [string, string][] = [[at, q.prompt], [`${at} izoh`, q.explain], ...q.options.map((o, k): [string, string] => [`${at} variant ${k + 1}`, o])];
      texts.push(...items);
      if (mode === "tech") for (const [where] of items) plainText.add(where);
    });
    if (l.quiz.length < 8) warn("quiz", `${l.quiz.length} test questions (8–10 expected)`);
    l.practice?.solve?.forEach((s, i) => {
      const at = `masala ${i + 1}`;
      if (!s.a.trim()) err(at, "no answer");
      texts.push([at, s.q], [`${at} javob`, s.a], ...(s.steps ?? []).map((st, k): [string, string] => [`${at} qadam ${k + 1}`, st]));
    });

    for (const [at, raw] of texts) {
      // tech lessons: \[ \] are plain brackets
      const s = mode === "tech" ? raw.replaceAll("\\[", "(").replaceAll("\\]", ")") : raw;
      if (plainText.has(at)) {
        // test items are plain text: brackets show as typed, an escape would show its backslash
        if (/\\[[\]]/.test(raw)) warn(at, `\\[ in a test item is shown with its backslash — write a plain [: "${raw.slice(0, 90)}"`);
      } else if ((s.match(/\[/g) ?? []).length !== (s.match(/]/g) ?? []).length || /\[[^\]]*\[/.test(s)) err(at, `unbalanced [ ]: "${s.slice(0, 90)}"`);
      else if (/\[[^\]]*[,;][^\]]*\]/.test(s) && /\[\s*-?[\d.∞]+\s*[,;]/.test(s)) warn(at, `[a, b] is shown as a highlight, not an interval: "${s.slice(0, 90)}"`);
      else if (mode === "tech" && /\[(\s|[^\]]*\s\])|\[[!^]?[a-zA-Z0-9]-[a-zA-Z0-9]\]/.test(s)) warn(at, `looks like a shell / regex bracket shown as a highlight — write \\[ \\]: "${s.slice(0, 90)}"`);
      if (/[oOgG]['‘’`´ʼ](?=[a-zʻ])(?!(clock|s|t|ll|re|ve|d|m)\b)/.test(s)) err(at, `oʻ / gʻ must use ʻ (U+02BB): "${s.slice(0, 90)}"`);
      else if (/[a-z]['‘’`´](?=[a-z])(?!(s|t|re|ve|ll|m|d)\b)/.test(s)) warn(at, `apostrophe inside a word — tutuq is ʼ (U+02BC)? "${s.slice(0, 90)}"`);
    }
  }
  return issues;
}
