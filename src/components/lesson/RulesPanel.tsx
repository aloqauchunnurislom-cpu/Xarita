"use client";

import { useState } from "react";
import type { LessonRule } from "@/content/lessons/types";
import { t } from "@/i18n";
import { Uz } from "@/components/ui/Uz";
import { type LineColor, softLine } from "@/lib/lines";
import { SpeakButton } from "@/components/ui/SpeakButton";
import { Marked } from "./Marked";

/**
 * Rules one at a time, as stations on a short line: the line fills up to the current rule, the rule's card slides in
 * from the side you travel to. All rules stay reachable from the line (no forced order).
 */
export function RulesPanel({
  rules,
  c,
  next,
  math = false,
  tech = false,
}: {
  rules: LessonRule[];
  c: LineColor;
  /** a math lesson: formulas, not English sentences */
  math?: boolean;
  /** a Linux lesson: `formulas` are terminal commands */
  tech?: boolean;
  /** The part after the rules (examples or the test); none when the station has only rules so far. */
  next?: { label: string; go: () => void };
}) {
  const [at, setAt] = useState(0);
  const [dir, setDir] = useState<1 | -1>(1);
  const rule = rules[at];
  const last = at === rules.length - 1;
  const lang = math ? undefined : "en";
  const keyCol = rule.table?.keyCol ?? 1;
  const move = (i: number) => {
    setDir(i >= at ? 1 : -1);
    setAt(i);
  };

  return (
    <div>
      {/* the rules line */}
      <ol className="relative flex justify-between" aria-label={t.lesson.parts[0].label}>
        <span aria-hidden="true" className="absolute left-4 right-4 top-[15px] h-1 rounded-full" style={{ background: softLine(c) }} />
        <span
          aria-hidden="true"
          className="lesson-fill absolute left-4 top-[15px] h-1 rounded-full"
          style={{ background: c.base, width: `calc((100% - 2rem) * ${at / Math.max(1, rules.length - 1)})` }}
        />
        {rules.map((r, i) => (
          <li key={r.title} className="relative">
            <button
              type="button"
              onClick={() => move(i)}
              aria-current={i === at ? "step" : undefined}
              aria-label={`${i + 1}. ${r.title}`}
              title={r.title}
              className="tabular flex h-8 w-8 items-center justify-center rounded-full border-[3px] text-xs font-extrabold transition-colors"
              style={
                i <= at
                  ? { borderColor: c.base, background: i === at ? c.base : "var(--card)", color: i === at ? c.fg : "var(--ink)" }
                  : { borderColor: "var(--rule-2)", background: "var(--card)", color: "var(--ink-3)" }
              }
            >
              {i + 1}
            </button>
          </li>
        ))}
      </ol>

      <article key={at} className={`lesson-slide mt-5 ${dir > 0 ? "from-right" : "from-left"}`} aria-live="polite">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-ink-3">{(math ? t.lesson.ruleStepMath : t.lesson.ruleStep)(at + 1, rules.length)}</p>
        <h3 className="mt-1 text-xl font-extrabold text-ink sm:text-2xl">
          {rule.title}
          {rule.titleEn && (
            <span lang="en" className="ml-2 text-base font-semibold italic text-ink-3">
              {rule.titleEn}
            </span>
          )}
        </h3>
        {/* the rule text marks its English key words with [ ] like the examples (plan K1); "\n" starts a new paragraph */}
        {rule.text.split("\n").map((para, i) => (
          <p key={i} className={`${i === 0 ? "mt-2" : "mt-3"} leading-relaxed text-ink-2`}>
            <Marked text={para} c={c} />
          </p>
        ))}

        {rule.formula && (
          <div className="mt-4">
            <p className="text-xs font-semibold text-ink-3">{t.lesson.formula}</p>
            <p className="mt-1.5 flex flex-wrap items-center gap-1.5">
              {rule.formula.map((f, i) => (
                <span key={i} className="flex items-center gap-1.5">
                  {i > 0 && <span aria-hidden="true" className="font-bold text-ink-3">+</span>}
                  <span
                    className="lesson-chip rounded-lg px-2.5 py-1 text-sm font-bold"
                    style={{
                      ...({ "--d": `${120 + i * 90}ms` } as React.CSSProperties),
                      ...(f.kind === "key"
                        ? { background: c.base, color: c.fg }
                        : f.kind === "slot"
                          ? { border: "2px dashed var(--rule-2)", color: "var(--ink-2)" }
                          : { background: "var(--card-2)", color: "var(--ink)", border: "1px solid var(--rule)" }),
                    }}
                  >
                    {f.text}
                  </span>
                </span>
              ))}
            </p>
          </div>
        )}

        {rule.formulas && (
          <div className="mt-4">
            <p className="text-xs font-semibold text-ink-3">{tech ? t.lesson.commands : t.lesson.formulas}</p>
            <ul className="mt-1.5 space-y-2">
              {rule.formulas.map((f, i) => (
                <li
                  key={i}
                  className="lesson-row overflow-x-auto rounded-xl border border-rule bg-paper px-4 py-2.5"
                  style={{ "--d": `${Math.min(100 + i * 70, 500)}ms` } as React.CSSProperties}
                >
                  {tech ? (
                    // a command: kept as typed (spaces, quotes), left-aligned like a terminal
                    <code className="block whitespace-pre font-mono text-sm font-semibold text-ink sm:text-[0.95rem]">
                      <Marked text={f.expr} c={c} />
                    </code>
                  ) : (
                    <span className="block whitespace-nowrap text-center text-lg font-bold text-ink [font-variant-numeric:tabular-nums]">
                      <Marked text={f.expr} c={c} />
                    </span>
                  )}
                  {f.note && <span className={`mt-0.5 block text-sm text-ink-3 ${tech ? "" : "text-center"}`}>{f.note}</span>}
                </li>
              ))}
            </ul>
          </div>
        )}

        {rule.table && (
          <div className="relative mt-4 overflow-x-auto rounded-xl border border-rule">
            <table className="w-full min-w-[22rem] text-left text-sm">
              <thead className="bg-card-2 text-xs uppercase tracking-wider text-ink-3">
                <tr>
                  {rule.table.head.map((h) => (
                    <th key={h} scope="col" className="px-3 py-2 font-semibold">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rule.table.rows.map((row, ri) => (
                  <tr key={ri} className="lesson-row border-t border-rule" style={{ "--d": `${Math.min(80 + ri * 50, 500)}ms` } as React.CSSProperties}>
                    {row.map((cell, ci) => (
                      <td
                        key={ci}
                        lang={rule.table!.enCols?.includes(ci) ? "en" : undefined}
                        className={`px-3 py-2 ${ci === keyCol ? "font-bold text-ink" : ci === 0 ? "font-semibold text-ink" : "text-ink-2"}`}
                      >
                        {ci === keyCol ? <Marked text={`[${cell}]`} c={c} /> : <Marked text={cell} c={c} />}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {rule.switcher && (rule.switcher.targets ? <RouteSwitch sw={rule.switcher} c={c} /> : <Switcher sw={rule.switcher} c={c} />)}

        {rule.examples && (
          <ul className="mt-4 space-y-2">
            {rule.examples.map((e, i) => (
              <li key={e.en} className="lesson-row flex items-start gap-2 rounded-xl border-l-4 bg-paper px-3 py-2" style={{ borderColor: c.base, "--d": `${150 + i * 80}ms` } as React.CSSProperties}>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold text-ink"><Marked text={e.en} c={c} lang={lang} /></span>
                  {lang === "en" ? <Uz>{e.uz}</Uz> : <span className="block text-sm text-ink-3">{e.uz}</span>}
                </span>
                {lang === "en" && <SpeakButton text={e.en} className="-mr-1 -mt-0.5" />}
              </li>
            ))}
          </ul>
        )}

        {rule.warn && (
          <Note tone="warn" label={t.lesson.warn} c={c}>
            {rule.warn}
          </Note>
        )}
        {rule.tip && (
          <Note tone="tip" label={t.lesson.tip} c={c}>
            {rule.tip}
          </Note>
        )}
      </article>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => move(at - 1)}
          disabled={at === 0}
          className="rounded-full border border-rule-2 px-4 py-2 text-sm font-semibold text-ink hover:border-ink disabled:invisible"
        >
          <span aria-hidden="true">←</span> {rules[Math.max(0, at - 1)].title}
        </button>
        {(!last || next) && (
          <button
            type="button"
            onClick={() => (last ? next!.go() : move(at + 1))}
            className="rounded-full bg-ink px-5 py-2 text-sm font-semibold text-paper"
          >
            {last ? next!.label : math ? t.lesson.nextMath : t.lesson.next} <span aria-hidden="true">→</span>
          </button>
        )}
      </div>
    </div>
  );
}

/** A warning (common mistake) or a tip; the text may carry [highlights] — words in it are English examples. */
function Note({ tone, label, c, children }: { tone: "warn" | "tip"; label: string; c: LineColor; children: string }) {
  return (
    <div
      className={`lesson-row mt-4 flex gap-3 rounded-xl px-3 py-3 text-sm ${tone === "warn" ? "bg-warn-soft text-warn-ink" : "border border-rule bg-card-2 text-ink-2"}`}
      style={{ "--d": "380ms" } as React.CSSProperties}
    >
      <span aria-hidden="true" className="mt-0.5 shrink-0 text-base leading-none">{tone === "warn" ? "⚠" : "💡"}</span>
      <p>
        <strong className="font-bold">{label}:</strong> <Marked text={children} c={c} />
      </p>
    </div>
  );
}

/** "Choose and see": pronoun buttons; the sentence below changes and its key word pops. */
function Switcher({ sw, c }: { sw: NonNullable<LessonRule["switcher"]>; c: LineColor }) {
  const [i, setI] = useState(0);
  const o = sw.options[i];
  return (
    <div className="mt-4 rounded-xl border border-rule bg-paper px-3 py-3">
      <p className="text-sm font-semibold text-ink-2">{sw.label}</p>
      <div className="mt-2 flex flex-wrap gap-1.5" role="group" aria-label={sw.label}>
        {sw.options.map((op, k) => (
          <button
            key={op.key}
            type="button"
            lang="en"
            aria-pressed={k === i}
            onClick={() => setI(k)}
            className="rounded-full border-2 px-3 py-1 text-sm font-bold transition-colors"
            style={k === i ? { background: c.base, color: c.fg, borderColor: c.base } : { borderColor: "var(--rule-2)", color: "var(--ink)" }}
          >
            {op.key}
          </button>
        ))}
      </div>
      <p key={i} className="lesson-swap mt-3 text-2xl font-extrabold text-ink" aria-live="polite">
        <Marked text={o.en} c={c} lang="en" />
      </p>
      <Uz>{o.uz}</Uz>
    </div>
  );
}

const ROW = 32;

/**
 * The switch drawn as a tiny route map: options (pronouns) are stations on the left, targets (am / is / are) are
 * interchanges on the right, octilinear lines join them. Choosing a station lights its route and its target.
 */
function RouteSwitch({ sw, c }: { sw: NonNullable<LessonRule["switcher"]>; c: LineColor }) {
  const [i, setI] = useState(0);
  const o = sw.options[i];
  const targets = sw.targets!;
  const rows = sw.options.length;
  const h = rows * ROW;
  const W = 120;
  const y = (row: number) => row * ROW + ROW / 2;
  // a target sits in the middle of the rows that lead to it
  const ty = targets.map((_, t) => {
    const r = sw.options.flatMap((op, k) => (op.to === t ? [k] : []));
    return r.length ? y((r[0] + r[r.length - 1]) / 2) : y(t);
  });
  const path = (k: number) => {
    const y1 = y(k);
    const y2 = ty[sw.options[k].to ?? 0];
    const d = Math.abs(y2 - y1);
    const mid = W / 2;
    return `M 6 ${y1} H ${mid - d / 2} L ${mid + d / 2} ${y2} H ${W - 6}`;
  };

  return (
    <div className="mt-4 rounded-xl border border-rule bg-paper px-3 py-3">
      <p className="text-sm font-semibold text-ink-2">{sw.label}</p>
      <div className="mt-2 flex items-stretch">
        <div className="flex w-14 shrink-0 flex-col" role="group" aria-label={sw.label}>
          {sw.options.map((op, k) => (
            <button
              key={op.key}
              type="button"
              lang="en"
              aria-pressed={k === i}
              onClick={() => setI(k)}
              className={`flex items-center justify-end pr-2 text-sm font-bold transition-colors ${k === i ? "text-ink" : "text-ink-3 hover:text-ink"}`}
              style={{ height: ROW }}
            >
              {op.key}
            </button>
          ))}
        </div>
        <svg viewBox={`0 0 ${W} ${h}`} width={W} height={h} className="shrink-0 overflow-visible" aria-hidden="true">
          {sw.options.map((op, k) => (
            <path key={op.key} d={path(k)} fill="none" stroke="var(--rule-2)" strokeWidth="2" strokeLinejoin="round" />
          ))}
          <path key={i} className="draw-line" pathLength={1} d={path(i)} fill="none" stroke={c.base} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          {sw.options.map((op, k) => (
            <circle
              key={op.key}
              cx="6"
              cy={y(k)}
              r={k === i ? 6 : 4.5}
              fill={k === i ? c.base : "var(--card)"}
              stroke={k === i ? c.base : "var(--rule-2)"}
              strokeWidth="2.5"
              className="cursor-pointer"
              onClick={() => setI(k)}
            />
          ))}
        </svg>
        <div className="relative w-16 shrink-0" style={{ height: h }}>
          {targets.map((tg, t) => {
            const on = o.to === t;
            return (
              <span
                key={tg}
                lang="en"
                className={`absolute left-1 flex h-7 items-center rounded-full border-[3px] px-2.5 text-sm font-extrabold transition-colors ${on ? "lesson-pop" : ""}`}
                style={{
                  top: ty[t] - 14,
                  borderColor: on ? c.base : "var(--rule-2)",
                  background: on ? c.base : "var(--card)",
                  color: on ? c.fg : "var(--ink-3)",
                }}
              >
                {tg}
              </span>
            );
          })}
        </div>
      </div>
      <p key={i} className="lesson-swap mt-3 text-2xl font-extrabold text-ink" aria-live="polite">
        <Marked text={o.en} c={c} lang="en" />
      </p>
      <Uz>{o.uz}</Uz>
    </div>
  );
}
