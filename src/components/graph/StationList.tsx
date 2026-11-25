import Link from "next/link";
import { t } from "@/i18n";
import { nodeHref } from "@/map/links";
import type { MapView } from "@/map/view";

/** The map as a plain list: what visitors without JavaScript (and search engines) get. */
export function StationList({ view }: { view: MapView }) {
  return (
    <ol className="space-y-8">
      {view.levels.map((level, i) => (
        <li key={level.id} id={`level-${level.id}`} className="scroll-mt-24">
          <h2 className="text-xl font-extrabold text-ink">
            {t.graph.lineLabel(i + 1)} — {level.title}
          </h2>
          <ol className="mt-3 space-y-2">
            {view.nodes
              .filter((n) => n.levelIndex === i)
              .map((n) => (
                <li key={n.id} id={`station-${n.id}`} className="scroll-mt-24">
                  <Link href={nodeHref(view.subjectId, n.id)} className="font-semibold text-ink underline underline-offset-4">
                    {n.number} {n.title}
                  </Link>
                  {n.needs.length > 0 && <p className="text-sm text-ink-3">{t.graph.needs(n.needs.join(", "))}</p>}
                </li>
              ))}
          </ol>
        </li>
      ))}
    </ol>
  );
}
