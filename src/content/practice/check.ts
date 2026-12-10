import { ASCII_TUTUQ, LEVEL_RULES, OKINA, type LessonIssue } from "../lessons/check.ts";
import type { StationLesson } from "../lessons/types.ts";
import type { Difference } from "../differences/types.ts";
import type { PlacementItem } from "../placement/english.ts";
import type { VocabSet } from "../vocabulary/english.ts";
import type { ConversationSection, Idiom, PracticeLevel, Tense, TranslationTopic, WritingSample } from "./types.ts";
import { levelWords, wordsAbove, type WordLists } from "./vocab.ts";

/**
 * Checks of the conversation pairs, idioms and translation sentences for `npm run validate:practice`
 * (docs/sifat-mezonlari.md). The main rule: no sentence and no template repeats — across all three files, all levels,
 * and against the station lessons. Errors must be fixed; warnings are read and fixed too (the goal is 0 / 0).
 */
export type PracticeIssue = LessonIssue;

/** One English or Uzbek sentence of the collection, with where it lives (to print and to skip its own pair). */
interface Sentence {
  at: string;
  /** sentences of one item (a question and its answer) are not compared with each other */
  item: string;
  level: PracticeLevel;
  text: string;
  /** a sentence of a writing sample: no opening check (T4) — letters and descriptions start alike by nature */
  writing?: boolean;
  /** a sentence of a translation topic (its id): drilling one form repeats small words by nature, so T2–T4 are looser */
  topic?: string;
}

export const COUNTS = { idioms: 25, writing: 20 } as const;
/** Conversation pairs per level: A1 = the tenses of the A1 line only, so A2 carries the rest (2026-12-10). */
export const CONV_COUNTS: Record<PracticeLevel, number> = { A1: 100, A2: 160, B1: 100, B2: 100 };
/** Translation: at least this many sentences each way in every topic (user, 2026-12-10). */
export const TRANSLATION_MIN = 20;
/** Words in a translation sentence, per level (docs/daraja-mezoni.md §5). */
export const TR_LENGTH: Record<PracticeLevel, [number, number]> = { A1: [2, 8], A2: [3, 12], B1: [4, 16], B2: [6, 22] };
/** The same frame (function words) at most this many times in one translation topic. */
export const TR_FRAME_MAX: Record<PracticeLevel, number> = { A1: 5, A2: 4, B1: 3, B2: 3 };
/** Words in a sentence of «Farqlar» and the themes, per level (§2). */
export const LENGTH: Record<PracticeLevel, [number, number]> = { A1: [3, 9], A2: [4, 13], B1: [6, 18], B2: [8, 26] };
/** Words in a conversation question / answer, per level (docs/daraja-mezoni.md §2.3). */
export const CONV_LENGTH: Record<PracticeLevel, { q: number; a: number }> = { A1: { q: 9, a: 12 }, A2: { q: 12, a: 18 }, B1: { q: 16, a: 26 }, B2: { q: 22, a: 36 } };
/** A1: a clause joined by a subordinating word (when I…, before he…, that she…) — A1 has only and / but / or / so / because. */
const A1_CLAUSE = /\b(before|after|when|while|until|till|if|unless|although|that|who|which|where)\s+(I|you|he|she|it|we|they|there)\s+(?!(is|are)\s+(you|they|we|he|she)\b)[a-z']+/i;
const A1_CLAUSE_OK = /^(when|where|who|which|what|how|why)\b[^,]*\?$|^(is|was) that\b|\bthat (is|was|'s)\b|\b(where|who|which|when) (is|are|was|were|do|does|did|can)\b/i;
/** T2: at or above this share of common words two sentences are "the same sentence". */
export const SAME_SHARE = 0.6;
/** T3: two sentences share at least this many content words, and this share of the shorter one → one template. */
export const TEMPLATE_MIN = 2;
export const TEMPLATE_SHARE = 0.67;
/** T3: …and this share of all their words (as lemmas): the same frame with one word swapped. */
export const TEMPLATE_WORDS = 0.45;
/** T4: the same three opening words at most this many times per level. */
export const OPENING_MAX = 4;

const FUNCTION = new Set(
  (
    "a an the this that these those my your his her its our their mine yours hers ours theirs i you he she it we they me him us them " +
    "myself yourself himself herself itself ourselves themselves one ones some any no not none every each all both either neither " +
    "be am is are was were been being have has had having do does did done doing will would shall should can could may might must " +
    "to of in on at by for with from up down out off over under about into onto than as like so too very really quite just only " +
    "also already yet still even ever never always usually often sometimes and or but if because when while where what who whom whose " +
    "which why how there here then now today yes oh ok okay please let lets s t re ve ll m d don isn didn doesn aren wasn weren won " +
    "haven hasn hadn can't couldn shouldn wouldn mustn much many more most less few lot lots other another such same own going gonna " +
    "get got go went gone make made take took used"
  ).split(" "),
);

const IRREGULAR: Record<string, string> = {
  went: "go", goes: "go", gone: "go", did: "do", does: "do", done: "do", was: "be", were: "be", been: "be", has: "have", had: "have",
  made: "make", got: "get", took: "take", taken: "take", saw: "see", seen: "see", came: "come", bought: "buy", gave: "give", given: "give",
  ate: "eat", eaten: "eat", left: "leave", told: "tell", said: "say", knew: "know", known: "know", thought: "think", found: "find",
  brought: "bring", taught: "teach", ran: "run", wrote: "write", written: "write", spoke: "speak", spoken: "speak", children: "child",
  men: "man", women: "woman", people: "person", lost: "lose", met: "meet", paid: "pay", sold: "sell", sent: "send", spent: "spend",
  built: "build", felt: "feel", kept: "keep", slept: "sleep", stood: "stand", sat: "sit", won: "win", drove: "drive", driven: "drive",
  flew: "fly", flown: "fly", broke: "break", broken: "break", chose: "choose", chosen: "choose", fell: "fall", fallen: "fall",
  grew: "grow", grown: "grow", heard: "hear", held: "hold", began: "begin", begun: "begin", forgot: "forget", forgotten: "forget",
  understood: "understand", wore: "wear", worn: "wear", drank: "drink", drunk: "drink", swam: "swim", sang: "sing", rode: "ride",
  caught: "catch", fought: "fight", led: "lead", lent: "lend", read: "read", put: "put", cut: "cut", hit: "hit", let: "let",
};

const normEn = (s: string) =>
  s
    .toLowerCase()
    .replace(/[’‘`]/g, "'")
    .replace(/n't\b/g, " not")
    .replace(/'re\b/g, " are")
    .replace(/'m\b/g, " am")
    .replace(/'ve\b/g, " have")
    .replace(/'ll\b/g, " will")
    .replace(/'d\b/g, " would")
    .replace(/'s\b/g, "")
    .replace(/[^a-z0-9 ]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
const words = (s: string) => normEn(s).split(" ").filter(Boolean);

/** A rough lemma: enough to see "goes / went / go" or "schools / school" as one word. */
export function lemma(w: string): string {
  if (IRREGULAR[w]) return IRREGULAR[w];
  if (w.length > 5 && w.endsWith("ing")) return w.slice(0, -3).replace(/(.)\1$/, "$1");
  if (w.length > 4 && w.endsWith("ied")) return `${w.slice(0, -3)}y`;
  if (w.length > 4 && w.endsWith("ed")) return w.slice(0, -2).replace(/(.)\1$/, "$1");
  if (w.length > 4 && w.endsWith("ies")) return `${w.slice(0, -3)}y`;
  if (w.length > 4 && /(ch|sh|ss|x)es$/.test(w)) return w.slice(0, -2);
  if (w.length > 3 && w.endsWith("s") && !w.endsWith("ss")) return w.slice(0, -1);
  return w;
}
/** Time words: they say when, not what — two sentences sharing "last night" are not one template. */
const TIME = new Set(
  "yesterday tomorrow tonight morning evening afternoon night day week month year weekend ago last next time minute hour monday tuesday wednesday thursday friday saturday sunday spring summer autumn winter".split(" "),
);
/** Content words of a sentence, as lemmas (function words, time words and numbers left out). */
const content = (s: string) =>
  new Set(words(s).filter((w) => !FUNCTION.has(w) && !/^\d+$/.test(w)).map(lemma).filter((w) => w.length > 2 && !TIME.has(w)));
/** All words as lemmas. */
const lemmas = (s: string) => new Set(words(s).map(lemma));
/**
 * The frame of a sentence: function words stay, every run of content words becomes "_" ("What are you going to wear to
 * the wedding?" → "what are you going to _ to the _"). Two sentences with one frame are one template (T3b).
 */
export const skeleton = (s: string) =>
  words(s)
    .map((w) => (FUNCTION.has(w) ? w : "_"))
    .join(" ")
    .replace(/_( _)+/g, "_");

/** Uzbek words cut to a stem: the root stays, most suffixes go (enough for "the same sentence" checks). */
const normUz = (s: string) =>
  s
    .toLowerCase()
    .replace(/[ʻʼ'‘’`]/g, "")
    .replace(/[^a-zа-яё0-9 ]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
const stemsUz = (s: string) => new Set(normUz(s).split(" ").filter((w) => w.length > 1).map((w) => w.slice(0, 5)));

function share(a: Set<string>, b: Set<string>): number {
  let n = 0;
  for (const x of a) if (b.has(x)) n++;
  return n / Math.max(a.size, b.size, 1);
}
function common(a: Set<string>, b: Set<string>): string[] {
  return [...a].filter((x) => b.has(x));
}

/** Tense markers (S2): the question or the answer must show the section's tense. */
const V3 =
  "been|done|gone|seen|eaten|made|taken|given|written|bought|found|told|said|left|lost|met|had|known|read|heard|kept|spent|sent|built|chosen|broken|forgotten|grown|won|paid|brought|taught|run|cut|put|become|come|got|flown|driven|worn|begun|fallen|understood|spoken|stolen|woken|ridden|risen|shaken|hidden|frozen|sung|swum|drunk|rung|shown|thrown|drawn|slept|felt|meant|lent|learnt|stood|held|fought|caught|thought|sold|shot|fed|led|sat|set|let|shut|hit|hurt|cost|quit|spread|laid|hung|stuck|dug|\\w+ed";
const TENSE_RE: Record<Tense, RegExp> = {
  "to-be": /\b(am|is|are|isn't|aren't)\b|'(m|s|re)\b/i,
  "there-is": /\bthere\b/i,
  can: /\b(can|can't)\b/i,
  "present-simple": /./,
  "present-continuous": /\b(am|is|are|'m|'s|'re|isn't|aren't)\s+([\w']+\s+){0,4}\w+ing\b/i,
  "past-simple": new RegExp(`\\b(did|didn't|was|were|wasn't|weren't|used to|could|couldn't|went|came|saw|took|gave|got|made|had|bought|told|said|left|fell|broke|taught|grew|won|drove|met|lost|thought|felt|\\w+ed)\\b`, "i"),
  "past-continuous": /\b(was|were|wasn't|weren't)\s+([\w']+\s+){0,4}\w+ing\b/i,
  "going-to": /\b(am|is|are|'m|'s|'re|isn't|aren't)\s+([\w']+\s+){0,4}going to\b/i,
  "future-arrangement": /\b(am|is|are|'m|'s|'re|isn't|aren't)\s+([\w']+\s+){0,4}\w+ing\b/i,
  "future-will": /\b(will|won't|'ll|shall)\b/i,
  "present-perfect": new RegExp(`\\b(have|has|haven't|hasn't|'ve|'s)\\s+([\\w']+\\s+){0,4}(${V3})\\b`, "i"),
  "present-perfect-continuous": /\b(have|has|haven't|hasn't|'ve|'s)\s+([\w']+\s+){0,4}been\s+\w+ing\b/i,
  "past-perfect": new RegExp(`\\b(had|hadn't|'d)\\s+([\\w']+\\s+){0,4}(${V3})\\b`, "i"),
  "past-perfect-continuous": /\b(had|hadn't|'d)\s+([\w']+\s+){0,4}been\s+\w+ing\b/i,
  "future-continuous": /\b(will|won't|'ll)\s+([\w']+\s+){0,4}be\s+\w+ing\b/i,
  "future-perfect": new RegExp(`\\b(will|won't|'ll)\\s+([\\w']+\\s+){0,4}have\\s+(${V3})\\b`, "i"),
  "future-perfect-continuous": /\b(will|won't|'ll)\s+([\w']+\s+){0,4}have been\s+\w+ing\b/i,
};

const shown = (en: string[]) => en.find((x) => !x.startsWith("~")) ?? "";
const uzLetters = (text: string) => OKINA.test(text) || ASCII_TUTUQ.test(text);

export interface PracticeData {
  conversation: ConversationSection[];
  idioms: Record<PracticeLevel, Idiom[]>;
  translation: TranslationTopic[];
  writing?: WritingSample[];
  lessons: Record<string, StationLesson>;
  /** all lessons incl. those off the map: their words count as known vocabulary */
  wordLessons?: Record<string, StationLesson>;
  /** module node ids in learning order (for LEVEL_RULES) */
  order: string[];
  /** Cambridge word lists (manba/tashqi/wordlists.json); without them the vocabulary check is skipped */
  words?: WordLists;
  /** irregular verb forms → base form (went → go) */
  irregular?: Record<string, string>;
  /** theme workbooks: their sentences to learn by heart, each at the level it is marked with */
  themes?: Record<string, { memorize: { title: string; items: { en: string; uz: string; level: "A1" | "A2" | "B1" }[] }[] }>;
  /** «Farqlar» (docs/farqlar-mezonlari.md): every sentence joins the checks; each difference is held to its `after` station */
  differences?: Difference[];
  /** the placement test of «Darajani aniqlash»: six new sentences per line of the main map */
  placement?: PlacementItem[];
  /** «Soʻz boyligi»: everyday words by topic */
  vocabulary?: VocabSet[];
}

/** Stative verbs never take -ing in the differences (M3), except in a sentence shown as a mistake. */
const STATIVE_ING = /\b(am|is|are|was|were|'m|'s|'re|be|been)\s+(not\s+)?(knowing|liking|wanting|needing|understanding|believing|meaning|belonging|preferring|owning|remembering|seeming|hating)\b/i;
/** Test items per difference: 8, or two per form when there are five forms. */
export const diffQuizCount = (forms: number) => Math.max(8, forms * 2);

export function checkPractice(d: PracticeData): PracticeIssue[] {
  const issues: PracticeIssue[] = [];
  const err = (lesson: string, at: string, message: string) => issues.push({ severity: "error", lesson, at, message });
  const warn = (lesson: string, at: string, message: string) => issues.push({ severity: "warning", lesson, at, message });

  const en: Sentence[] = [];
  const uz: Sentence[] = [];
  /** words of an idiom: an idiom example may use them whatever their level */
  const idiomWords = new Map<string, string>();
  const add = (list: Sentence[], level: PracticeLevel, at: string, item: string, text: string, writing = false) => list.push({ at, item, level, text, writing });

  // ── counts and per-item rules ──
  for (const level of ["A1", "A2", "B1", "B2"] as PracticeLevel[]) {
    const conv = d.conversation.filter((s) => s.level === level);
    const n = conv.reduce((k, s) => k + s.pairs.length, 0);
    if (n !== CONV_COUNTS[level]) err(`suhbat ${level}`, "count", `${n} pairs, expected ${CONV_COUNTS[level]}`);
    const idioms = d.idioms[level] ?? [];
    if (idioms.length !== COUNTS.idioms) err(`idioma ${level}`, "count", `${idioms.length} idioms, expected ${COUNTS.idioms}`);
  }

  d.conversation.forEach((sec) =>
    sec.pairs.forEach((p, k) => {
      const at = `suhbat ${sec.level} ${sec.tense} #${k + 1}`;
      add(en, sec.level, `${at} q`, at, p.q);
      add(en, sec.level, `${at} a`, at, p.a);
      add(uz, sec.level, `${at} q`, at, p.qUz);
      add(uz, sec.level, `${at} a`, at, p.aUz);
      if (!TENSE_RE[sec.tense].test(`${p.q} ${p.a}`)) err(at, "tense", `no ${sec.tense} form in "${p.q} / ${p.a}"`);
      const lim = CONV_LENGTH[sec.level];
      if (words(p.q).length > lim.q) warn(at, "length", `question ${words(p.q).length} words (${sec.level}: ≤ ${lim.q}): "${p.q}"`);
      if (words(p.a).length > lim.a) warn(at, "length", `answer ${words(p.a).length} words (${sec.level}: ≤ ${lim.a}): "${p.a}"`);
      if (sec.level === "A1" && p.a.split(/(?<=[.!?])\s+/).filter((x) => words(x).length > 0).length > 2) warn(at, "length", `A1 answer: at most 2 sentences: "${p.a}"`);
    }),
  );
  for (const level of ["A1", "A2", "B1", "B2"] as PracticeLevel[]) {
    const seen = new Set<string>();
    (d.idioms[level] ?? []).forEach((x, k) => {
      const at = `idioma ${level} #${k + 1}`;
      const key = normEn(x.idiom);
      if (seen.has(key)) err(at, "idiom", `"${x.idiom}" twice`);
      seen.add(key);
      for (const other of ["A1", "A2", "B1", "B2"] as PracticeLevel[])
        if (other !== level && (d.idioms[other] ?? []).some((y) => normEn(y.idiom) === key) && other < level) err(at, "idiom", `"${x.idiom}" is also in ${other}`);
      add(en, level, `${at} example`, at, x.example);
      idiomWords.set(`${at} example`, x.idiom);
      add(uz, level, `${at} example`, at, x.exampleUz);
      if (!x.usage.trim() || !x.meaning.trim()) err(at, "usage", "meaning and usage are required");
      for (const [k2, v] of Object.entries({ meaning: x.meaning, usage: x.usage, exampleUz: x.exampleUz, uzLike: x.uzLike ?? "" }))
        if (uzLetters(v)) err(at, k2, `Uzbek letters: use ʻ (U+02BB) and ʼ (U+02BC) in "${v}"`);
    });
  }
  // translation topics (docs/daraja-mezoni.md §5): one per module station of A1–B1, ≥ 20 each way, only the grammar taught so far
  const topicLimit: { at: string; text: string; station: string }[] = [];
  const topicIds = new Set<string>();
  for (const id of d.order) if (!d.translation.some((t) => t.station === id)) err(`tarjima ${id}`, "count", "no translation topic for this station");
  for (const tr of d.translation) {
    const [lo, hi] = TR_LENGTH[tr.level];
    const name = `tarjima ${tr.id}`;
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(tr.id) || topicIds.has(tr.id)) err(name, "id", "the id must be a unique lower-case slug");
    topicIds.add(tr.id);
    if (tr.station ? !d.order.includes(tr.station) : !tr.title) err(name, "station", "needs a station of the map or a title");
    if (tr.toEn.length < TRANSLATION_MIN) err(name, "count", `${tr.toEn.length} uz→en, at least ${TRANSLATION_MIN}`);
    if (tr.toUz.length < TRANSLATION_MIN) err(name, "count", `${tr.toUz.length} en→uz, at least ${TRANSLATION_MIN}`);
    const one = (at: string, text: string, textUz: string) => {
      en.push({ at, item: at, level: tr.level, text, topic: tr.id });
      uz.push({ at, item: at, level: tr.level, text: textUz, topic: tr.id });
      const n = words(text).length;
      if (n < lo || n > hi) warn(at, "length", `${n} words (${tr.level}: ${lo}–${hi}): "${text}"`);
      if (uzLetters(textUz)) err(at, "uz", `Uzbek letters: use ʻ (U+02BB) and ʼ (U+02BC) in "${textUz}"`);
      if (tr.station) topicLimit.push({ at, text, station: tr.station });
    };
    tr.toEn.forEach((x, k) => {
      const at = `${name} uz→en #${k + 1}`;
      one(at, shown(x.en), x.uz);
      const variants = x.en.map((v) => normEn(v.replace(/^~/, "")));
      if (new Set(variants).size !== variants.length) warn(at, "answers", "the same accepted answer twice");
    });
    tr.toUz.forEach((x, k) => one(`${name} en→uz #${k + 1}`, x.en, x.uz));
  }
  // writing samples: every sentence of a sample joins the repetition checks (a sample is one item); fixed letter
  // formulas are learned as they are, so they may repeat
  const FORMULA = new Set(["dear sir or madam", "hurmatli janob yoki xonim", "i look forward to hearing from you", "i look forward to your reply", "yours faithfully", "yours sincerely"]);
  if (d.writing) {
    const ids = new Set<string>();
    for (const level of ["A1", "A2", "B1", "B2"] as PracticeLevel[]) {
      const n = d.writing.filter((w) => w.level === level).length;
      if (n !== COUNTS.writing) err(`yozish ${level}`, "count", `${n} samples, expected ${COUNTS.writing}`);
    }
    for (const w of d.writing) {
      const at = `yozish ${w.level} ${w.id}`;
      if (ids.has(w.id)) err(at, "id", "the same id twice");
      ids.add(w.id);
      if (w.sample.length !== w.sampleUz.length) err(at, "uz", `${w.sample.length} paragraphs, ${w.sampleUz.length} translated`);
      const n = words(w.sample.join(" ")).length;
      if (n < w.words[0] || n > w.words[1]) warn(at, "length", `${n} words (${w.level}: ${w.words[0]}–${w.words[1]})`);
      if (w.phrases.length < 3 || w.checklist.length < 3) err(at, "parts", "at least 3 phrases and 3 checklist items");
      for (const v of [w.title, w.task, ...w.sampleUz, ...w.phrases.map((x) => x.uz), ...w.checklist])
        if (uzLetters(v)) err(at, "uz", `Uzbek letters: use ʻ (U+02BB) and ʼ (U+02BC) in "${v}"`);
      w.sample.forEach((para, k) =>
        para
          .split(/(?<=[.!?])\s+/)
          .filter((x) => words(x).length >= 4 && !FORMULA.has(normEn(x)))
          .forEach((x, j) => add(en, w.level, `${at} ¶${k + 1}.${j + 1}`, at, x, true)),
      );
      w.sampleUz.forEach((para, k) =>
        para
          .split(/(?<=[.!?])\s+/)
          .filter((x) => normUz(x).split(" ").length >= 4 && !FORMULA.has(normUz(x)))
          .forEach((x, j) => add(uz, w.level, `${at} ¶${k + 1}.${j + 1}`, at, x, true)),
      );
    }
  }
  // theme workbooks: the sentences to learn by heart (docs/daraja-mezoni.md §4); `[ ]` marks a personal part
  if (d.themes)
    for (const [id, wk] of Object.entries(d.themes))
      wk.memorize.forEach((g, gi) =>
        g.items.forEach((x, k) => {
          const at = `tema ${id} ${gi + 1} #${k + 1}`;
          const text = x.en.replace(/\[|\]/g, "");
          add(en, x.level, at, at, text);
          add(uz, x.level, at, at, x.uz.replace(/\[|\]/g, ""));
          const n = words(text).length;
          if (n > LENGTH[x.level][1]) warn(at, "length", `${n} words (${x.level}: at most ${LENGTH[x.level][1]}): "${text}"`);
        }),
      );
  // «Farqlar»: structure (docs/farqlar-mezonlari.md §3), meaning rules M2 / M3 / M6, sentences into the common checks
  const diffLimit: { at: string; text: string; after: string }[] = [];
  if (d.differences) {
    const ids = new Set<string>();
    const strip = (x: string) => x.replace(/\[|\]/g, "");
    /** the prompt with an option in its gap; "'ll buy" joins the word before it (I'll buy) */
    const fill = (prompt: string, option: string) => (option.startsWith("'") ? prompt.replace(/\s?___/g, option) : prompt.replace(/___/g, option));
    const lower = (x: string) => strip(x).toLowerCase().replace(/[’‘]/g, "'");
    /** Uzbek text without its quoted English («o'clock», *I am go*): only the Uzbek words are checked for ʻ / ʼ */
    const uzOnly = (x: string) => x.replace(/«[^»]*»/g, "").replace(/\*[^*]*\*/g, "");
    for (const f of d.differences) {
      const at = `farq ${f.id}`;
      const lv = f.level as PracticeLevel;
      if (ids.has(f.id)) err(at, "id", "the same id twice");
      ids.add(f.id);
      if (!d.order.includes(f.after)) err(at, "after", `${f.after} is not a station`);
      else if (!f.after.startsWith(`${f.level}-`)) err(at, "after", `${f.after} is not on the ${f.level} line`);
      for (const st of f.stations)
        if (!d.order.includes(st)) err(at, "stations", `${st} is not a station`);
        else if (d.order.indexOf(st) > d.order.indexOf(f.after)) err(at, "stations", `${st} comes after ${f.after}`);
      const n = f.forms.length;
      if (n < 2 || n > 5) err(at, "forms", `${n} forms (2–5)`);
      f.forms.forEach((x, k) => {
        if (!x.name.trim() || !x.formula.trim() || !x.use.trim() || !x.uz.trim()) err(at, "forms", `form ${k + 1}: name, formula, use and uz are required`);
        if (x.signals.length < 2) err(at, "forms", `form ${k + 1} "${x.name}": at least 2 signals`);
      });
      // scene: one line per form, in order; one item (its lines are a deliberate set, M5)
      if (f.scene.length !== n || f.scene.some((x, k) => x.form !== k)) err(at, "scene", `one line per form, in the order of the forms`);
      const sceneUz = new Set<string>();
      f.scene.forEach((x, k) => {
        const where = `${at} scene #${k + 1}`;
        const key = normUz(x.uz);
        if (sceneUz.has(key)) err(where, "M6", `the same Uzbek as another line of the scene: "${x.uz}"`);
        sceneUz.add(key);
        const sig = [...x.why.matchAll(/«([^»]+)»/g)].map((m) => m[1].toLowerCase());
        if (sig.length === 0 || !sig.some((s2) => lower(x.en).includes(s2))) err(where, "M2", `"why" must quote a signal of the sentence in «…»: "${x.en}" — ${x.why}`);
        add(en, lv, where, `${at} scene`, strip(x.en));
        add(uz, lv, where, `${at} scene`, x.uz);
        diffLimit.push({ at: where, text: strip(x.en), after: f.after });
      });
      for (let k = 0; k < n; k++) {
        const c = f.examples.filter((x) => x.form === k).length;
        if (c !== 2) err(at, "examples", `form ${k + 1}: ${c} examples, expected 2`);
      }
      f.examples.forEach((x, k) => {
        const where = `${at} example #${k + 1}`;
        add(en, lv, where, where, strip(x.en));
        add(uz, lv, where, where, x.uz);
        diffLimit.push({ at: where, text: strip(x.en), after: f.after });
      });
      if (f.mistakes.length !== 3) err(at, "mistakes", `${f.mistakes.length} mistakes, expected 3`);
      f.mistakes.forEach((x, k) => {
        const where = `${at} mistake #${k + 1}`;
        if (normEn(x.wrong) === normEn(x.right)) err(where, "mistakes", "wrong and right are the same");
        add(en, lv, where, where, strip(x.right));
        diffLimit.push({ at: where, text: strip(x.right), after: f.after });
        if (uzLetters(uzOnly(x.why))) err(where, "uz", `Uzbek letters: use ʻ (U+02BB) and ʼ (U+02BC) in "${x.why}"`);
      });
      const want = diffQuizCount(n);
      if (f.quiz.length !== want) err(at, "quiz", `${f.quiz.length} test items, expected ${want}`);
      for (let k = 0; k < n; k++) {
        const c = f.quiz.filter((q) => q.form === k).length;
        if (c < 2) err(at, "quiz", `form ${k + 1} "${f.forms[k]?.name}" is the answer ${c} times (≥ 2)`);
      }
      f.quiz.forEach((q, k) => {
        const where = `${at} quiz #${k + 1}`;
        if (!q.prompt.includes("___")) err(where, "quiz", `no ___ gap: "${q.prompt}"`);
        if (q.answer < 0 || q.answer >= q.options.length) err(where, "quiz", "answer out of range");
        if (new Set(q.options.map((o) => o.toLowerCase())).size !== q.options.length) err(where, "quiz", "the same option twice");
        if (q.options.length < 2) err(where, "quiz", "at least 2 options");
        const sig = [...q.explain.matchAll(/«([^»]+)»/g)].map((m) => m[1].toLowerCase());
        if (sig.length === 0 || !sig.some((s2) => lower(q.prompt).includes(s2))) err(where, "M2", `the explanation must quote a signal of the prompt in «…»: "${q.prompt}" — ${q.explain}`);
        if (uzLetters(uzOnly(q.explain)) || (q.uz && uzLetters(q.uz))) err(where, "uz", "Uzbek letters: use ʻ (U+02BB) and ʼ (U+02BC)");
        const right = fill(q.prompt, q.options[q.answer] ?? "");
        add(en, lv, where, where, right);
        if (q.uz) add(uz, lv, where, where, q.uz);
        // every option, filled in, stays inside the difference's grammar (a distractor may not teach a later form)
        for (const o of q.options) diffLimit.push({ at: where, text: fill(q.prompt, o), after: f.after });
        for (const o of q.options) if (STATIVE_ING.test(fill(q.prompt, o))) err(where, "M3", `a stative verb with -ing: "${fill(q.prompt, o)}"`);
      });
      for (const x of [...f.scene, ...f.examples, ...f.mistakes.map((m) => ({ en: m.right }))])
        if (STATIVE_ING.test(strip(x.en))) err(at, "M3", `a stative verb with -ing: "${x.en}"`);
      for (const v of [f.title, f.idea, f.uzNote, ...f.forms.flatMap((x) => [x.use, x.uz]), ...f.scene.map((x) => x.why)])
        if (uzLetters(uzOnly(v))) err(at, "uz", `Uzbek letters: use ʻ (U+02BB) and ʼ (U+02BC) in "${v}"`);
    }
  }

  // ── the placement test (src/content/placement): new sentences too, each at its line's level ──
  if (d.placement) {
    const LINE_LEVEL: PracticeLevel[] = ["A1", "A2", "B1"];
    const perLine = LINE_LEVEL.map(() => 0);
    d.placement.forEach((x, k) => {
      const at = `placement #${k + 1}`;
      const lv = LINE_LEVEL[x.line];
      if (!lv) return err(at, "line", `line ${x.line} (0–${LINE_LEVEL.length - 1})`);
      perLine[x.line] += 1;
      if (!d.order.includes(x.station)) err(at, "station", `${x.station} is not a station`);
      else if (!x.station.startsWith(`${lv}-`)) err(at, "station", `${x.station} is not on the ${lv} line`);
      if (new Set(x.options).size !== 3) err(at, "options", "three different options");
      if ((x.prompt.match(/___/g) ?? []).length !== 1) err(at, "prompt", "one ___ gap");
      const text = x.options[0].startsWith("'") ? x.prompt.replace(/\s?___/, x.options[0]) : x.prompt.replace("___", x.options[0]);
      add(en, lv, at, at, text);
      add(uz, lv, `${at} uz`, at, x.uz);
      if (uzLetters(x.explain)) err(at, "uz", `Uzbek letters: use ʻ (U+02BB) and ʼ (U+02BC) in "${x.explain}"`);
    });
    perLine.forEach((n, i) => n !== 6 && err(`placement line ${i + 1}`, "count", `${n} questions (6)`));
  }

  // ── «Soʻz boyligi» (src/content/vocabulary): stable set ids, every word once, Uzbek letters ──
  if (d.vocabulary) {
    const ids = new Set<string>();
    const seen = new Map<string, string>();
    for (const set of d.vocabulary) {
      const at = `sozlar ${set.id}`;
      if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(set.id) || ids.has(set.id)) err(at, "id", "the id must be a unique lower-case slug");
      ids.add(set.id);
      if (set.words.length < 10) warn(at, "count", `${set.words.length} words (at least 10)`);
      for (const s of [set.title, ...set.words.flatMap((x) => [x.uz, x.hint ?? ""])]) if (uzLetters(s)) err(at, "uz", `Uzbek letters: use ʻ (U+02BB) and ʼ (U+02BC) in "${s}"`);
      for (const x of set.words) {
        const key = x.en.toLowerCase();
        if (!x.en.trim() || !x.uz.trim()) err(at, "word", "en and uz are required");
        if (seen.has(key)) err(at, "T1", `"${x.en}" is also in ${seen.get(key)}`);
        seen.set(key, at);
      }
    }
  }

  for (const s of uz) if (uzLetters(s.text)) err(s.item, s.at.slice(s.item.length).trim() || "uz", `Uzbek letters: use ʻ (U+02BB) and ʼ (U+02BC) in "${s.text}"`);

  // ── level grammar (A1–B1: forms a later station teaches) ──
  const pos = (id: string | null) => (id === null ? Infinity : d.order.indexOf(id) === -1 ? Infinity : d.order.indexOf(id));
  const last: Partial<Record<PracticeLevel, number>> = {};
  for (const level of ["A1", "A2", "B1"] as PracticeLevel[]) last[level] = Math.max(...d.order.map((id, k) => (id.startsWith(`${level}-`) ? k : -1)));
  for (const s of en) {
    const max = last[s.level];
    if (max === undefined) continue;
    for (const r of LEVEL_RULES) if ((r.from?.startsWith("A1-") && !d.order.includes(r.from) ? -1 : pos(r.from)) > max && r.re.test(s.text)) warn(s.at, "level", `${r.what} is above ${s.level}: "${s.text}"`);
  }
  // a translation topic: no form of a later station; on the A1 line also none of the A1 forms that left the map
  for (const x of topicLimit) {
    const max = pos(x.station);
    const a1 = x.station.startsWith("A1-");
    for (const r of LEVEL_RULES) if ((r.from?.startsWith("A1-") && !d.order.includes(r.from) ? (a1 ? Infinity : -1) : pos(r.from)) > max && r.re.test(x.text)) warn(x.at, "topic", `${r.what} comes after ${x.station}: "${x.text}"`);
  }
  // A1 anywhere else in the practice section: no tense or comparison that the A1 line does not teach (2026-12-10)
  const A1_OFF = new Set(["A1-12", "A1-28", "A1-29", "A1-30", "A1-31", "A1-32", "A1-33", "A1-34", "A1-35", "A1-38"]);
  for (const s of en)
    if (s.level === "A1" && !s.topic && !s.at.startsWith("farq ") && !s.at.startsWith("placement"))
      for (const r of LEVEL_RULES) if (r.from && A1_OFF.has(r.from) && !d.order.includes(r.from) && r.re.test(s.text)) warn(s.at, "a1-line", `${r.what} is not on the A1 line: "${s.text}"`);
  for (const x of diffLimit) {
    const max = pos(x.after);
    // A1 stations that left the map (2026-12-09) count as taught before A2
    for (const r of LEVEL_RULES) if ((r.from?.startsWith("A1-") && !d.order.includes(r.from) ? -1 : pos(r.from)) > max && r.re.test(x.text)) err(x.at, "D1", `${r.what} comes after ${x.after}: "${x.text}"`);
  }
  for (const s of en)
    if (s.at.startsWith("farq ")) {
      const n = words(s.text).length;
      const [lo, hi] = LENGTH[s.level];
      if (n < lo || n > hi) warn(s.at, "length", `${n} words (${s.level}: ${lo}–${hi}): "${s.text}"`);
    }
  // ── A1 sentence structure: one clause, or clauses joined by and / but / or / so / because ──
  for (const s of en) {
    if (s.level !== "A1") continue;
    for (const part of s.text.split(/(?<=[.!?])\s+/)) {
      const m = part.match(A1_CLAUSE);
      if (m && !A1_CLAUSE_OK.test(part)) warn(s.at, "clause", `"${m[1]} …" clause is A2: "${part}"`);
    }
  }

  // ── vocabulary (A1–B1): every word in the level's word list (docs/daraja-mezoni.md §2.2) ──
  if (d.words) {
    const lessonText: Record<"A1" | "A2" | "B1", string[]> = { A1: [], A2: [], B1: [] };
    for (const [id, l] of Object.entries(d.wordLessons ?? d.lessons)) {
      const lv = id.slice(0, 2).toUpperCase() as "A1" | "A2" | "B1";
      if (!lessonText[lv]) continue;
      const t = lessonText[lv];
      l.examples.forEach((g) => g.items.forEach((x) => t.push(x.en.replace(/\[|\]/g, ""))));
      l.rules.forEach((r) => r.examples?.forEach((x) => t.push(x.en.replace(/\[|\]/g, ""))));
    }
    const known = levelWords(d.words, lessonText);
    const irr = d.irregular ?? {};
    for (const set of d.vocabulary ?? [])
      for (const x of set.words) {
        const level = x.level ?? set.level;
        const above = wordsAbove(x.en, level, known, irr);
        if (above.length) warn(`sozlar ${set.id}`, "vocab", `${above.join(", ")} — above ${level}: "${x.en}"`);
      }
    for (const s of en) {
      const skip = new Set((idiomWords.get(s.at) ?? "").toLowerCase().match(/[a-z]+/g) ?? []);
      const above = wordsAbove(s.text, s.level, known, irr).filter((w) => !skip.has(w));
      if (above.length) warn(s.at, "vocab", `${above.join(", ")} — above ${s.level}: "${s.text}"`);
    }
  }

  // ── T1 / T2 / T3 inside the collection (English) ──
  const prepared = en.map((s) => ({ ...s, n: normEn(s.text), w: new Set(words(s.text)), l: lemmas(s.text), c: content(s.text), k: skeleton(s.text) }));
  /** the collection a sentence belongs to, for the frame check: one level of one file (questions apart from answers) */
  const group = (at: string) => at.replace(/ #\d+/, "").replace(/ (present|past|future|going)[\w-]*/, "").replace(/ example$/, "");
  /** translation: the same sentence = nearly the same words AND the same content words ("The milk is hot" / "The milk is not hot") */
  const looseSame = (all: number, a: Set<string>, b: Set<string>) => all >= 0.75 && a.size > 0 && b.size > 0 && share(a, b) >= 0.75;
  const frames = new Map<string, string[]>();
  for (let a = 0; a < prepared.length; a++)
    for (let b = a + 1; b < prepared.length; b++) {
      const A = prepared[a];
      const B = prepared[b];
      if (A.item === B.item) continue;
      if (A.n === B.n) {
        err(A.at, "T1", `the same sentence as ${B.at}: "${A.text}"`);
        continue;
      }
      const loose = A.topic !== undefined || B.topic !== undefined;
      // cheap bounds first: the share can never pass min / max of the sizes
      const ratio = Math.min(A.w.size, B.w.size) / Math.max(A.w.size, B.w.size, 1);
      if (ratio < TEMPLATE_WORDS) continue;
      const all = share(A.w, B.w);
      const both = common(A.c, B.c);
      if (loose ? A.w.size >= 5 && B.w.size >= 5 && looseSame(all, A.c, B.c) : A.w.size >= 3 && B.w.size >= 3 && (all >= 0.8 || (all >= SAME_SHARE && both.length >= 1))) {
        err(A.at, "T2", `almost the same as ${B.at}: "${A.text}" / "${B.text}"`);
        continue;
      }
      // T3 for translation: only inside one topic — two topics drill two forms, so one situation may serve both
      if (loose && A.topic !== B.topic) continue;
      if (both.length >= TEMPLATE_MIN + (loose ? 1 : 0) && both.length / Math.min(A.c.size, B.c.size) >= TEMPLATE_SHARE && share(A.l, B.l) >= TEMPLATE_WORDS) {
        err(A.at, "T3", `one template with ${B.at} (${both.join(", ")}): "${A.text}" / "${B.text}"`);
        continue;
      }
      if (!loose && A.k === B.k && A.k.split(" ").filter((x) => x !== "_").length >= 3 && group(A.at) === group(B.at))
        warn(A.at, "T3b", `one frame "${A.k}" with ${B.at}: "${A.text}" / "${B.text}"`);
    }
  // translation: one frame at most three times in a topic
  for (const s of prepared)
    if (s.topic && s.k.split(" ").filter((x) => x !== "_").length >= 3) {
      const key = `${s.topic} ${s.k}`;
      frames.set(key, [...(frames.get(key) ?? []), s.text]);
    }
  for (const [key, list] of frames) if (list.length > TR_FRAME_MAX[key.slice(0, 2).toUpperCase() as PracticeLevel]) warn(`tarjima ${key.split(" ")[0]}`, "T3b", `one frame ${list.length} times: ${list.join(" / ")}`);

  // ── T1 / T2 inside the collection (Uzbek) ──
  const preparedUz = uz.map((s) => ({ ...s, n: normUz(s.text), st: stemsUz(s.text) }));
  for (let a = 0; a < preparedUz.length; a++)
    for (let b = a + 1; b < preparedUz.length; b++) {
      const A = preparedUz[a];
      const B = preparedUz[b];
      if (A.item === B.item) continue;
      const loose = A.topic !== undefined || B.topic !== undefined;
      if (A.n === B.n) err(A.at, "T1 uz", `the same Uzbek sentence as ${B.at}: "${A.text}"`);
      else if (A.st.size >= (loose ? 4 : 3) && B.st.size >= (loose ? 4 : 3) && share(A.st, B.st) >= (loose ? 0.8 : 0.7)) err(A.at, "T2 uz", `almost the same as ${B.at}: "${A.text}" / "${B.text}"`);
    }

  // ── T4: the same opening in a level ──
  const openings = new Map<string, string[]>();
  for (const s of en) {
    // writing samples and «Farqlar» (where the form itself opens the sentence) are left out
    if (s.writing || s.topic || s.at.startsWith("farq ")) continue;
    const key = `${s.level} ${words(s.text).slice(0, 3).join(" ")}`;
    if (words(s.text).length < 4) continue;
    openings.set(key, [...(openings.get(key) ?? []), s.at]);
  }
  for (const [key, ats] of openings) if (ats.length > OPENING_MAX) warn(key.slice(0, 2), "T4", `${ats.length} sentences start with "${key.slice(3)}…": ${ats.join("; ")}`);

  // ── T5: the same four-word chunk ──
  const chunks = new Map<string, Set<string>>();
  for (const s of en) {
    const w = words(s.text);
    for (let k = 0; k + 4 <= w.length; k++) {
      const g = w.slice(k, k + 4);
      if (g.filter((x) => !FUNCTION.has(x)).length < 2) continue;
      const key = g.join(" ");
      chunks.set(key, (chunks.get(key) ?? new Set()).add(s.item));
    }
  }
  for (const [key, items] of chunks) if (items.size > ([...items].some((x) => x.startsWith("tarjima")) ? 5 : 2)) warn([...items][0], "T5", `"${key}" in ${items.size} items: ${[...items].join("; ")}`);

  // ── T6: the station lessons' sentences ──
  const lessonSentences: { at: string; text: string; n: string; w: Set<string>; c: Set<string> }[] = [];
  for (const [id, l] of Object.entries(d.lessons)) {
    const push = (at: string, raw: string) => {
      const text = raw.replace(/\[|\]/g, "");
      lessonSentences.push({ at: `${id} ${at}`, text, n: normEn(text), w: new Set(words(text)), c: content(text) });
    };
    l.rules.forEach((r) => r.examples?.forEach((x) => push("rule", x.en)));
    l.examples.forEach((g) => g.items.forEach((x) => push("example", x.en)));
    l.quiz.forEach((q) => push("quiz", q.prompt.includes("___") ? q.prompt.replace(/___/g, q.options[q.answer] ?? "") : q.prompt));
    l.practice?.translate?.forEach((x) => push("translate", shown(x.en)));
    l.practice?.fix?.forEach((x) => push("fix", shown(x.right)));
    l.practice?.order?.forEach((x) => push("order", x.answer));
    l.practice?.speaking?.forEach((x) => push("speaking", x.q));
  }
  for (const A of prepared)
    for (const B of lessonSentences) {
      if (A.n === B.n) {
        err(A.at, "T6", `the same sentence as lesson ${B.at}: "${A.text}"`);
        break;
      }
      const all = share(A.w, B.w);
      if (A.topic !== undefined ? A.w.size >= 6 && B.w.size >= 6 && looseSame(all, A.c, B.c) : A.w.size >= 4 && B.w.size >= 4 && (all >= 0.8 || (all >= SAME_SHARE && common(A.c, B.c).length >= 2))) {
        err(A.at, "T6", `almost the same as lesson ${B.at}: "${A.text}" / "${B.text}"`);
        break;
      }
    }

  return issues;
}
