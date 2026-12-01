import { GateLink } from "@/components/user/MemberGate";
import { t } from "@/i18n";
import { lineColor, softLine } from "@/lib/lines";

export interface ReadyLesson {
  title: string;
  href: string;
}

/**
 * A station's lesson place, drawn as a line under construction: three future stops (lesson, practice & test,
 * AI prompts). Stops that already exist are solid; the rest are dashed. Ready lessons (src/map/lessons.ts)
 * link to their topic pages — members only, so guests are asked to create a profile first (GateLink).
 */
export function LessonSlot({ lessons, levelIndex, rulesReady = false }: { lessons: ReadyLesson[]; levelIndex: number; rulesReady?: boolean }) {
  const c = lineColor(levelIndex);
  const ready = lessons.length > 0;
  // lesson + AI prompts come together with a ready lesson; practice & tests are a later stage.
  // A station whose rules are written (above, in its lesson) counts its first stop as done.
  const done = [ready || rulesReady, false, ready];

  return (
    <section aria-labelledby="lesson-title" className="rounded-2xl border border-rule bg-card px-5 py-5 sm:px-6">
      <h2 id="lesson-title" className="text-lg font-bold text-ink">
        {ready ? t.graph.lessonReadyTitle : rulesReady ? t.graph.lessonRulesTitle : t.graph.lessonTitle}
      </h2>
      <p className="mt-1 text-sm text-ink-2">{ready ? t.graph.lessonReadyText : rulesReady ? t.graph.lessonRulesText : t.graph.lessonText}</p>

      {ready && (
        <ul className="mt-4 space-y-2">
          {lessons.map((l) => (
            <li key={l.href}>
              <GateLink
                href={l.href}
                className="group flex items-center justify-between gap-3 rounded-xl border border-rule-2 bg-paper px-4 py-3 transition-colors hover:border-ink"
              >
                <span className="min-w-0">
                  <span className="block font-semibold text-ink">
                    {l.title}
                  </span>
                  <span className="block text-xs text-ink-3">{t.graph.lessonIncludes}</span>
                </span>
                <span className="shrink-0 text-sm font-semibold text-ink">
                  {t.graph.lessonOpen} <span aria-hidden="true">→</span>
                </span>
              </GateLink>
            </li>
          ))}
        </ul>
      )}

      {/* the line under construction */}
      <ol className="relative mt-6 grid grid-cols-3 text-center text-xs" aria-label={t.graph.slotsLabel}>
        <span
          aria-hidden="true"
          className="absolute left-[16.66%] right-[16.66%] top-[9px] border-t-4 border-dashed"
          style={{ borderColor: softLine(c) }}
        />
        {t.graph.slots.map((slot, i) => (
          <li key={slot} className="relative flex flex-col items-center gap-2 px-1">
            <span
              aria-hidden="true"
              className={`h-[22px] w-[22px] rounded-full border-4 ${done[i] ? "bg-card" : "border-dashed bg-paper"}`}
              style={{ borderColor: done[i] ? c.base : "var(--rule-2)" }}
            />
            <span className={done[i] ? "font-semibold text-ink" : "text-ink-3"}>{slot}</span>
            <span className="text-ink-3">{done[i] ? t.graph.slotReady : t.graph.slotSoon}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
