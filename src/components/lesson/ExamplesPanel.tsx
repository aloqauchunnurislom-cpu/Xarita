"use client";

import { useState } from "react";
import type { ExampleGroup } from "@/content/lessons/types";
import { t } from "@/i18n";
import { Uz } from "@/components/ui/Uz";
import type { LineColor } from "@/lib/lines";
import { SpeakButton } from "@/components/ui/SpeakButton";
import { useCanSpeak } from "@/lib/speech";
import { Marked } from "./Marked";

/**
 * Example sentences, filtered by group (Tasdiq / Inkor / Savol / …). An English sentence shows its translation only after
 * «Tarjima» (or the switch for all); a math / tech example shows its solution, and the switch hides it for a self-check.
 */
export function ExamplesPanel({ groups, c, onDone, math = false }: { groups: ExampleGroup[]; c: LineColor; onDone: () => void; math?: boolean }) {
  // room for the speaker button only when it is drawn (an English lesson in a browser with an English voice)
  const voice = useCanSpeak() && !math;
  const [group, setGroup] = useState<string>("all");
  /** the switch: English — show every translation; math — hide the solutions */
  const [on, setOn] = useState(false);
  const hide = math && on;
  const [shown, setShown] = useState<Set<string>>(new Set());
  const visible = groups.filter((g) => group === "all" || g.id === group);

  const reveal = (key: string) =>
    setShown((s) => {
      const n = new Set(s);
      if (n.has(key)) n.delete(key);
      else n.add(key);
      return n;
    });

  const chip = (id: string, label: string) => (
    <button
      key={id}
      type="button"
      aria-pressed={group === id}
      onClick={() => setGroup(id)}
      className={`rounded-full border px-3 py-1 text-sm font-semibold transition-colors ${group === id ? "border-ink bg-ink text-paper" : "border-rule-2 text-ink hover:border-ink"}`}
    >
      {label}
    </button>
  );

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5" role="group" aria-label={t.lesson.parts[1].label}>
          {chip("all", t.lesson.allGroups)}
          {groups.map((g) => chip(g.id, g.title))}
        </div>
        <button
          type="button"
          aria-pressed={on}
          onClick={() => {
            setOn((v) => !v);
            setShown(new Set());
          }}
          className="inline-flex items-center gap-2 text-sm font-semibold text-ink-2 hover:text-ink"
        >
          <span aria-hidden="true" className="relative inline-block h-5 w-9 rounded-full transition-colors" style={{ background: on ? c.base : "var(--rule-2)" }}>
            <span className={`lesson-knob absolute top-0.5 h-4 w-4 rounded-full bg-card ${on ? "left-[18px]" : "left-0.5"}`} />
          </span>
          {math ? t.lesson.hideSolution : t.lesson.showUz}
        </button>
      </div>

      <div key={group} className="mt-4 space-y-5">
        {visible.map((g) => (
          <section key={g.id} aria-label={g.title}>
            {group === "all" && <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-ink-3">{g.title}</h3>}
            <ul className={`mt-2 grid gap-2 ${math ? "" : "sm:grid-cols-2"}`}>
              {g.items.map((e, i) => {
                const key = `${g.id}-${i}`;
                const open = !hide || shown.has(key);
                const body = (
                  <>
                    <span className="block font-semibold text-ink"><Marked text={e.en} c={c} lang={math ? undefined : "en"} /></span>
                    {!math ? (
                      <Uz show={on} className="lesson-swap text-sm text-ink-2">
                        <Marked text={e.uz} c={c} />
                      </Uz>
                    ) : open ? (
                      <span key="uz" className="lesson-swap block text-sm text-ink-2">
                        {e.steps && e.steps.length > 0 && (
                          <ol className="my-1.5 list-decimal space-y-0.5 pl-5">
                            {e.steps.map((st, k) => (
                              <li key={k}><Marked text={st} c={c} /></li>
                            ))}
                          </ol>
                        )}
                        <span className={e.steps?.length ? "font-semibold text-ink" : undefined}><Marked text={e.uz} c={c} /></span>
                      </span>
                    ) : (
                      <span className="block text-sm italic text-ink-3">{t.lesson.tapToRevealSolution}</span>
                    )}
                  </>
                );
                return (
                  <li key={key} className="lesson-row relative" style={{ "--d": `${i * 60}ms` } as React.CSSProperties}>
                    {hide ? (
                      <button
                        type="button"
                        aria-expanded={open}
                        onClick={() => reveal(key)}
                        className={`h-full w-full rounded-xl border border-rule bg-paper py-2.5 pl-3 text-left transition-colors hover:border-ink ${voice ? "pr-10" : "pr-3"}`}
                      >
                        {body}
                      </button>
                    ) : (
                      <div className={`h-full rounded-xl border border-rule bg-paper py-2.5 pl-3 ${voice ? "pr-10" : "pr-3"}`}>{body}</div>
                    )}
                    {voice && <SpeakButton text={e.en} className="absolute right-1.5 top-1.5" />}
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>

      <div className="mt-6 flex justify-end">
        <button type="button" onClick={onDone} className="rounded-full bg-ink px-5 py-2 text-sm font-semibold text-paper">
          {t.lesson.toQuiz} <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  );
}
