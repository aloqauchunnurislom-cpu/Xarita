import Link from "next/link";
import { readingAfter, wordCount } from "@/content/reading";
import { t } from "@/i18n";
import { lineColor } from "@/lib/lines";
import { readingTextHref } from "@/map/links";

/** On a station page: the reading texts written for "after this station" (plan §4 R2). Renders nothing if there are none. */
export function ReadAfter({ subjectId, nodeId, levelIndex, lang }: { subjectId: string; nodeId: string; levelIndex: number; lang: string }) {
  const texts = readingAfter(subjectId, nodeId);
  if (texts.length === 0) return null;
  const c = lineColor(levelIndex);
  return (
    <section aria-labelledby="read-after" className="mb-10 rounded-2xl border border-rule bg-card p-5" style={{ borderLeft: `6px solid ${c.base}` }}>
      <h2 id="read-after" className="text-xs font-bold uppercase tracking-[0.14em] text-ink-3">
        {t.reading.readAfterTitle}
      </h2>
      <p className="mt-1 text-sm text-ink-2">{t.reading.readAfterHint}</p>
      <ul className="mt-3 space-y-2">
        {texts.map((r) => (
          <li key={r.id}>
            <Link href={readingTextHref(subjectId, r.id)} className="group inline-flex flex-wrap items-baseline gap-x-2 font-semibold text-ink">
              <span lang={lang} className="group-hover:underline">
                {r.titleEn}
              </span>
              <span className="text-sm font-normal text-ink-2">— {r.title}</span>
              <span className="tabular text-xs font-normal text-ink-3">{t.reading.words(wordCount(r))}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
