"use client";

import { GateLink } from "@/components/user/MemberGate";
import type { PracticeLevel } from "@/content/practice/types";
import { LevelChips, levelIndex, usePracticeLevel } from "./ui";

export interface TopicCard {
  id: string;
  level: PracticeLevel;
  href: string;
  /** the station's number on the map ("1.3"); B2 topics count on their own */
  number: string;
  title: string;
  /** language of the title */
  lang?: string;
  subtitle?: string;
  meta: string;
}

/** The translation topics of a level, in the order of the map's stations (user request 2026-12-10). */
export function TranslationTopics({ topics }: { topics: TopicCard[] }) {
  const [level, setLevel] = usePracticeLevel();
  return (
    <div>
      <LevelChips value={level} onChange={setLevel} />
      <ol className="mt-6 grid gap-2.5 sm:grid-cols-2" key={level}>
        {topics
          .filter((x) => x.level === level)
          .map((x) => (
            <li key={x.id}>
              <GateLink href={x.href} className="group flex h-full items-center gap-3 rounded-xl border border-rule bg-card px-3 py-3 transition-colors hover:border-ink sm:px-4">
                <span
                  aria-hidden="true"
                  className="tabular inline-flex h-9 min-w-11 shrink-0 items-center justify-center rounded-full px-2 text-xs font-extrabold"
                  style={{ background: `var(--l${levelIndex(x.level)})`, color: `var(--l${levelIndex(x.level)}-fg)` }}
                >
                  {x.number}
                </span>
                <span className="min-w-0 flex-1">
                  <span lang={x.lang} className="block font-semibold leading-snug text-ink group-hover:underline">
                    {x.title}
                  </span>
                  {x.subtitle && <span className="block text-sm text-ink-3">{x.subtitle}</span>}
                  <span className="tabular block text-xs text-ink-3">{x.meta}</span>
                </span>
                <span aria-hidden="true" className="text-ink-3 group-hover:text-ink">
                  →
                </span>
              </GateLink>
            </li>
          ))}
      </ol>
    </div>
  );
}
