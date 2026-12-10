"use client";

import { useRef, useState } from "react";
import { answerHints, sameAnswer } from "@/components/lesson/PracticePanels";
import { SpeakButton } from "@/components/ui/SpeakButton";
import type { PracticeLevel, ToEnItem, ToUzItem } from "@/content/practice/types";
import { t } from "@/i18n";
import { Chips, RoundBar } from "./ui";

type Direction = "toEn" | "toUz";
const PART = 10;
const visible = (en: string[]) => en.filter((a) => !a.startsWith("~"));
const c = t.practice.translation;

type Item = { kind: "toEn"; x: ToEnItem } | { kind: "toUz"; x: ToUzItem };
/** The learner's work on one sentence; kept while the part is open, so every answer can be changed later. */
interface Answer {
  value: string;
  status: "idle" | "ok" | "bad";
  /** the model answer is open */
  open: boolean;
}
const EMPTY: Answer = { value: "", status: "idle", open: false };

/** Parts of ten; a short rest joins the last part (20 → 10 + 10, 23 → 10 + 13). */
function partsOf(n: number): [number, number][] {
  const count = Math.max(1, Math.floor(n / PART));
  return Array.from({ length: count }, (_, k): [number, number] => [k * PART, k === count - 1 ? n : (k + 1) * PART]);
}

/**
 * Translation practice of one topic (user request 2026-12-10): its sentences in order, from short to long, ten at a time.
 * Uzbek → English is typed and checked loosely (contractions, like / love, little / younger brother, British / American words);
 * a wrong answer shows which words to look at and is corrected in place. English → Uzbek: the learner compares with the model.
 * Earlier sentences stay open for changes. Nothing is saved.
 */
export function TranslationTrainer({ level, toEn, toUz, lang }: { level: PracticeLevel; toEn: ToEnItem[]; toUz: ToUzItem[]; lang: string }) {
  const [dir, setDir] = useState<Direction>("toEn");
  const [part, setPart] = useState(0);
  const items: Item[] = dir === "toEn" ? toEn.map((x) => ({ kind: "toEn", x })) : toUz.map((x) => ({ kind: "toUz", x }));
  const parts = partsOf(items.length);
  const range = parts[Math.min(part, parts.length - 1)];
  return (
    <div>
      <div className="flex flex-col gap-3">
        <Chips
          label={c.directionLabel}
          options={["toEn", "toUz"] as Direction[]}
          value={dir}
          onChange={(d) => {
            setDir(d);
            setPart(0);
          }}
          name={(d) => c.directions[d]}
        />
        {parts.length > 1 && <Chips label={c.partLabel} options={parts.map((_, k) => String(k))} value={String(part)} onChange={(k) => setPart(Number(k))} name={(k) => c.part(parts[Number(k)][0] + 1, parts[Number(k)][1])} />}
      </div>
      <p className="mt-4 text-sm text-ink-2">{dir === "toEn" ? c.toEnHint : c.toUzHint}</p>
      <div className="mt-4">
        <Part
          key={`${dir}-${part}`}
          items={items.slice(range[0], range[1])}
          level={level}
          lang={lang}
          next={parts[part + 1] && { label: c.nextPart(parts[part + 1][0] + 1, parts[part + 1][1]), go: () => setPart(part + 1) }}
        />
      </div>
    </div>
  );
}

const button = "rounded-full px-4 py-2 text-sm font-semibold";
const primary = `${button} bg-ink text-paper`;
const secondary = `${button} border border-rule-2 text-ink hover:border-ink`;

function Part({ items: all, level, lang, next }: { items: Item[]; level: PracticeLevel; lang: string; next?: { label: string; go: () => void } }) {
  // a round over the wrong ones works on a subset
  const [subset, setSubset] = useState<number[]>(() => all.map((_, k) => k));
  const [answers, setAnswers] = useState<Answer[]>(() => all.map(() => EMPTY));
  const [i, setI] = useState(0);
  const n = subset.length;
  const at = subset[i];
  const set = (patch: Partial<Answer>) => setAnswers((xs) => xs.map((x, k) => (k === at ? { ...x, ...patch } : x)));

  if (i >= n) {
    const ok = subset.filter((k) => answers[k].status === "ok").length;
    const wrong = subset.filter((k) => answers[k].status !== "ok");
    return (
      <div className="rounded-2xl border border-rule bg-card p-6" aria-live="polite">
        <p className="text-lg font-bold text-ink">{t.practice.score(ok, n)}</p>
        {wrong.length > 0 && (
          <ul className="mt-4 space-y-2 text-sm">
            {wrong.map((k) => {
              const it = all[k];
              return (
                <li key={k} className="rounded-xl border border-rule bg-paper px-3 py-2">
                  <span lang={it.kind === "toEn" ? undefined : lang} className="block text-ink-2">
                    {it.kind === "toEn" ? it.x.uz : it.x.en}
                  </span>
                  <span lang={it.kind === "toEn" ? lang : undefined} className="block font-semibold text-ink">
                    {it.kind === "toEn" ? visible(it.x.en)[0] : it.x.uz}
                  </span>
                </li>
              );
            })}
          </ul>
        )}
        <div className="mt-5 flex flex-wrap gap-2">
          {wrong.length > 0 && (
            <button
              type="button"
              className={primary}
              onClick={() => {
                setAnswers((xs) => xs.map((x, k) => (wrong.includes(k) ? EMPTY : x)));
                setSubset(wrong);
                setI(0);
              }}
            >
              {c.mistakes(wrong.length)}
            </button>
          )}
          {next && (
            <button type="button" className={wrong.length > 0 ? secondary : primary} onClick={next.go}>
              {next.label} <span aria-hidden="true">→</span>
            </button>
          )}
          <button type="button" className={secondary} onClick={() => setI(n - 1)}>
            {c.backToLast}
          </button>
          <button
            type="button"
            className={secondary}
            onClick={() => {
              setAnswers(all.map(() => EMPTY));
              setSubset(all.map((_, k) => k));
              setI(0);
            }}
          >
            {c.restart}
          </button>
        </div>
      </div>
    );
  }

  const item = all[at];
  const a = answers[at];
  const go = (d: 1 | -1) => setI((k) => Math.max(0, k + d));
  return (
    <div className="rounded-2xl border border-rule bg-card p-5 sm:p-7">
      <RoundBar i={i} n={n} level={level} />
      {item.kind === "toEn" ? (
        <ToEnCard key={at} x={item.x} a={a} set={set} lang={lang} onNext={() => go(1)} />
      ) : (
        <ToUzCard key={at} x={item.x} a={a} set={set} lang={lang} onNext={() => go(1)} />
      )}
      <div className="mt-6 flex items-center justify-between gap-2 border-t border-rule pt-4">
        <button type="button" onClick={() => go(-1)} disabled={i === 0} className={`${secondary} disabled:opacity-40`}>
          <span aria-hidden="true">←</span> {c.prev}
        </button>
        <button type="button" onClick={() => go(1)} className={a.status === "ok" ? primary : secondary}>
          {i === n - 1 ? c.finish : a.status === "ok" ? t.practice.next : c.skip} <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  );
}

function ToEnCard({ x, a, set, lang, onNext }: { x: ToEnItem; a: Answer; set: (p: Partial<Answer>) => void; lang: string; onNext: () => void }) {
  const input = useRef<HTMLInputElement>(null);
  const answers = visible(x.en);
  const check = () => {
    if (!a.value.trim()) return;
    // Enter on an answer that is already right goes on
    if (a.status === "ok") return onNext();
    if (x.en.some((y) => sameAnswer(y, a.value))) set({ status: "ok", open: true });
    else {
      set({ status: "bad" });
      input.current?.focus();
    }
  };
  const hints = a.status === "bad" ? answerHints(a.value, x.en) : null;
  const allFine = hints?.words.every((w) => w.ok);
  return (
    <div className="mt-6">
      <p className="text-2xl font-bold leading-snug text-ink">{x.uz}</p>
      <form
        className="mt-5 flex flex-col gap-2 sm:flex-row"
        onSubmit={(e) => {
          e.preventDefault();
          check();
        }}
      >
        <input
          ref={input}
          lang={lang}
          value={a.value}
          onChange={(e) => set({ value: e.target.value, ...(a.status === "idle" ? {} : { status: "idle" as const }) })}
          placeholder={c.placeholderEn}
          aria-label={c.placeholderEn}
          aria-invalid={a.status === "bad"}
          autoComplete="off"
          autoCapitalize="sentences"
          spellCheck={false}
          className={`min-w-0 flex-1 rounded-xl border-2 bg-paper px-3 py-2.5 text-ink outline-none transition-colors focus:border-ink ${a.status === "ok" ? "border-ok" : a.status === "bad" ? "border-danger" : "border-rule"}`}
        />
        <button type="submit" className={a.status === "ok" ? secondary : primary}>
          {a.status === "ok" ? t.practice.next : t.practice.check}
        </button>
      </form>
      <div aria-live="polite">
        {hints && (
          <div className="mt-3">
            <p className="text-sm font-semibold text-danger">{allFine && hints.missing > 0 ? c.tryAgainMissing(hints.missing) : c.tryAgain}</p>
            <p lang={lang} className="mt-1 flex flex-wrap gap-x-1.5 text-lg text-ink">
              <span className="sr-only" lang="uz">
                {c.yours}
              </span>
              {hints.words.map((w, k) => (w.ok ? <span key={k}>{w.text}</span> : <mark key={k} className="bg-transparent font-bold text-danger underline decoration-2 underline-offset-4">{w.text}</mark>))}
              {hints.missing > 0 && <span aria-hidden="true" className="text-ink-3">…</span>}
            </p>
          </div>
        )}
        {a.status === "ok" && <p className="mt-3 font-bold text-ok">✓ {c.right}</p>}
        {a.open && (
          <div className="mt-4 border-t border-rule pt-4">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-3">{c.model}</p>
            <p lang={lang} className="mt-1 flex items-start gap-1 text-lg text-ink">
              {answers[0]}
              <SpeakButton text={answers[0]} className="-mt-0.5" />
            </p>
            {answers.length > 1 && (
              <p className="mt-2 text-sm text-ink-3">
                {c.alsoRight}{" "}
                <span lang={lang} className="text-ink-2">
                  {answers.slice(1).join(" · ")}
                </span>
              </p>
            )}
          </div>
        )}
      </div>
      {a.status !== "ok" && (
        <div className="mt-4 flex flex-wrap gap-2">
          {!a.open ? (
            <button type="button" onClick={() => set({ open: true })} className={secondary}>
              {c.showAnswer}
            </button>
          ) : (
            a.value.trim() && (
              <button type="button" onClick={() => set({ status: "ok" })} className={secondary}>
                {c.mineWasRight}
              </button>
            )
          )}
        </div>
      )}
    </div>
  );
}

function ToUzCard({ x, a, set, lang, onNext }: { x: ToUzItem; a: Answer; set: (p: Partial<Answer>) => void; lang: string; onNext: () => void }) {
  return (
    <div className="mt-6">
      <p lang={lang} className="flex items-start gap-1 text-2xl font-bold leading-snug text-ink">
        {x.en}
        <SpeakButton text={x.en} />
      </p>
      <textarea
        value={a.value}
        onChange={(e) => set({ value: e.target.value })}
        rows={2}
        placeholder={c.placeholderUz}
        aria-label={c.placeholderUz}
        className="mt-5 w-full rounded-xl border-2 border-rule bg-paper px-3 py-2.5 text-ink outline-none transition-colors focus:border-ink"
      />
      {!a.open ? (
        <button type="button" onClick={() => set({ open: true })} className={`${primary} mt-3`}>
          {c.showModel}
        </button>
      ) : (
        <div className="mt-4 border-t border-rule pt-4" aria-live="polite">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-3">{c.model}</p>
          <p className="mt-1 text-lg text-ink">{x.uz}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              aria-pressed={a.status === "ok"}
              onClick={() => {
                set({ status: "ok" });
                onNext();
              }}
              className={primary}
            >
              ✓ {c.selfRight}
            </button>
            <button
              type="button"
              aria-pressed={a.status === "bad"}
              onClick={() => {
                set({ status: "bad" });
                onNext();
              }}
              className={secondary}
            >
              {c.selfWrong}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
