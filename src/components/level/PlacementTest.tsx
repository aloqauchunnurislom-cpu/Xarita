"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Gap } from "@/components/lesson/QuizPanel";
import { Uz } from "@/components/ui/Uz";
import { shuffle } from "@/components/practice/ui";
import { LineBullet } from "@/components/ui/LineBullet";
import { GateLink } from "@/components/user/MemberGate";
import { PLACEMENT_KNOWN, type PlacementItem } from "@/content/placement/english";
import { t } from "@/i18n";
import { lineColor } from "@/lib/lines";
import { userActions, useHydrated, useUserData } from "@/lib/user-store";
import type { CheckLine } from "./LevelCheck";

const L = t.levelCheck;
const T = L.test;

/** a station a question comes from: where a wrong answer sends the learner */
export interface PlacementStation {
  href: string;
  number: string;
  title: string;
}

interface Asked {
  item: PlacementItem;
  /** the options in the order shown; the right one is item.options[0] */
  options: string[];
  /** the option picked, null = «Bilmayman» */
  picked: string | null;
}

/**
 * The placement test (2026-12-08): six questions per line of the main map, one key station each. A line with at least
 * PLACEMENT_KNOWN right answers is known and the test goes on; the first line that is not known ends it and is the
 * recommendation. No feedback during the test (it measures, it does not teach); afterwards every wrong answer is shown
 * with the right one and a link to its station. Nothing is sent; a learner with a profile can save the result.
 */
export function PlacementTest({ items, lines, stations, finalHref }: { items: PlacementItem[]; lines: CheckLine[]; stations: Record<string, PlacementStation>; finalHref: string | null }) {
  const blocks = lines.map((_, i) => items.filter((x) => x.line === i));
  const [asked, setAsked] = useState<Asked[] | null>(null);
  const [line, setLine] = useState(0);
  const [at, setAt] = useState(0);
  /** the order of the questions of the current line, made when the line starts */
  const [order, setOrder] = useState<Asked[]>([]);
  const [done, setDone] = useState(false);
  const promptRef = useRef<HTMLParagraphElement>(null);
  // keyboard and screen-reader users land on each new question (the pressed button is gone)
  useEffect(() => {
    if (asked && !done) promptRef.current?.focus();
  }, [asked, done, line, at]);

  const startLine = (k: number) => {
    setLine(k);
    setAt(0);
    setOrder(blocks[k].map((item) => ({ item, options: shuffle(item.options), picked: null })));
  };
  const start = () => {
    setAsked([]);
    setDone(false);
    startLine(0);
  };

  if (!asked)
    return (
      <div className="mt-8 max-w-3xl rounded-2xl border border-rule bg-card p-5 sm:p-7">
        <p className="text-ink-2">{T.intro}</p>
        <button type="button" onClick={start} className="mt-5 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 font-semibold text-paper hover:opacity-85">
          {T.start} <span aria-hidden="true">→</span>
        </button>
      </div>
    );

  if (done) return <Result asked={asked} lines={lines} stations={stations} finalHref={finalHref} onRetake={start} />;

  const q = order[at];
  const c = lineColor(line);
  const answer = (picked: string | null) => {
    const nextOrder = order.map((x, k) => (k === at ? { ...x, picked } : x));
    if (at < nextOrder.length - 1) {
      setOrder(nextOrder);
      setAt(at + 1);
      return;
    }
    // the line is over: known → the next line, otherwise the test ends here
    const all = [...asked, ...nextOrder];
    setAsked(all);
    const right = nextOrder.filter((x) => x.picked === x.item.options[0]).length;
    if (right >= PLACEMENT_KNOWN && line + 1 < blocks.length && blocks[line + 1].length > 0) startLine(line + 1);
    else setDone(true);
  };

  return (
    <div className="mt-8 max-w-3xl rounded-2xl border border-rule bg-card p-5 sm:p-7">
      <div className="flex items-center gap-3">
        <LineBullet index={line} code={String(line + 1)} />
        <p className="text-sm font-semibold text-ink-3">{T.progress(line + 1, at + 1)}</p>
      </div>
      <ol className="mt-3 flex gap-1.5" aria-hidden="true">
        {order.map((_, k) => (
          <li key={k} className="h-2 flex-1 rounded-full" style={{ background: k < at ? c.base : k === at ? "var(--ink)" : "var(--rule)" }} />
        ))}
      </ol>

      <div key={`${line}-${at}`} className="mt-6">
        <p ref={promptRef} tabIndex={-1} className="text-xl font-extrabold text-ink outline-none sm:text-2xl">
          <Gap text={q.item.prompt} fill={null} c={c} lang="en" />
        </p>
        <Uz>{q.item.uz}</Uz>
        <div className="mt-5 grid gap-2 sm:grid-cols-3" role="group" aria-label={T.progress(line + 1, at + 1)}>
          {q.options.map((o, k) => (
            <button
              key={o}
              type="button"
              lang="en"
              onClick={() => answer(o)}
              className="flex items-center gap-2 rounded-xl border-2 border-rule bg-paper px-3 py-3 text-left font-bold text-ink transition-colors hover:border-ink"
            >
              <span aria-hidden="true" className="tabular flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-rule-2 text-xs">
                {String.fromCharCode(65 + k)}
              </span>
              {o}
            </button>
          ))}
        </div>
        <button type="button" onClick={() => answer(null)} className="mt-3 rounded-full border border-rule-2 px-4 py-2 text-sm font-semibold text-ink-2 hover:border-ink hover:text-ink">
          {T.dontKnow}
        </button>
      </div>
    </div>
  );
}

function Result({ asked, lines, stations, finalHref, onRetake }: { asked: Asked[]; lines: CheckLine[]; stations: Record<string, PlacementStation>; finalHref: string | null; onRetake: () => void }) {
  const hydrated = useHydrated();
  const { profile } = useUserData();
  const [saved, setSaved] = useState(false);
  const scores = lines.map((_, i) => asked.filter((x) => x.item.line === i)).filter((xs) => xs.length > 0).map((xs) => xs.filter((x) => x.picked === x.item.options[0]).length);
  const failed = scores.findIndex((ok) => ok < PLACEMENT_KNOWN);
  const startIndex = failed === -1 ? (scores.length < lines.length ? scores.length : -1) : failed;
  const start = startIndex === -1 ? null : lines[startIndex];
  const wrong = asked.filter((x) => x.picked !== x.item.options[0]);

  function save() {
    if (!profile || !start) return;
    const { createdAt: _created, ...rest } = profile;
    void _created;
    userActions.saveProfile({ ...rest, levelId: start.profileLevel });
    setSaved(true);
  }

  return (
    <div className="mt-8 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_22rem]">
      <div className="space-y-6">
        <ul className="divide-y divide-rule rounded-2xl border border-rule bg-card">
          {scores.map((ok, i) => (
            <li key={lines[i].id} className="flex items-center gap-3 px-4 py-3">
              <LineBullet index={i} code={String(i + 1)} />
              <span className="min-w-0 flex-1">
                <span className="tabular block font-semibold text-ink">{T.lineScore(i + 1, ok)}</span>
                <span className="block text-sm text-ink-3">{lines[i].title}</span>
              </span>
              <span className={`shrink-0 text-sm font-semibold ${ok >= PLACEMENT_KNOWN ? "text-ok" : "text-danger"}`}>{ok >= PLACEMENT_KNOWN ? T.known : T.notKnown}</span>
            </li>
          ))}
        </ul>

        {wrong.length > 0 && (
          <section aria-labelledby="placement-wrong">
            <h2 id="placement-wrong" className="text-xs font-bold uppercase tracking-[0.14em] text-ink-3">
              {T.wrongTitle}
            </h2>
            <ul className="mt-3 space-y-2">
              {wrong.map(({ item, picked }) => {
                const st = stations[item.station];
                return (
                  <li key={item.station + item.prompt} className="rounded-xl border border-rule bg-card px-4 py-3 text-sm">
                    <p className="font-semibold text-ink">
                      <Gap text={item.prompt} fill={item.options[0]} c={lineColor(item.line)} lang="en" />
                    </p>
                    <p className="mt-0.5 text-ink-3">
                      {T.yourAnswer}:{" "}
                      {picked === null ? (
                        T.skipped
                      ) : (
                        <s lang="en" className="text-danger">
                          {picked}
                        </s>
                      )}{" "}
                      · {item.explain}
                    </p>
                    {st && (
                      <GateLink href={st.href} className="mt-1 inline-flex items-center gap-1.5 font-semibold text-ink underline underline-offset-4 hover:no-underline">
                        <span className="tabular">{T.station(st.number)}</span> <span lang="en">{st.title}</span> <span aria-hidden="true">→</span>
                      </GateLink>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
        )}
      </div>

      <aside aria-live="polite" className="rounded-2xl border border-ink bg-card p-5 sm:p-6 lg:sticky lg:top-24">
        <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-ink-3">{L.resultTitle}</h2>
        {start ? (
          <>
            <div className="mt-3 flex items-center gap-3">
              <LineBullet index={startIndex} code={String(startIndex + 1)} size="lg" />
              <p className="text-xl font-extrabold leading-tight text-ink">{L.startAt(`${L.lineLabel(startIndex + 1)} — ${start.title}`)}</p>
            </div>
            <p className="mt-3 text-sm text-ink-2">{T.why(startIndex + 1)}</p>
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
            <p className="mt-3 text-lg font-bold text-ink">{T.allDone}</p>
            {finalHref && (
              <GateLink href={finalHref} className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-paper hover:opacity-85">
                {L.openFinal} <span aria-hidden="true">→</span>
              </GateLink>
            )}
          </>
        )}
        <button type="button" onClick={onRetake} className="mt-5 w-full rounded-full border border-rule-2 px-5 py-2.5 text-sm font-semibold text-ink hover:border-ink">
          {T.retake}
        </button>
      </aside>
    </div>
  );
}
