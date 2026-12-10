"use client";

import { useState } from "react";
import type { LessonPractice, QuizQuestion } from "@/content/lessons/types";
import { t } from "@/i18n";
import { Uz } from "@/components/ui/Uz";
import type { LineColor } from "@/lib/lines";
import type { QuizTrack } from "@/lib/quiz-store";
import { Marked } from "./Marked";
import type { LessonNav } from "./NextStation";
import { QuizPanel } from "./QuizPanel";

type Kind = "quiz" | "translate" | "fix" | "order" | "speaking" | "solve";

/**
 * "Bilimni sinash": the multiple-choice test plus the other practice kinds a lesson has (translate, fix the mistake,
 * word order, speaking), as small tabs. Only the test's result is kept (with `track`, lib/quiz-store); nothing is sent.
 */
export function TestHub({
  quiz,
  practice,
  c,
  onRules,
  nav,
  lang = "en",
  tech = false,
  track,
}: {
  quiz: QuizQuestion[];
  practice?: LessonPractice;
  c: LineColor;
  onRules: () => void;
  nav?: LessonNav;
  /** undefined in math lessons (Uzbek page text) */
  lang?: string;
  /** a Linux lesson: the "solve" items are questions with answers (Savol-javob) */
  tech?: boolean;
  track?: QuizTrack;
}) {
  const kinds: Kind[] = ["quiz", ...(["translate", "fix", "order", "speaking", "solve"] as const).filter((k) => (practice?.[k]?.length ?? 0) > 0)];
  const [kind, setKind] = useState<Kind>("quiz");

  return (
    <div>
      {kinds.length > 1 && (
        <div className="relative -mx-1 mb-5 flex gap-1.5 overflow-x-auto px-1 pb-1" role="group" aria-label={t.lesson.practiceTabsLabel}>
          {kinds.map((k) => (
            <button
              key={k}
              type="button"
              aria-pressed={kind === k}
              onClick={() => setKind(k)}
              className={`shrink-0 rounded-full border px-3 py-1 text-sm font-semibold transition-colors ${kind === k ? "border-ink bg-ink text-paper" : "border-rule-2 text-ink hover:border-ink"}`}
            >
              {tech && k === "solve" ? t.lesson.solveTech : t.lesson.practiceTabs[k]}
            </button>
          ))}
        </div>
      )}
      <div key={kind} className="lesson-slide from-right">
        {kind === "quiz" && <QuizPanel quiz={quiz} c={c} onRules={onRules} nav={nav} lang={lang} track={track} />}
        {kind !== "quiz" && <p className="mb-4 text-sm text-ink-2">{tech && kind === "solve" ? t.lesson.solveTechHint : t.lesson.practiceHint[kind]}</p>}
        {kind === "translate" && (
          <ol className="space-y-3">
            {practice!.translate!.map((it, i) => (
              <TypeCard key={i} n={i + 1} prompt={<span className="font-semibold text-ink">{it.uz}</span>} answers={it.en} c={c} />
            ))}
          </ol>
        )}
        {kind === "fix" && (
          <ol className="space-y-3">
            {practice!.fix!.map((it, i) => (
              <TypeCard
                key={i}
                n={i + 1}
                prompt={
                  <span lang="en" className="font-semibold text-ink">
                    <span aria-hidden="true" className="mr-1.5 text-danger">✗</span>
                    <s className="decoration-danger decoration-2">{it.wrong}</s>
                  </span>
                }
                answers={it.right}
                explain={it.explain}
                c={c}
              />
            ))}
          </ol>
        )}
        {kind === "order" && (
          <ol className="space-y-3">
            {practice!.order!.map((it, i) => (
              <OrderCard key={i} n={i + 1} words={it.words} answer={it.answer} c={c} />
            ))}
          </ol>
        )}
        {kind === "solve" && (
          <ol className="space-y-3">
            {practice!.solve!.map((it, i) => (
              <SolveCard key={i} n={i + 1} q={it.q} a={it.a} steps={it.steps} c={c} />
            ))}
          </ol>
        )}
        {kind === "speaking" && (
          <ol className="space-y-3">
            {practice!.speaking!.map((it, i) => (
              <SpeakCard key={i} n={i + 1} q={it.q} uz={it.uz} sample={it.sample} c={c} />
            ))}
          </ol>
        )}
      </div>
    </div>
  );
}

const CONTRACTIONS: [RegExp, string][] = [
  // 's before got is has, not is: She's got a cat, Malika's got two brothers (A1-12 teaches 's got)
  [/\b(\w+)'s got\b/g, "$1 has got"],
  // "is been" is never English: She's been waiting = has been (B1-04)
  [/\b(he|she|it|that|what|where|who|there|here|how)'s been\b/g, "$1 has been"],
  [/\bi'm\b/g, "i am"],
  [/\b(you|we|they)'re\b/g, "$1 are"],
  [/\b(i|you|we|they|who|there)'ve\b/g, "$1 have"],
  [/\b(i|you|he|she|it|we|they|there|that|who)'ll\b/g, "$1 will"],
  [/\bcan't\b/g, "cannot"],
  [/\bcan not\b/g, "cannot"],
  [/\bwon't\b/g, "will not"],
  [/\bshan't\b/g, "shall not"],
  [/\b(\w+)n't\b/g, "$1 not"],
];

/** Contractions with two readings: he's = he is / he has (She's seen it. It's made here.), I'd = I had / I would. */
const AMBIGUOUS: [RegExp, string[]][] = [
  [/\b(he|she|it|that|what|where|who|there|here|how)'s\b/, ["is", "has"]],
  [/\b(i|you|he|she|it|we|they|who|there|that)'d\b/, ["had", "would"]],
];

/** Compare answers loosely: case, punctuation, spaces and contractions (isn't = is not) don't matter. */
/**
 * Words that mean the same thing in a typed answer (plan §9, Z2-2; widened 2026-12-10 by user request: like / love …):
 * family words, British / American words and spelling, everyday synonyms. Both sides of a comparison are normalised,
 * so either word is right.
 */
const SAME_WORD: Record<string, string> = {
  mum: "mother", mom: "mother", mummy: "mother", dad: "father", daddy: "father", movie: "film", movies: "films",
  grandma: "grandmother", granny: "grandmother", grandad: "grandfather", granddad: "grandfather", grandpa: "grandfather",
  kid: "child", kids: "children", pupil: "student", pupils: "students",
  center: "centre", color: "colour", colors: "colours", favorite: "favourite", gray: "grey", theater: "theatre",
  traveling: "travelling", traveled: "travelled", kilometers: "kilometres", kilometer: "kilometre", meters: "metres",
  apologize: "apologise", apologized: "apologised", realize: "realise", practice: "practise", neighbor: "neighbour",
  neighbors: "neighbours", program: "programme", ok: "okay",
  // the same meaning
  love: "like", loves: "likes", loved: "liked", sick: "ill", smart: "clever", large: "big", begin: "start", begins: "starts", began: "started",
  ends: "finishes", ended: "finished", flat: "apartment", flats: "apartments", lift: "elevator", tv: "television",
  bike: "bicycle", bikes: "bicycles", soccer: "football", store: "shop", stores: "shops", pants: "trousers", vacation: "holiday",
  hi: "hello", bye: "goodbye", difficult: "hard", tall: "high", really: "very", phones: "calls", arrives: "comes", arrive: "come",
  // "on Sunday" = "on Sundays"; "in the evening" = "in the evenings"
  mondays: "monday", tuesdays: "tuesday", wednesdays: "wednesday", thursdays: "thursday", fridays: "friday", saturdays: "saturday",
  sundays: "sunday", mornings: "morning", evenings: "evening", afternoons: "afternoon", weekends: "weekend",
};
const NUMBERS = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty".split(" ");

/** Whole phrases that mean the same. */
const SAME_PHRASE: [RegExp, string][] = [
  [/\bo'?clock\b/g, ""],
  [/\b(little|younger|small) (brother|sister)/g, "younger $2"],
  [/\b(older|elder|big) (brother|sister)/g, "older $2"],
  [/\beat (breakfast|lunch|dinner)\b/g, "have $1"],
  [/\beats (breakfast|lunch|dinner)\b/g, "has $1"],
  [/\bate (breakfast|lunch|dinner)\b/g, "had $1"],
  [/\bwake up\b/g, "get up"],
  [/\bwakes up\b/g, "gets up"],
  [/\bwoke up\b/g, "got up"],
  [/\b(a lot|lots)\b/g, "a lot"],
  [/\byears old\b/g, ""],
  [/\bat the moment\b|\bright now\b/g, "now"],
  [/\b(next to|beside|by) the\b/g, "near the"],
];

export function normalize(s: string): string {
  let x = s
    .toLowerCase()
    .replace(/[’‘`ʻʼ]/g, "'")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
  for (const [re, to] of CONTRACTIONS) x = x.replace(re, to);
  x = x
    .replace(/[^a-z0-9' ]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .split(" ")
    .map((w) => (Object.hasOwn(SAME_WORD, w) ? SAME_WORD[w] : /^\d{1,2}$/.test(w) && NUMBERS[Number(w)] ? NUMBERS[Number(w)] : w))
    .join(" ");
  for (const [re, to] of SAME_PHRASE) x = x.replace(re, to);
  return x.replace(/\s+/g, " ").trim();
}

/** Every full reading of a sentence: one per meaning of each ambiguous contraction (a handful at most). */
function readings(s: string): string[] {
  let out = [normalize(s)];
  for (const [re, words] of AMBIGUOUS)
    for (let guard = 0; guard < 4 && out.some((x) => re.test(x)); guard++)
      out = out.flatMap((x) => (re.test(x) ? words.map((w) => x.replace(re, `$1 ${w}`)) : [x]));
  return out;
}

/** "my younger brother" without its adjective: Uzbek «ukam» is often just "my brother" in English. */
const sibling = (s: string) => s.replace(/\b(younger|older) (brother|sister)/g, "$2");

/** True when two sentences can be read the same way (She's seen it = She has seen it; I'd gone = I had gone). */
export function sameAnswer(a: string, b: string): boolean {
  const ra = readings(a);
  // the adjective may be left out on one side, but younger ≠ older
  return readings(b).some((x) => ra.some((y) => x === y || (sibling(x) === y) || x === sibling(y)));
}

/**
 * What to look at in a wrong answer (user request 2026-12-10: learners correct it themselves): the learner's own words, each
 * marked right or wrong against the closest accepted answer, and how many words are missing.
 */
export function answerHints(value: string, answers: string[]): { words: { text: string; ok: boolean }[]; missing: number } {
  const typed = value.trim().split(/\s+/).filter(Boolean);
  let best: { words: { text: string; ok: boolean }[]; missing: number; score: number } | null = null;
  for (const answer of answers) {
    const want = normalize(answer.replace(/^~/, "")).split(" ");
    // one typed word may read as two ("isn't" → is not): it is right when all of its words are
    const got = typed.map((w) => normalize(w).split(" ").filter(Boolean));
    const flat = got.flatMap((ws, i) => ws.map((w) => ({ w, i })));
    const n = flat.length;
    const m = want.length;
    const lcs = Array.from({ length: n + 1 }, () => new Array<number>(m + 1).fill(0));
    for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) lcs[i][j] = flat[i].w === want[j] ? lcs[i + 1][j + 1] + 1 : Math.max(lcs[i + 1][j], lcs[i][j + 1]);
    const right = new Set<number>();
    for (let i = 0, j = 0; i < n && j < m; ) {
      if (flat[i].w === want[j]) {
        right.add(i);
        i++;
        j++;
      } else if (lcs[i + 1][j] >= lcs[i][j + 1]) i++;
      else j++;
    }
    const score = lcs[0][0] * 2 - n - m;
    if (best && best.score >= score) continue;
    const wrong = new Set(flat.flatMap((f, k) => (right.has(k) ? [] : [f.i])));
    best = { words: typed.map((text, i) => ({ text, ok: !wrong.has(i) })), missing: Math.max(0, m - n), score };
  }
  return best ?? { words: [], missing: 0 };
}

const card = "rounded-xl border border-rule bg-paper px-3 py-3 sm:px-4";
const num = "tabular mr-2 text-sm font-bold text-ink-3";

/** Type the answer → check (loose match against every accepted answer), or just show it. */
function TypeCard({ n, prompt, answers, explain, c }: { n: number; prompt: React.ReactNode; answers: string[]; explain?: string; c: LineColor }) {
  const [value, setValue] = useState("");
  const [state, setState] = useState<"idle" | "ok" | "bad" | "shown">("idle");
  // "~answer" is accepted but not shown (a correct form from a later station); normalize() drops the "~"
  const shown = answers.filter((a) => !a.startsWith("~"));
  const check = () => {
    if (!value.trim()) return;
    setState(answers.some((a) => sameAnswer(a, value)) ? "ok" : "bad");
  };
  return (
    <li className={card}>
      <p>
        <span className={num}>{n}.</span>
        {prompt}
      </p>
      <form
        className="mt-2 flex flex-wrap gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          check();
        }}
      >
        <input
          lang="en"
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            if (state === "bad") setState("idle");
          }}
          placeholder={t.lesson.answerPlaceholder}
          aria-label={t.lesson.answerPlaceholder}
          autoComplete="off"
          autoCapitalize="sentences"
          spellCheck={false}
          className={`min-w-0 flex-1 rounded-lg border-2 bg-card px-3 py-2 text-ink outline-none transition-colors focus:border-ink ${state === "ok" ? "border-ok" : state === "bad" ? "lesson-shake border-danger" : "border-rule"}`}
        />
        <button type="submit" className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-paper">
          {t.lesson.check}
        </button>
        {state !== "ok" && state !== "shown" && (
          <button type="button" onClick={() => setState("shown")} className="rounded-full border border-rule-2 px-3 py-2 text-sm font-semibold text-ink hover:border-ink">
            {t.lesson.showAnswer}
          </button>
        )}
      </form>
      <div aria-live="polite">
        {state === "ok" && (
          <p className="lesson-row mt-2 text-sm font-bold text-ok">
            ✓ {t.lesson.correct} {explain && <span className="font-normal text-ink-2">{explain}</span>}
          </p>
        )}
        {state === "bad" && (
          <div className="lesson-row mt-2 text-sm">
            <p className="font-semibold text-danger">{t.lesson.tryAgain}</p>
            <p lang="en" className="mt-0.5 flex flex-wrap gap-x-1 text-ink">
              {answerHints(value, answers).words.map((w, k) => (w.ok ? <span key={k}>{w.text}</span> : <mark key={k} className="bg-transparent font-bold text-danger underline decoration-2 underline-offset-2">{w.text}</mark>))}
            </p>
          </div>
        )}
        {state === "shown" && (
          <p className="lesson-row mt-2 text-sm text-ink-2">
            {t.lesson.rightIs}{" "}
            <strong className="text-ink">
              <Marked text={`[${shown[0]}]`} c={c} lang="en" />
            </strong>
            {shown.length > 1 && <span lang="en" className="text-ink-3"> / {shown.slice(1).join(" / ")}</span>}
            {explain && <span className="block text-ink-3">{explain}</span>}
          </p>
        )}
      </div>
    </li>
  );
}

function shuffle<T>(xs: T[]): T[] {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Word chips: tap to add to the sentence, tap a placed word to take it back. */
function OrderCard({ n, words, answer, c }: { n: number; words: string[]; answer: string; c: LineColor }) {
  // the panel renders only after a click, so shuffling here never runs on the server
  const [pool] = useState(() => shuffle(words.map((w, i) => ({ w, i }))));
  const [picked, setPicked] = useState<number[]>([]);
  const [state, setState] = useState<"idle" | "ok" | "bad">("idle");
  const sentence = picked.map((i) => words[i]).join(" ");
  const full = picked.length === words.length;

  const add = (i: number) => {
    setPicked((p) => [...p, i]);
    setState("idle");
  };
  const remove = (i: number) => {
    setPicked((p) => p.filter((x) => x !== i));
    setState("idle");
  };

  return (
    <li className={card}>
      <p className="flex items-start">
        <span className={num}>{n}.</span>
        <span
          lang="en"
          className={`flex min-h-10 flex-1 flex-wrap items-center gap-1.5 rounded-lg border-2 border-dashed px-2 py-1.5 ${state === "ok" ? "border-ok" : state === "bad" ? "lesson-shake border-danger" : "border-rule-2"}`}
        >
          {picked.map((i) => (
            <button key={i} type="button" onClick={() => remove(i)} className="lesson-chip rounded-lg px-2.5 py-1 text-sm font-bold" style={{ background: c.base, color: c.fg }}>
              {words[i]}
            </button>
          ))}
        </span>
      </p>
      <div lang="en" className="mt-2 flex flex-wrap gap-1.5 pl-6">
        {pool.map(({ w, i }) =>
          picked.includes(i) ? (
            <span key={i} aria-hidden="true" className="rounded-lg border border-dashed border-rule px-2.5 py-1 text-sm text-transparent">
              {w}
            </span>
          ) : (
            <button key={i} type="button" onClick={() => add(i)} className="rounded-lg border border-rule-2 bg-card px-2.5 py-1 text-sm font-semibold text-ink hover:border-ink">
              {w}
            </button>
          ),
        )}
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-2 pl-6">
        <button
          type="button"
          disabled={!full}
          onClick={() => setState(normalize(sentence) === normalize(answer) ? "ok" : "bad")}
          className="rounded-full bg-ink px-4 py-1.5 text-sm font-semibold text-paper disabled:opacity-40"
        >
          {t.lesson.check}
        </button>
        {picked.length > 0 && (
          <button type="button" onClick={() => (setPicked([]), setState("idle"))} className="rounded-full border border-rule-2 px-3 py-1.5 text-sm font-semibold text-ink hover:border-ink">
            {t.lesson.reset}
          </button>
        )}
        <span aria-live="polite" className="text-sm">
          {state === "ok" && <span className="font-bold text-ok">✓ {t.lesson.correct}</span>}
          {state === "bad" && (
            <span className="text-ink-2">
              {t.lesson.rightIs} <strong lang="en" className="text-ink">{answer}</strong>
            </span>
          )}
        </span>
      </div>
    </li>
  );
}

/** A question to answer aloud; the sample answer stays hidden until asked for. */
/** A problem to solve on paper: the answer and its steps open on a click (math lessons). */
function SolveCard({ n, q, a, steps, c }: { n: number; q: string; a: string; steps?: string[]; c: LineColor }) {
  const [open, setOpen] = useState(false);
  return (
    <li className={card}>
      <p>
        <span className={num}>{n}.</span>
        <span className="font-semibold text-ink"><Marked text={q} c={c} /></span>
      </p>
      <div className="mt-2 pl-6">
        <button type="button" aria-expanded={open} onClick={() => setOpen((o) => !o)} className="text-sm font-semibold text-ink underline decoration-rule-2 underline-offset-4 hover:decoration-ink">
          {open ? t.lesson.solutionHide : t.lesson.solution}
        </button>
        {open && (
          <div className="lesson-row mt-1.5 rounded-lg border-l-4 bg-card px-3 py-2 text-sm text-ink-2" style={{ borderColor: c.base }}>
            {steps && steps.length > 0 && (
              <ol className="mb-1.5 list-decimal space-y-0.5 pl-5">
                {steps.map((st, k) => (
                  <li key={k}><Marked text={st} c={c} /></li>
                ))}
              </ol>
            )}
            <p className="font-semibold text-ink">
              {t.lesson.answerIs}: <Marked text={a} c={c} />
            </p>
          </div>
        )}
      </div>
    </li>
  );
}

function SpeakCard({ n, q, uz, sample, c }: { n: number; q: string; uz?: string; sample: string; c: LineColor }) {
  const [open, setOpen] = useState(false);
  return (
    <li className={card}>
      <p>
        <span className={num}>{n}.</span>
        <span lang="en" className="font-semibold text-ink">{q}</span>
      </p>
      {uz && (
        <div className="pl-6">
          <Uz>{uz}</Uz>
        </div>
      )}
      <div className="mt-2 pl-6">
        <button type="button" aria-expanded={open} onClick={() => setOpen((o) => !o)} className="text-sm font-semibold text-ink underline decoration-rule-2 underline-offset-4 hover:decoration-ink">
          {open ? t.lesson.sampleHide : t.lesson.sample}
        </button>
        {open && (
          <p lang="en" className="lesson-row mt-1.5 rounded-lg border-l-4 bg-card px-3 py-2 text-ink" style={{ borderColor: c.base }}>
            {sample}
          </p>
        )}
      </div>
    </li>
  );
}
