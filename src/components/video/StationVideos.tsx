import { CHANNEL, PLAYLIST_URL, stationVideos, videoHref } from "@/content/videos";
import { t } from "@/i18n";

/** Extra videos for a station, with the author's credit (the channel and its playlist). */
export function StationVideos({ subjectId, nodeId }: { subjectId: string; nodeId: string }) {
  const list = stationVideos(subjectId, nodeId);
  if (list.length === 0) return null;
  return (
    <section aria-labelledby="station-videos" className="mb-10 rounded-2xl border border-rule bg-card p-5">
      <h2 id="station-videos" className="text-xs font-bold uppercase tracking-[0.14em] text-ink-3">
        {t.videos.title}
      </h2>
      <p className="mt-1 text-sm text-ink-2">
        {t.videos.credit(CHANNEL)} <a href={PLAYLIST_URL} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">{t.videos.playlist}</a>
      </p>
      <ul className="mt-3 space-y-2">
        {list.map((v) => (
          <li key={v.id}>
            <a href={videoHref(v.id)} target="_blank" rel="noopener noreferrer" className="flex items-start gap-2 text-sm font-semibold text-ink underline-offset-2 hover:underline">
              <span aria-hidden="true">▶</span>
              <span>
                {v.title} <span className="sr-only">{t.videos.newTab}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
