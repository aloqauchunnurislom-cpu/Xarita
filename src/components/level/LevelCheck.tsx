"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { LineBullet } from "@/components/ui/LineBullet";
import { GateLink } from "@/components/user/MemberGate";
import { t } from "@/i18n";
import { lineColor } from "@/lib/lines";
import { userActions, useHydrated, useUserData } from "@/lib/user-store";

export interface CheckLine {
  id: string;
  title: string;
  mapHref: string;
  firstHref: string | null;
  /** The profile level this line starts (lib/user-store levelId). */
  profileLevel: string;
}

/** A line counts as known when at least this many of its four statements are ticked. */
const KNOWN = 3;

/**
 * "Where do I start?" — a self-assessment, not a test: four can-do statements per line of the main map.
 * The first line that isn't known is the recommendation. Nothing is sent anywhere; a learner with a profile
 * can save it as their level (the map's "next station" starts there).
 */
export function LevelCheck({ lines, finalHref }: { lines: CheckLine[]; finalHref: string | null }) {
  const L = t.levelCheck;
  const [ticks, setTicks] = useState<boolean[][]>(() => lines.map((_, i) => (L.canDo[i] ?? []).map(() => false)));
  const [saved, setSaved] = useState(false);
  const hydrated = useHydrated();
  const { profile } = useUserData();
  const base = useId();

  const counts = ticks.map((row) => row.filter(Boolean).length);
  const startIndex = counts.findIndex((n) => n < KNOWN);
  const start = startIndex === -1 ? null : lines[startIndex];

  function toggle(i: number, j: number) {
    setSaved(false);
    setTicks((cur) => cur.map((row, a) => (a === i ? row.map((v, b) => (b === j ? !v : v)) : row)));
  }

  function save() {
    if (!profile || !start) return;
    const { createdAt: _created, ...rest } = profile;
    void _created;
    userActions.saveProfile({ ...rest, levelId: start.profileLevel });
    setSaved(true);
  }

  return (
    <div className="mt-10 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_22rem]">
      <ol className="space-y-6">
        {lines.map((line, i) => {
          const c = lineColor(i);
          return (
            <li key={line.id}>
              <fieldset className="rounded-2xl border border-rule bg-card p-5 sm:p-6">
                <legend className="sr-only">{`${L.lineLabel(i + 1)} — ${line.title}`}</legend>
                <div aria-hidden="true" className="flex items-center gap-3">
                  <LineBullet index={i} code={String(i + 1)} />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-3">{L.lineLabel(i + 1)}</p>
                    <p className="font-bold text-ink">{line.title}</p>
                  </div>
                  <span className="tabular ml-auto text-sm text-ink-3">{L.count(counts[i], ticks[i].length)}</span>
                </div>
                <ul className="mt-4 space-y-2">
                  {(L.canDo[i] ?? []).map((text, j) => {
                    const id = `${base}-${i}-${j}`;
                    const on = ticks[i][j];
                    return (
                      <li key={j}>
                        <label
                          htmlFor={id}
                          className={`flex cursor-pointer gap-3 rounded-xl border px-3 py-2.5 text-sm transition-colors ${on ? "border-ink bg-paper text-ink" : "border-rule text-ink-2 hover:border-rule-2"}`}
                        >
                          <input id={id} type="checkbox" checked={on} onChange={() => toggle(i, j)} className="mt-0.5 h-4 w-4 shrink-0" style={{ accentColor: c.base }} />
                          <span>{text}</span>
                        </label>
                      </li>
                    );
                  })}
                </ul>
              </fieldset>
            </li>
          );
        })}
      </ol>

      <aside aria-live="polite" className="rounded-2xl border border-ink bg-card p-5 sm:p-6 lg:sticky lg:top-24">
        <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-ink-3">{L.resultTitle}</h2>
        {start ? (
          <>
            <div className="mt-3 flex items-center gap-3">
              <LineBullet index={startIndex} code={String(startIndex + 1)} size="lg" />
              <p className="text-xl font-extrabold leading-tight text-ink">{L.startAt(`${L.lineLabel(startIndex + 1)} — ${start.title}`)}</p>
            </div>
            <p className="mt-3 text-sm text-ink-2">{L.startWhy(startIndex)}</p>
            <div className="mt-5 flex flex-col gap-2">
              {start.firstHref && (
                <GateLink href={start.firstHref} className="inline-flex items-center justify-center gap-1.5 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-paper hover:opacity-85">
                  {L.openFirst} <span aria-hidden="true">→</span>
                </GateLink>
              )}
              <Link href={start.mapHref} className="inline-flex items-center justify-center rounded-full border border-rule-2 px-5 py-2.5 text-sm font-semibold text-ink hover:border-ink">
                {L.openLine}
              </Link>
              {hydrated && profile && (
                <button type="button" onClick={save} className="rounded-full border border-rule-2 px-5 py-2.5 text-sm font-semibold text-ink hover:border-ink">
                  {L.save}
                </button>
              )}
            </div>
            {saved && <p className="mt-3 text-sm font-semibold text-ok">{L.saved}</p>}
          </>
        ) : (
          <>
            <p className="mt-3 text-lg font-bold text-ink">{L.allDone}</p>
            {finalHref && (
              <GateLink href={finalHref} className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-paper hover:opacity-85">
                {L.openFirst} <span aria-hidden="true">→</span>
              </GateLink>
            )}
          </>
        )}
        <p className="mt-5 border-t border-rule pt-4 text-xs leading-relaxed text-ink-3">{L.note}</p>
      </aside>
    </div>
  );
}
