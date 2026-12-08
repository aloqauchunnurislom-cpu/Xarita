import Link from "next/link";
import { t } from "@/i18n";
import { strandHref } from "@/map/links";
import type { MapView } from "@/map/view";
import { Marker } from "./Marker";
import { StrandMark } from "./StrandMark";

/** What the signs mean, and the strands that run beside the stations. */
export function MapLegend({ view }: { view: MapView }) {
  const line = (dashed: boolean) => (
    <svg aria-hidden="true" viewBox="0 0 28 12" className="h-3 w-7">
      <path
        d="M0 6h28"
        fill="none"
        stroke={dashed ? "var(--ink-3)" : "var(--l0)"}
        strokeWidth={dashed ? 1.5 : 6}
        strokeDasharray={dashed ? "4 4" : undefined}
      />
    </svg>
  );
  const items = [
    { key: "module", mark: <Marker type="module" levelIndex={0} />, label: t.graph.legendModule },
    { key: "review", mark: <Marker type="review" levelIndex={0} />, label: t.graph.legendReview },
    { key: "edge", mark: line(false), label: t.graph.legendEdge },
    { key: "here", mark: <span className="here-pulse block rounded-full"><Marker type="module" levelIndex={0} /></span>, label: t.graph.legendHere },
  ];
  const levelOf = (nodeId: string) => view.nodes.find((n) => n.id === nodeId)!.levelIndex;

  return (
    <div className="grid gap-x-10 gap-y-6 rounded-2xl border border-rule bg-card px-5 py-5 md:grid-cols-2">
      <section aria-labelledby="legend-title">
        <h2 id="legend-title" className="text-sm font-bold uppercase tracking-[0.14em] text-ink">
          {t.graph.legendTitle}
        </h2>
        <ul className="mt-3 space-y-2 text-sm text-ink-2">
          {items.map((it) => (
            <li key={it.key} className="flex items-center gap-3">
              <span aria-hidden="true" className="flex w-8 shrink-0 justify-center">
                {it.mark}
              </span>
              {it.label}
            </li>
          ))}
        </ul>
        <p className="mt-3 text-sm text-ink-3">{t.graph.legendHint}</p>
      </section>
      {view.strands.length > 0 && (
        <section aria-labelledby="strands-title">
          <h2 id="strands-title" className="text-sm font-bold uppercase tracking-[0.14em] text-ink">
            {t.graph.strandsTitle}
          </h2>
          <p className="mt-1 text-sm text-ink-3">{t.graph.strandsText}</p>
          <ul className="mt-3 space-y-2 text-sm text-ink-2">
            {view.strands.map((s, i) => {
              const href = strandHref(view.subjectId, s.id);
              return (
              <li key={s.id} className="flex gap-3">
                <StrandMark index={i} />
                <span className="min-w-0">
                  {href ? (
                    <Link href={href} className="font-semibold text-ink underline decoration-rule-2 underline-offset-2 hover:decoration-ink">
                      {s.title} <span aria-hidden="true">→</span>
                    </Link>
                  ) : (
                    s.title
                  )}
                  <span className="block text-xs text-ink-3">
                    {t.graph.strandRange(view.levels[levelOf(s.startsAt)].title, view.levels[s.lastLevel].title)}
                  </span>
                </span>
              </li>
              );
            })}
          </ul>
        </section>
      )}
    </div>
  );
}
