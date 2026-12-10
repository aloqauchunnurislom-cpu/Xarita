"use client";

import { useState } from "react";
import type { MemorizeGroup } from "@/content/themes";
import { t } from "@/i18n";
import { Uz } from "@/components/ui/Uz";
import { SpeakButton } from "@/components/ui/SpeakButton";
import type { LineColor } from "@/lib/lines";

/** A sentence with its `[ ]` parts — the words learners change to fit their own life — underlined with dots. */
function Slots({ text }: { text: string }) {
  return text.split(/(\[[^\]]+\])/).map((part, i) =>
    part.startsWith("[") && part.endsWith("]") ? (
      <span key={i} className="underline decoration-dotted decoration-2 underline-offset-4">
        {part.slice(1, -1)}
      </span>
    ) : (
      part
    ),
  );
}

/**
 * The sentences to learn by heart of one theme: situations with ten sentences each, from A1 to B1, numbered 1–50. The
 * self-test covers the English: the learner says it from the Uzbek and uncovers one sentence at a time to check.
 */
export function MemorizeList({ id, groups, lang, line }: { id: string; groups: MemorizeGroup[]; lang: string; line: LineColor }) {
  const [hide, setHide] = useState(false);
  const [open, setOpen] = useState<ReadonlySet<string>>(new Set());
  const firstOf = groups.map((_, g) => groups.slice(0, g).reduce((n, x) => n + x.items.length, 0));
  const work = t.themes.work;

  return (
    <div>
      <button
        type="button"
        aria-pressed={hide}
        onClick={() => {
          setHide(!hide);
          setOpen(new Set());
        }}
        className={`inline-flex items-center rounded-full border px-3 py-1 text-sm font-semibold ${hide ? "border-ink bg-ink text-paper" : "border-rule-2 text-ink-2 hover:border-ink"}`}
      >
        {work.memorizeHide}
      </button>
      {hide && <p className="mt-1.5 text-xs text-ink-3">{work.memorizeHideHint}</p>}

      <div className="mt-4 space-y-6">
        {groups.map((g, gi) => (
          <section key={g.title} aria-labelledby={`memo-${id}-${gi}`}>
            <h4 id={`memo-${id}-${gi}`} className="font-bold text-ink">
              {gi + 1}. {g.title}
            </h4>
            {g.hint && <p className="mt-0.5 text-sm text-ink-3">{g.hint}</p>}
            <ol start={firstOf[gi] + 1} className="mt-2.5 space-y-2.5">
              {g.items.map((m, i) => {
                const key = `${gi}-${i}`;
                const covered = hide && !open.has(key);
                return (
                  <li key={m.en} className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="tabular mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-[3px] bg-card text-xs font-extrabold text-ink"
                      style={{ borderColor: line.base }}
                    >
                      {firstOf[gi] + i + 1}
                    </span>
                    <span className="min-w-0 flex-1">
                      {covered ? (
                        <button
                          type="button"
                          onClick={() => setOpen(new Set(open).add(key))}
                          className="block rounded-md bg-card-2 text-left font-semibold text-transparent hover:bg-rule"
                        >
                          <span className="sr-only">{work.memorizeShow}</span>
                          <span aria-hidden="true" className="select-none">
                            {m.en.replace(/\[|\]/g, "")}
                          </span>
                        </button>
                      ) : (
                        <span lang={lang} className="block font-semibold text-ink">
                          <Slots text={m.en} />
                        </span>
                      )}
                      <Uz show={hide} className="text-sm text-ink-2">
                        <Slots text={m.uz} />
                      </Uz>
                    </span>
                    {!covered && <SpeakButton text={m.en} className="-mt-1" />}
                    <span className="tabular mt-0.5 h-fit shrink-0 rounded-md border border-rule-2 px-1.5 text-xs font-bold text-ink-2">
                      <span className="sr-only">{work.levelTitle(m.level)}</span>
                      <span aria-hidden="true">{m.level}</span>
                    </span>
                  </li>
                );
              })}
            </ol>
          </section>
        ))}
      </div>
    </div>
  );
}
