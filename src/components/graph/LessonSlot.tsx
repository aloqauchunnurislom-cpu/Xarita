import { t } from "@/i18n";

/**
 * The empty place of a station's lesson, exercises and AI prompts. Nothing here is real content yet.
 * When lessons exist, the node page renders them instead (look them up by subject id + node id).
 */
export function LessonSlot() {
  return (
    <section aria-labelledby="lesson-title" className="rounded-2xl border border-dashed border-rule-2 px-5 py-5">
      <h2 id="lesson-title" className="text-lg font-bold text-ink">
        {t.graph.lessonTitle}
      </h2>
      <p className="mt-1 text-sm text-ink-2">{t.graph.lessonText}</p>
      <ul className="mt-4 flex flex-wrap gap-2 text-sm">
        {t.graph.slots.map((slot) => (
          <li key={slot} className="rounded-full border border-rule-2 px-3 py-1.5 text-ink-2">
            {slot} <span className="text-ink-3">· {t.graph.slotSoon}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
