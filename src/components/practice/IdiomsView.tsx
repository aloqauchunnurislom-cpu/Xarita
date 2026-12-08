"use client";

import { useState } from "react";
import { MemberGate } from "@/components/user/MemberGate";
import type { Idiom, PracticeLevel } from "@/content/practice/types";
import { t } from "@/i18n";
import { Chips, LevelChips, RoundBar, levelIndex, shuffle, usePracticeLevel } from "./ui";

type Mode = "list" | "practice";
const ROUND = 10;

/** Idioms by level (user request 2026-12-01): the list is public, the quiz needs a profile. Nothing is saved. */
export function IdiomsView({ idioms, lang }: { idioms: Record<PracticeLevel, Idiom[]>; lang: string }) {
  const [level, setLevel] = usePracticeLevel();
  const [mode, setMode] = useState<Mode>("list");
  const list = idioms[level] ?? [];

  return (
    <div>
      <div className="flex flex-col gap-3">
        <LevelChips value={level} onChange={setLevel} />
        <Chips label={t.practice.modeLabel} options={["list", "practice"] as Mode[]} value={mode} onChange={setMode} name={(m) => t.practice.modes[m]} />
      </div>
      <div className="mt-8" key={`${level}-${mode}`}>
        {mode === "list" ? (
          <ol className="grid gap-4 lg:grid-cols-2">
            {list.map((x, k) => (
              <IdiomCard key={x.idiom} n={k + 1} x={x} level={level} lang={lang} />
            ))}
          </ol>
        ) : (
          <MemberGate>
            <IdiomQuiz list={list} level={level} lang={lang} />
          </MemberGate>
        )}
      </div>
    </div>
  );
}

const label = "text-xs font-semibold uppercase tracking-[0.12em] text-ink-3";

function IdiomCard({ n, x, level, lang }: { n: number; x: Idiom; level: PracticeLevel; lang: string }) {
  return (
    <li className="flex flex-col rounded-2xl border border-rule bg-card p-5" style={{ borderTop: `5px solid var(--l${levelIndex(level)})` }}>
      <div className="flex items-start justify-between gap-3">
        <h2 className="flex items-baseline gap-2">
          <span className="tabular text-sm font-bold text-ink-3">{n}.</span>
          <span lang={lang} className="text-xl font-extrabold tracking-tight text-ink">
            {x.idiom}
          </span>
        </h2>
        <span className="shrink-0 rounded-full border border-rule-2 px-2 py-0.5 text-xs font-semibold text-ink-2">{t.practice.idioms.register[x.register]}</span>
      </div>
      <p className="mt-2 font-semibold text-ink">{x.meaning}</p>
      <p className={`${label} mt-4`}>{t.practice.idioms.usage}</p>
      <p className="mt-1 text-sm text-ink-2">{x.usage}</p>
      <p className={`${label} mt-4`}>{t.practice.idioms.example}</p>
      <p lang={lang} className="mt-1 italic text-ink">
        {x.example}
      </p>
      <p className="mt-0.5 text-sm text-ink-3">{x.exampleUz}</p>
      {x.uzLike && (
        <p className="mt-4 text-sm text-ink-2">
          <span className="font-semibold text-ink">{t.practice.idioms.uzLike}:</span> {x.uzLike}
        </p>
      )}
    </li>
  );
}

interface Question {
  kind: "meaning" | "idiom";
  idiom: Idiom;
  options: string[];
  right: string;
}

/** Ten questions: half "what does this idiom mean?", half "which idiom means this?"; options come from the same level. */
function makeRound(list: Idiom[]): Question[] {
  return shuffle(list)
    .slice(0, ROUND)
    .map((x, k) => {
      const kind = k % 2 === 0 ? "meaning" : "idiom";
      const value = (y: Idiom) => (kind === "meaning" ? y.meaning : y.idiom);
      const others = shuffle(list.filter((y) => y !== x)).slice(0, 3).map(value);
      return { kind, idiom: x, options: shuffle([value(x), ...others]), right: value(x) };
    });
}

function IdiomQuiz({ list, level, lang }: { list: Idiom[]; level: PracticeLevel; lang: string }) {
  const [round, setRound] = useState<Question[] | null>(null);
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [ok, setOk] = useState(0);
  const start = () => {
    setRound(makeRound(list));
    setI(0);
    setPicked(null);
    setOk(0);
  };

  if (!round)
    return (
      <div className="rounded-2xl border border-rule bg-card p-6">
        <p className="text-ink-2">{t.practice.idioms.practiceHint}</p>
        <button type="button" onClick={start} className="mt-4 rounded-full bg-ink px-5 py-2.5 font-semibold text-paper">
          {t.practice.start}
        </button>
      </div>
    );

  if (i >= round.length)
    return (
      <div className="rounded-2xl border border-rule bg-card p-6" aria-live="polite">
        <p className="text-lg font-bold text-ink">{t.practice.score(ok, round.length)}</p>
        <button type="button" onClick={start} className="mt-4 rounded-full bg-ink px-5 py-2.5 font-semibold text-paper">
          {t.practice.again}
        </button>
      </div>
    );

  const q = round[i];
  const optionLang = q.kind === "idiom" ? lang : undefined;
  return (
    <div className="rounded-2xl border border-rule bg-card p-5 sm:p-7">
      <RoundBar i={i} n={round.length} level={level} />
      <p className={`${label} mt-6`}>{q.kind === "meaning" ? t.practice.idioms.askMeaning : t.practice.idioms.askIdiom}</p>
      <p lang={q.kind === "meaning" ? lang : undefined} className="mt-1 text-2xl font-bold leading-snug text-ink">
        {q.kind === "meaning" ? q.idiom.idiom : q.idiom.meaning}
      </p>
      <ul className="mt-5 grid gap-2">
        {q.options.map((o) => {
          const state = picked === null ? "idle" : o === q.right ? "right" : o === picked ? "wrong" : "idle";
          return (
            <li key={o}>
              <button
                type="button"
                disabled={picked !== null}
                onClick={() => {
                  setPicked(o);
                  if (o === q.right) setOk(ok + 1);
                }}
                lang={optionLang}
                className={`w-full rounded-xl border-2 px-4 py-3 text-left transition-colors ${state === "right" ? "border-ok" : state === "wrong" ? "border-danger" : "border-rule hover:border-ink"} disabled:cursor-default`}
              >
                {o}
              </button>
            </li>
          );
        })}
      </ul>
      {picked !== null && (
        <div className="mt-5 border-t border-rule pt-4" aria-live="polite">
          <p className={`font-bold ${picked === q.right ? "text-ok" : "text-danger"}`}>{picked === q.right ? t.practice.idioms.right : t.practice.idioms.wrong(q.right)}</p>
          <p lang={lang} className="mt-2 italic text-ink">
            {q.idiom.example}
          </p>
          <p className="text-sm text-ink-3">{q.idiom.exampleUz}</p>
          <button
            type="button"
            onClick={() => {
              setI(i + 1);
              setPicked(null);
            }}
            className="mt-4 rounded-full bg-ink px-5 py-2.5 font-semibold text-paper"
          >
            {t.practice.next} <span aria-hidden="true">→</span>
          </button>
        </div>
      )}
    </div>
  );
}
