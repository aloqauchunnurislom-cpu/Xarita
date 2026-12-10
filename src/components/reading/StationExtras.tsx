import Link from "next/link";
import { StationVideos } from "@/components/video/StationVideos";
import { differencesAfter } from "@/content/differences";
import { translationOfStation } from "@/content/practice";
import { verbStations } from "@/content/verbs";
import { t } from "@/i18n";
import { lineColor } from "@/lib/lines";
import { differenceHref, translationTopicHref, verbsHref } from "@/map/links";
import { ReadAfter } from "./ReadAfter";

/**
 * What a station page offers beside its lesson: its translation sentences, reading texts for after it, the differences («Farqlar») that open after
 * it, and the irregular verbs trainer where it helps.
 */
export function StationExtras({ subjectId, nodeId, levelIndex, lang }: { subjectId: string; nodeId: string; levelIndex: number; lang: string }) {
  const verbs = verbStations[subjectId]?.includes(nodeId);
  const diffs = differencesAfter(subjectId, nodeId);
  const translation = translationOfStation(subjectId, nodeId);
  const line = lineColor(levelIndex);
  return (
    <>
      {translation && (
        <section aria-labelledby="translation-link" className="mb-10 rounded-2xl border border-rule bg-card p-5">
          <h2 id="translation-link" className="text-xs font-bold uppercase tracking-[0.14em] text-ink-3">
            {t.practice.translation.stationTitle}
          </h2>
          <p className="mt-1 text-sm text-ink-2">{t.practice.translation.stationHint(translation.toEn.length, translation.toUz.length)}</p>
          <Link href={translationTopicHref(subjectId, translation.id)} className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-paper">
            {t.practice.translation.stationOpen} <span aria-hidden="true">→</span>
          </Link>
        </section>
      )}
      <ReadAfter subjectId={subjectId} nodeId={nodeId} levelIndex={levelIndex} lang={lang} />
      <StationVideos subjectId={subjectId} nodeId={nodeId} />
      {diffs.length > 0 && (
        <section aria-labelledby="diffs-after" className="mb-10 rounded-2xl border border-rule bg-card p-5">
          <h2 id="diffs-after" className="text-xs font-bold uppercase tracking-[0.14em] text-ink-3">
            {t.practice.differences.stationTitle}
          </h2>
          <p className="mt-1 text-sm text-ink-2">{t.practice.differences.stationHint}</p>
          <ul className="mt-3 space-y-2">
            {diffs.map((d) => (
              <li key={d.id}>
                <Link href={differenceHref(subjectId, d.id)} className="group flex items-start gap-3 rounded-xl border border-rule bg-paper px-3 py-2.5 hover:border-ink">
                  <span aria-hidden="true" className="mt-1 h-2.5 w-6 shrink-0 rounded-full" style={{ background: line.base }} />
                  <span className="min-w-0">
                    <span className="block font-semibold text-ink group-hover:underline">{d.title}</span>
                    <span lang="en" className="block text-sm italic text-ink-3">
                      {d.titleEn}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
      {verbs && (
        <section aria-labelledby="verbs-link" className="mb-10 rounded-2xl border border-rule bg-card p-5">
          <h2 id="verbs-link" className="text-xs font-bold uppercase tracking-[0.14em] text-ink-3">
            {t.verbs.stationTitle}
          </h2>
          <p className="mt-1 text-sm text-ink-2">{t.verbs.stationHint}</p>
          <Link href={verbsHref(subjectId)} className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-paper">
            {t.verbs.title} <span aria-hidden="true">→</span>
          </Link>
        </section>
      )}
    </>
  );
}
