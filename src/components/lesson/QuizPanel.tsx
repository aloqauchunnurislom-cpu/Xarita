"use client";

import Link from "next/link";
import { Fragment, useState } from "react";
import type { QuizQuestion } from "@/content/lessons/types";
import { t } from "@/i18n";
import { Uz } from "@/components/ui/Uz";
import type { LineColor } from "@/lib/lines";
import { PASS, quizActions, type QuizResult, type QuizTrack } from "@/lib/quiz-store";
import { Marked } from "./Marked";
import { NextStation, type LessonNav } from "./NextStation";

/**
 * A short test, one question at a time: pick an answer → it is checked at once with a one-line reason → next.
 * The dots above are the test's own little line (green = right, red = wrong). With `track` the finished test is kept in
 * this browser (lib/quiz-store: best and last score, wrong answers into the mistakes notebook); nothing is sent.
 */
/** A scale whose order means something (True / False / Not given): it is never shuffled. */
const FIXED_SCALES = ["True|False|Not given", "True|False"];

/** The options in a new order (the panel only renders after a click, so this never runs on the server). */
function shuffled(quiz: QuizQuestion[]): QuizQuestion[] {
  return quiz.map((q) => {
    if (FIXED_SCALES.includes(q.options.join("|"))) return q;
    const order = q.options.map((_, i) => i);
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    return { ...q, options: order.map((i) => q.options[i]), answer: order.indexOf(q.answer) };
  });
}

/** `backLabel` replaces "Qoidalarni qayta oʻqish" (a reading text goes back to the text, not to rules). */
export function QuizPanel({
  quiz: source,
  c,
  onRules,
  nav,
  backLabel,
  lang = "en",
  track,
}: {
  quiz: QuizQuestion[];
  c: LineColor;
  onRules: () => void;
  nav?: LessonNav;
  backLabel?: string;
  /** language of the prompts and options; undefined = the page's (Uzbek, math lessons) */
  lang?: string;
  /** keep the result (and the mistakes) of this test */
  track?: QuizTrack;
}) {
  const [quiz, setQuiz] = useState(() => shuffled(source));
  const [at, setAt] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(() => quiz.map(() => null));
  const [finished, setFinished] = useState(false);
  /** the saved result before this attempt (undefined = not tracked or not finished yet) */
  const [prev, setPrev] = useState<QuizResult | null | undefined>(undefined);
  const q = quiz[at];
  const picked = answers[at];
  const right = answers.filter((a, i) => a === quiz[i].answer).length;

  const pick = (k: number) => {
    if (picked !== null) return;
    setAnswers((a) => a.map((v, i) => (i === at ? k : v)));
  };
  const restart = () => {
    setQuiz(shuffled(source));
    setAnswers(quiz.map(() => null));
    setAt(0);
    setFinished(false);
    setPrev(undefined);
  };
  const finish = () => {
    if (track) setPrev(quizActions.finish(track, quiz, answers));
    setFinished(true);
  };

  return (
    <div>
      {/* progress: one stop per question */}
      <ol className="flex flex-wrap gap-1.5" aria-label={t.lesson.parts[2].label}>
        {quiz.map((qq, i) => {
          const a = answers[i];
          const state = a === null ? (i === at && !finished ? "here" : "todo") : a === qq.answer ? "ok" : "bad";
          return (
            <li
              key={i}
              aria-label={`${i + 1}`}
              className={`h-2.5 flex-1 rounded-full transition-colors ${state === "here" ? "lesson-here" : ""}`}
              style={{
                minWidth: "1rem",
                background: state === "ok" ? "var(--ok)" : state === "bad" ? "var(--danger)" : state === "here" ? c.base : "var(--rule)",
              }}
            />
          );
        })}
      </ol>

      {finished ? (
        <Result quiz={quiz} answers={answers} right={right} c={c} onRetry={restart} onRules={onRules} nav={nav} backLabel={backLabel} lang={lang} track={track} prev={prev} />
      ) : (
        <div key={at} className="lesson-slide from-right mt-5">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-ink-3">{t.lesson.question(at + 1, quiz.length)}</p>
          <p className="mt-2 text-xl font-extrabold text-ink sm:text-2xl">
            <Gap text={q.prompt} fill={picked !== null ? q.options[q.answer] : null} c={c} lang={lang} />
          </p>
          {q.uz && (lang === "en" ? <Uz>{q.uz}</Uz> : <p className="mt-1 text-sm text-ink-3">{q.uz}</p>)}

          <div className="mt-4 grid gap-2 sm:grid-cols-3" role="group" aria-label={t.lesson.question(at + 1, quiz.length)}>
            {q.options.map((o, k) => {
              const isRight = k === q.answer;
              const state = picked === null ? "idle" : isRight ? "right" : k === picked ? "wrong" : "off";
              return (
                <button
                  key={o}
                  type="button"
                  lang={lang}
                  onClick={() => pick(k)}
                  disabled={picked !== null}
                  className={`flex items-center gap-2 rounded-xl border-2 px-3 py-3 text-left font-bold transition-colors ${
                    state === "idle"
                      ? "border-rule bg-paper text-ink hover:border-ink"
                      : state === "right"
                        ? "lesson-pop border-ok bg-ok-soft text-ink"
                        : state === "wrong"
                          ? "lesson-shake border-danger text-ink"
                          : "border-rule text-ink-3"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="tabular flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs"
                    style={
                      state === "right"
                        ? { background: "var(--ok)", borderColor: "var(--ok)", color: "var(--paper)" }
                        : state === "wrong"
                          ? { background: "var(--danger)", borderColor: "var(--danger)", color: "var(--paper)" }
                          : { borderColor: "var(--rule-2)" }
                    }
                  >
                    {state === "right" ? "✓" : state === "wrong" ? "✕" : String.fromCharCode(65 + k)}
                  </span>
                  {o}
                </button>
              );
            })}
          </div>

          <div aria-live="polite">
            {picked !== null && (
              <div className={`lesson-row mt-4 rounded-xl px-4 py-3 text-sm ${picked === q.answer ? "bg-ok-soft" : "border border-danger bg-paper"}`}>
                <p className={`font-bold ${picked === q.answer ? "text-ok" : "text-danger"}`}>
                  {picked === q.answer ? t.lesson.correct : `${t.lesson.wrong}. ${t.lesson.rightAnswer(q.options[q.answer])}`}
                </p>
                <p className="mt-1 text-ink-2">{q.explain}</p>
              </div>
            )}
          </div>

          <div className="mt-5 flex justify-end">
            <button
              type="button"
              disabled={picked === null}
              onClick={() => (at === quiz.length - 1 ? finish() : setAt(at + 1))}
              className="rounded-full bg-ink px-5 py-2 text-sm font-semibold text-paper disabled:opacity-40"
            >
              {at === quiz.length - 1 ? t.lesson.finish : t.lesson.nextQuestion} <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * The prompt with its gaps: empty slots until answered, then the right words in them. A prompt may have several gaps;
 * its answer then names one word per gap, split by " / " ("I ___ coffee. My sister ___ tea." ← "drink / drinks").
 */
export function Gap({ text, fill, c, lang }: { text: string; fill: string | null; c: LineColor; lang?: string }) {
  const parts = text.split("___");
  if (parts.length === 1) return <span>{text}</span>;
  const gaps = parts.length - 1;
  const words = fill === null ? [] : gaps > 1 && fill.split(" / ").length === gaps ? fill.split(" / ") : [fill];
  // a contraction fills the gap without the space before it: "I ___ a tea" + "'d like" → "I'd like a tea"
  const glued = (i: number) => fill !== null && i < gaps && (words[i] ?? "").startsWith("'");
  return (
    <span lang={lang}>
      {parts.map((part, i) => (
        <Fragment key={i}>
          {glued(i) ? part.replace(/\s+$/, "") : part}
          {i < gaps &&
            (fill !== null ? (
              <span className="lesson-swap inline-block">
                <Marked text={`[${words[i] ?? "…"}]`} c={c} />
              </span>
            ) : (
              <span className="inline-block min-w-[3.5rem] border-b-[3px] border-dashed align-baseline" style={{ borderColor: c.base }} aria-label="___">
                &nbsp;
              </span>
            ))}
        </Fragment>
      ))}
    </span>
  );
}

function Result({
  quiz,
  answers,
  right,
  c,
  onRetry,
  onRules,
  nav,
  backLabel,
  lang,
  track,
  prev,
}: {
  quiz: QuizQuestion[];
  answers: (number | null)[];
  right: number;
  c: LineColor;
  onRetry: () => void;
  onRules: () => void;
  nav?: LessonNav;
  backLabel?: string;
  lang?: string;
  track?: QuizTrack;
  prev?: QuizResult | null;
}) {
  const n = quiz.length;
  const r = 34;
  const len = 2 * Math.PI * r;
  const wrong = quiz.map((q, i) => ({ q, a: answers[i] })).filter(({ q, a }) => a !== q.answer);
  return (
    <div className="lesson-slide from-right mt-5">
      <div className="flex flex-wrap items-center gap-5">
        <svg viewBox="0 0 80 80" className="h-24 w-24 shrink-0 -rotate-90" aria-hidden="true">
          <circle cx="40" cy="40" r={r} fill="none" stroke="var(--rule)" strokeWidth="8" />
          <circle
            className="lesson-ring"
            cx="40"
            cy="40"
            r={r}
            fill="none"
            stroke={c.base}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={len}
            strokeDashoffset={len * (1 - right / n)}
            style={{ "--len": len } as React.CSSProperties}
          />
        </svg>
        <div className="min-w-0 flex-1">
          <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-ink-3">{t.lesson.resultTitle}</h3>
          <p className="tabular mt-1 text-3xl font-extrabold text-ink">
            {right} / {n}
          </p>
          <p className="text-sm text-ink-2">{t.lesson.score(right, n)}</p>
          <p className="mt-2 font-semibold text-ink">{t.lesson.verdict(right, n)}</p>
          {prev && prev.n === n && <p className="mt-1 text-sm text-ink-3">{t.lesson.prevBest(prev.best, n, right > prev.best)}</p>}
        </div>
      </div>

      {wrong.length > 0 && (
        <div className="mt-6">
          <h4 className="text-xs font-bold uppercase tracking-[0.14em] text-ink-3">{t.lesson.mistakes}</h4>
          <ul className="mt-2 space-y-2">
            {wrong.map(({ q, a }, i) => (
              <li key={q.prompt} className="lesson-row rounded-xl border border-rule bg-paper px-3 py-2.5 text-sm" style={{ "--d": `${i * 70}ms` } as React.CSSProperties}>
                <p className="font-semibold text-ink">
                  <Gap text={q.prompt} fill={q.options[q.answer]} c={c} lang={lang} />
                </p>
                <p className="mt-0.5 text-ink-3">
                  {t.lesson.yourAnswer}: <s lang={lang} className="text-danger">{a === null ? "—" : q.options[a]}</s> · {q.explain}
                </p>
              </li>
            ))}
          </ul>
          {track?.notebook && (
            <p className="mt-3 text-sm text-ink-2">
              {t.lesson.savedToNotebook(wrong.length)}{" "}
              <Link href={track.notebookHref} className="font-semibold text-ink underline underline-offset-4 hover:no-underline">
                {t.mistakes.title} <span aria-hidden="true">→</span>
              </Link>
            </p>
          )}
        </div>
      )}

      <div className="mt-6 flex flex-wrap justify-end gap-2">
        <button type="button" onClick={onRules} className="rounded-full border border-rule-2 px-4 py-2 text-sm font-semibold text-ink hover:border-ink">
          {backLabel ?? t.lesson.rereadRules}
        </button>
        <button
          type="button"
          onClick={onRetry}
          className={`rounded-full px-5 py-2 text-sm font-semibold ${nav && right >= n * PASS ? "border border-rule-2 text-ink hover:border-ink" : "bg-ink text-paper"}`}
        >
          {t.lesson.retry}
        </button>
        {nav && <NextStation nav={nav} passed={right >= n * PASS} />}
      </div>
    </div>
  );
}
