"use client";

import { useId, useRef, useState } from "react";
import type { StationLesson } from "@/content/lessons/types";
import { t } from "@/i18n";
import { lineColor } from "@/lib/lines";
import type { QuizTrack } from "@/lib/quiz-store";
import { ExamplesPanel } from "./ExamplesPanel";
import Link from "next/link";
import type { LessonNav } from "./NextStation";
import { TestHub } from "./PracticePanels";
import { RulesPanel } from "./RulesPanel";

type Part = "rules" | "examples" | "quiz";

const icons: Record<Part, React.ReactNode> = {
  // an open book
  rules: <path d="M4 6.5C6.5 5 9.5 5 12 6.5 14.5 5 17.5 5 20 6.5v12c-2.5-1.5-5.5-1.5-8 0-2.5-1.5-5.5-1.5-8 0Zm8 0v12" />,
  // speech lines
  examples: <path d="M5 6h14M5 11h10M5 16h7m4 0 3 3v-3h1" />,
  // a check in a circle
  quiz: <path d="M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17Zm-3.5 8.7 2.4 2.4 4.6-5" />,
};

/**
 * A station's lesson in three parts — Qoidalar, Misollar, Bilimni sinash. Three big buttons; the chosen part opens
 * under them (pressing it again closes it). Data: src/content/lessons, one station per page.
 */
export function StationLessonView({ lesson, levelIndex, nav, track }: { lesson: StationLesson; levelIndex: number; nav?: LessonNav; track?: QuizTrack }) {
  const c = lineColor(levelIndex);
  const [open, setOpen] = useState<Part | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const uid = useId();
  const counts: Record<Part, number> = {
    rules: lesson.rules.length,
    examples: lesson.examples.reduce((n, g) => n + g.items.length, 0),
    quiz: lesson.quiz.length + Object.values(lesson.practice ?? {}).reduce((n, xs) => n + (xs?.length ?? 0), 0),
  };

  // a review has only the test part (rules and examples live on its stations); math lessons name their parts differently
  const tech = lesson.mode === "tech";
  const math = lesson.mode === "math" || tech;
  const lang = math ? undefined : "en";
  const parts = (tech ? t.lesson.partsTech : math ? t.lesson.partsMath : t.lesson.parts).filter((p) => counts[p.id as Part] > 0);

  const go = (part: Part) => {
    setOpen(part);
    // a part switched from inside another one (e.g. "Bilimni sinash" after the last rule): bring its top into view
    requestAnimationFrame(() => panelRef.current?.scrollIntoView({ block: "start", behavior: "smooth" }));
  };

  return (
    <section aria-labelledby={`${uid}-title`} className="rounded-2xl border border-rule bg-card px-4 py-5 sm:px-6">
      <div className="flex items-baseline gap-2">
        <h2 id={`${uid}-title`} className="text-lg font-bold text-ink">{t.lesson.title}</h2>
        <span lang="en" className="text-sm italic text-ink-3">{t.lesson.titleEn}</span>
      </div>
      <p className="mt-1 text-sm text-ink-2">{lesson.intro}</p>

      <div className={`mt-4 grid gap-2 ${parts.length === 3 ? "sm:grid-cols-3" : parts.length === 2 ? "sm:grid-cols-2" : ""}`}>
        {parts.map((p, i) => {
          const id = p.id as Part;
          const active = open === id;
          return (
            <button
              key={id}
              type="button"
              aria-expanded={active}
              aria-controls={`${uid}-panel`}
              onClick={() => setOpen(active ? null : id)}
              className={`lesson-tab group relative flex items-center gap-3 rounded-xl border-2 px-3 py-3 text-left transition-colors ${active ? "border-ink bg-paper" : "border-rule bg-card-2 hover:border-rule-2"}`}
            >
              <span
                aria-hidden="true"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
                style={{ background: active ? c.base : "var(--card)", color: active ? c.fg : "var(--ink)", border: active ? "none" : `2px solid ${c.base}` }}
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  {icons[id]}
                </svg>
              </span>
              <span className="min-w-0">
                <span className="block font-bold text-ink">
                  <span className="tabular text-ink-3">{i + 1}.</span> {p.label}
                </span>
                <span className="block text-xs text-ink-3">
                  <span lang="en" className="italic">{p.labelEn}</span> · {p.count(counts[id])}
                </span>
              </span>
              <span aria-hidden="true" className={`lesson-chevron ml-auto inline-block text-ink-3 ${active ? "rotate-180" : ""}`}>
                ▾
              </span>
            </button>
          );
        })}
      </div>

      <div ref={panelRef} id={`${uid}-panel`} className="scroll-mt-24">
        {open && (
          <div key={open} className="lesson-open mt-5 border-t border-rule pt-5">
            {open === "rules" && (
              <RulesPanel
                rules={lesson.rules}
                c={c}
                math={math}
                tech={tech}
                next={
                  counts.examples > 0
                    ? { label: t.lesson.toExamples, go: () => go("examples") }
                    : counts.quiz > 0
                      ? { label: t.lesson.toQuiz, go: () => go("quiz") }
                      : undefined
                }
              />
            )}
            {open === "examples" && <ExamplesPanel groups={lesson.examples} c={c} math={math} onDone={() => go("quiz")} />}
            {open === "quiz" && <TestHub quiz={lesson.quiz} practice={lesson.practice} c={c} lang={lang} tech={tech} onRules={() => go(lesson.rules.length ? "rules" : "quiz")} nav={nav} track={track} />}
          </div>
        )}
      </div>

      {nav?.next && (
        <p className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-rule pt-4 text-sm">
          <span className="text-ink-3">{t.lesson.nextStation}</span>
          <Link href={nav.next.href} className="inline-flex items-center gap-2 font-semibold text-ink hover:underline">
            <span className="tabular text-ink-3">{nav.next.number}</span>
            <span lang={lang}>{nav.next.title}</span>
            <span aria-hidden="true">→</span>
          </Link>
        </p>
      )}
    </section>
  );
}
