"use client";

import Link from "next/link";
import { useState } from "react";
import { Gap } from "@/components/lesson/QuizPanel";
import { shuffle } from "@/components/practice/ui";
import { t } from "@/i18n";
import { lineColor } from "@/lib/lines";
import { PASS, dayKey, dueMistakes, quizActions, subjectOf, useQuizData, type Mistake } from "@/lib/quiz-store";
import { useHydrated } from "@/lib/user-store";

const M = t.mistakes;
/** at most this many questions in one sitting: a short daily review beats a long one */
const SESSION = 20;
const c = lineColor(0);
/** scales whose order means something are never shuffled (as in the lesson test) */
const FIXED_SCALES = ["True|False|Not given", "True|False"];

interface Card {
  id: string;
  m: Mistake;
}

function shuffledOptions(m: Mistake): Mistake {
  if (FIXED_SCALES.includes(m.options.join("|"))) return m;
  const order = shuffle(m.options.map((_, i) => i));
  return { ...m, options: order.map((i) => m.options[i]), answer: order.indexOf(m.answer) };
}

/** whole days from `today` to `day` (both "YYYY-MM-DD") */
function daysFrom(today: string, day: string): number {
  const utc = (s: string) => {
    const [y, mo, d] = s.split("-").map(Number);
    return Date.UTC(y, mo - 1, d);
  };
  return Math.round((utc(day) - utc(today)) / 86_400_000);
}

const btnPrimary = "inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 font-semibold text-paper transition-opacity hover:opacity-85";
const btn = "inline-flex items-center gap-2 rounded-full border border-rule-2 px-4 py-2 text-sm font-semibold text-ink transition-colors hover:border-ink";
const h2 = "text-xs font-bold uppercase tracking-[0.14em] text-ink-3";

/**
 * The mistakes notebook of one subject (lib/quiz-store): what is asked today, the tests worth taking again, and every
 * question with its answer. A review sitting asks today's questions one by one; each answer moves the question at once.
 */
export function MistakesNotebook({ subjectId, lang, mapHref }: { subjectId: string; lang?: string; mapHref: string }) {
  const hydrated = useHydrated();
  const data = useQuizData();
  const [session, setSession] = useState<Card[] | null>(null);
  /** a new sitting is a new Session (the same single question asked again must start fresh) */
  const [round, setRound] = useState(0);
  if (!hydrated) return <div className="h-40" aria-hidden="true" />;

  const today = dayKey();
  const all = Object.entries(data.mistakes)
    .filter(([, m]) => subjectOf(m.src) === subjectId)
    .sort((a, b) => a[1].due.localeCompare(b[1].due) || b[1].added.localeCompare(a[1].added));
  const due = dueMistakes(data, subjectId, today);
  const weak = Object.entries(data.results)
    .filter(([k, r]) => subjectOf(k) === subjectId && r.best < r.n * PASS)
    .sort((a, b) => b[1].at.localeCompare(a[1].at));
  const learned = data.learned[subjectId] ?? 0;
  const start = () => {
    setSession(shuffle(dueMistakes(data, subjectId)).slice(0, SESSION).map(([id, m]) => ({ id, m: shuffledOptions(m) })));
    setRound((r) => r + 1);
  };

  if (session) return <Session key={round} cards={session} subjectId={subjectId} lang={lang} onAgain={start} onExit={() => setSession(null)} />;

  const nextDue = all.find(([, m]) => m.due > today)?.[1].due;
  const stats = [
    { label: M.stats.total, value: all.length },
    { label: M.stats.due, value: due.length },
    { label: M.stats.learned, value: learned },
  ];

  return (
    <div className="space-y-10">
      <section aria-label={M.title} className="rounded-2xl border border-rule bg-card">
        <ul className="grid grid-cols-3 border-b border-rule">
          {stats.map((s, i) => (
            <li key={s.label} className={`px-4 py-4 sm:px-5 ${i > 0 ? "border-l border-rule" : ""}`}>
              <p className="tabular text-2xl font-extrabold text-ink">{s.value}</p>
              <p className="mt-0.5 text-sm text-ink-3">{s.label}</p>
            </li>
          ))}
        </ul>
        <div className="p-5 sm:p-6">
          {due.length > 0 ? (
            <button type="button" onClick={start} className={btnPrimary}>
              {M.start(Math.min(due.length, SESSION))} <span aria-hidden="true">→</span>
            </button>
          ) : all.length > 0 ? (
            <p className="font-semibold text-ink">{M.noneDue(M.when(nextDue ? daysFrom(today, nextDue) : 1))}</p>
          ) : (
            <div>
              <p className="text-ink-2">{M.empty}</p>
              <Link href={mapHref} className={`${btn} mt-4`}>
                {M.emptyCta} <span aria-hidden="true">→</span>
              </Link>
            </div>
          )}
        </div>
      </section>

      {weak.length > 0 && (
        <section aria-labelledby="weak-title">
          <h2 id="weak-title" className={h2}>
            {M.weakTitle}
          </h2>
          <p className="mt-2 text-sm text-ink-2">{M.weakText}</p>
          <ul className="mt-3 divide-y divide-rule rounded-2xl border border-rule bg-card">
            {weak.map(([k, r]) => (
              <li key={k}>
                <Link href={r.href} className="group flex items-center justify-between gap-3 px-4 py-3">
                  <span className="min-w-0 font-semibold text-ink group-hover:underline">{r.title}</span>
                  <span className="tabular shrink-0 text-sm text-danger">
                    {M.weakScore(r.best, r.n)} <span aria-hidden="true">→</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {all.length > 0 && (
        <details className="group rounded-2xl border border-rule bg-card">
          <summary className="cursor-pointer list-none px-5 py-4 font-bold text-ink [&::-webkit-details-marker]:hidden">
            <span aria-hidden="true" className="mr-2 inline-block transition-transform group-open:rotate-90">
              ›
            </span>
            {M.allTitle(all.length)}
          </summary>
          <ul className="divide-y divide-rule border-t border-rule">
            {all.map(([id, m]) => (
              <li key={id} className="px-5 py-3.5 text-sm">
                <div className="flex items-start justify-between gap-3">
                  <p className="min-w-0 font-semibold text-ink">
                    <Gap text={m.prompt} fill={m.options[m.answer]} c={c} lang={lang} />
                  </p>
                  <button type="button" onClick={() => quizActions.remove(id)} aria-label={M.removeLabel(m.prompt)} className="shrink-0 rounded-full px-2 py-0.5 text-xs font-semibold text-ink-3 hover:bg-card-2 hover:text-ink">
                    {M.remove}
                  </button>
                </div>
                {!m.prompt.includes("___") && (
                  <p className="mt-0.5 font-semibold text-ok" lang={lang}>
                    ✓ {m.options[m.answer]}
                  </p>
                )}
                {m.uz && <p className="mt-0.5 text-ink-3">{m.uz}</p>}
                <p className="mt-1 text-ink-2">{m.explain}</p>
                <p className="mt-1 text-xs text-ink-3">
                  <Link href={m.href} className="underline underline-offset-4 hover:text-ink">
                    {m.title}
                  </Link>{" "}
                  · {M.box[m.box]} · {M.when(daysFrom(today, m.due))}
                </p>
              </li>
            ))}
          </ul>
        </details>
      )}

      <p className="text-xs text-ink-3">{M.local}</p>
    </div>
  );
}

/** One review sitting: today's questions one by one; every answer is saved at once (leaving halfway loses nothing). */
function Session({ cards, subjectId, lang, onAgain, onExit }: { cards: Card[]; subjectId: string; lang?: string; onAgain: () => void; onExit: () => void }) {
  const data = useQuizData();
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [ok, setOk] = useState(0);

  if (i >= cards.length) {
    const left = dueMistakes(data, subjectId).length;
    return (
      <div className="rounded-2xl border border-rule bg-card p-6" role="status">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-ink-3">{t.lesson.resultTitle}</p>
        <p className="tabular mt-1 text-3xl font-extrabold text-ink">
          {ok} / {cards.length}
        </p>
        <p className="mt-1 text-ink-2">{M.sessionDone(ok, cards.length)}</p>
        <p className="mt-2 font-semibold text-ink">{M.sessionNext(left)}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {left > 0 && (
            <button type="button" onClick={onAgain} className={btnPrimary}>
              {M.again} <span aria-hidden="true">→</span>
            </button>
          )}
          <button type="button" onClick={onExit} className={btn}>
            {M.title}
          </button>
        </div>
      </div>
    );
  }

  const { id, m } = cards[i];
  const pick = (k: number) => {
    if (picked !== null) return;
    setPicked(k);
    if (k === m.answer) setOk((n) => n + 1);
    quizActions.answer(id, k === m.answer);
  };
  const wide = m.options.every((o) => o.length <= 24);

  return (
    <div className="rounded-2xl border border-rule bg-card p-5 sm:p-7">
      <div className="flex items-center gap-3">
        <div className="h-2 flex-1 overflow-hidden rounded-full bg-rule" aria-hidden="true">
          <div className="h-full rounded-full transition-[width]" style={{ width: `${(i / cards.length) * 100}%`, background: c.base }} />
        </div>
        <p className="tabular shrink-0 text-sm font-semibold text-ink-3">{t.lesson.question(i + 1, cards.length)}</p>
      </div>

      <div key={id} className="mt-6">
        <p className="text-xl font-extrabold text-ink sm:text-2xl">
          <Gap text={m.prompt} fill={picked !== null ? m.options[m.answer] : null} c={c} lang={lang} />
        </p>
        {m.uz && <p className="mt-1 text-sm text-ink-3">{m.uz}</p>}

        <div className={`mt-4 grid gap-2 ${wide ? "sm:grid-cols-3" : ""}`} role="group" aria-label={t.lesson.question(i + 1, cards.length)}>
          {m.options.map((o, k) => {
            const state = picked === null ? "idle" : k === m.answer ? "right" : k === picked ? "wrong" : "off";
            return (
              <button
                key={o}
                type="button"
                lang={lang}
                onClick={() => pick(k)}
                disabled={picked !== null}
                className={`flex items-center gap-2 rounded-xl border-2 px-3 py-3 text-left font-bold transition-colors ${
                  state === "idle" ? "border-rule bg-paper text-ink hover:border-ink" : state === "right" ? "border-ok bg-ok-soft text-ink" : state === "wrong" ? "border-danger text-ink" : "border-rule text-ink-3"
                }`}
              >
                <span aria-hidden="true" className="tabular flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-rule-2 text-xs">
                  {state === "right" ? "✓" : state === "wrong" ? "✕" : String.fromCharCode(65 + k)}
                </span>
                {o}
              </button>
            );
          })}
        </div>

        <div aria-live="polite">
          {picked !== null && (
            <div className={`mt-4 rounded-xl px-4 py-3 text-sm ${picked === m.answer ? "bg-ok-soft" : "border border-danger bg-paper"}`}>
              <p className={`font-bold ${picked === m.answer ? "text-ok" : "text-danger"}`}>
                {picked === m.answer ? t.lesson.correct : `${t.lesson.wrong}. ${t.lesson.rightAnswer(m.options[m.answer])}`}
              </p>
              <p className="mt-1 text-ink-2">{m.explain}</p>
              <p className="mt-2 text-ink-3">
                {M.from}:{" "}
                <Link href={m.href} className="font-semibold text-ink underline underline-offset-4 hover:no-underline">
                  {m.title}
                </Link>
              </p>
            </div>
          )}
        </div>

        <div className="mt-5 flex flex-wrap justify-between gap-2">
          <button type="button" onClick={onExit} className={btn}>
            {M.title}
          </button>
          <button
            type="button"
            disabled={picked === null}
            onClick={() => {
              setPicked(null);
              setI(i + 1);
            }}
            className="rounded-full bg-ink px-5 py-2 text-sm font-semibold text-paper disabled:opacity-40"
          >
            {i === cards.length - 1 ? t.lesson.finish : t.lesson.nextQuestion} <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </div>
  );
}
