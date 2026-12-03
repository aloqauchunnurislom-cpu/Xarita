import Link from "next/link";
import { StationVideos } from "@/components/video/StationVideos";
import { verbStations } from "@/content/verbs";
import { t } from "@/i18n";
import { verbsHref } from "@/map/links";
import { ReadAfter } from "./ReadAfter";

/** What a station page offers beside its lesson: reading texts for after it, and the irregular verbs trainer where it helps. */
export function StationExtras({ subjectId, nodeId, levelIndex, lang }: { subjectId: string; nodeId: string; levelIndex: number; lang: string }) {
  const verbs = verbStations[subjectId]?.includes(nodeId);
  return (
    <>
      <ReadAfter subjectId={subjectId} nodeId={nodeId} levelIndex={levelIndex} lang={lang} />
      <StationVideos subjectId={subjectId} nodeId={nodeId} />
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
