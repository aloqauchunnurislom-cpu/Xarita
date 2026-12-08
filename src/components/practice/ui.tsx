"use client";

import { useEffect, useState } from "react";
import { PRACTICE_LEVELS, type PracticeLevel } from "@/content/practice/types";
import { t } from "@/i18n";

/** Shared bits of the practice pages (conversation, idioms, translation). Plain, like the verbs trainer. */
export const chip = (on: boolean) =>
  `shrink-0 rounded-full border px-3 py-1 text-sm font-semibold transition-colors ${on ? "border-ink bg-ink text-paper" : "border-rule-2 text-ink hover:border-ink"}`;

export const levelIndex = (level: PracticeLevel) => PRACTICE_LEVELS.indexOf(level);

/**
 * The level of a practice page, A1 first. A link may open another level with `?daraja=B2` (2026-12-08: the end of
 * the map sends B1 finishers to the B2 material); it is read after the first render, because the pages are static.
 */
export function usePracticeLevel(): [PracticeLevel, (level: PracticeLevel) => void] {
  const [level, setLevel] = useState<PracticeLevel>("A1");
  useEffect(() => {
    const asked = new URLSearchParams(window.location.search).get("daraja")?.toUpperCase();
    const found = PRACTICE_LEVELS.find((l) => l === asked);
    if (found) setLevel(found);
  }, []);
  return [level, setLevel];
}

export function shuffle<T>(xs: T[]): T[] {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** A row of choice chips (a horizontal scroller on phones; `relative` keeps sr-only content from overflowing). */
export function Chips<K extends string>({ label, options, value, onChange, name }: { label: string; options: K[]; value: K; onChange: (k: K) => void; name: (k: K) => string }) {
  return (
    <div className="relative -mx-1 flex items-center gap-1.5 overflow-x-auto px-1 pb-1" role="group" aria-label={label}>
      <span className="mr-1 shrink-0 text-xs font-semibold uppercase tracking-[0.12em] text-ink-3">{label}</span>
      {options.map((k) => (
        <button key={k} type="button" aria-pressed={value === k} onClick={() => onChange(k)} className={chip(value === k)}>
          {name(k)}
        </button>
      ))}
    </div>
  );
}

export function LevelChips({ value, onChange }: { value: PracticeLevel; onChange: (l: PracticeLevel) => void }) {
  return <Chips label={t.practice.levelLabel} options={PRACTICE_LEVELS} value={value} onChange={onChange} name={(l) => l} />;
}

/** The round sign of a level, in its line colour (A1 red, A2 gold, B1 green, B2 blue). */
export function LevelSign({ level }: { level: PracticeLevel }) {
  const i = levelIndex(level);
  return (
    <span
      aria-hidden="true"
      className="inline-flex h-7 min-w-7 items-center justify-center rounded-full px-1.5 text-xs font-extrabold"
      style={{ background: `var(--l${i})`, color: `var(--l${i}-fg)` }}
    >
      {level}
    </span>
  );
}

/** Progress of a round: "3 / 10" and a thin bar in the level colour. */
export function RoundBar({ i, n, level }: { i: number; n: number; level: PracticeLevel }) {
  return (
    <div className="flex items-center gap-3">
      <span className="tabular text-sm font-semibold text-ink-3">{t.practice.roundOf(Math.min(i + 1, n), n)}</span>
      <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-card-2" aria-hidden="true">
        <span className="block h-full rounded-full" style={{ width: `${(Math.min(i, n) / n) * 100}%`, background: `var(--l${levelIndex(level)})` }} />
      </span>
    </div>
  );
}
