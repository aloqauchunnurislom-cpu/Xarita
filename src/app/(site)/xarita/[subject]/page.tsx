import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MapCanvas } from "@/components/graph/MapCanvas";
import { MapLegend } from "@/components/graph/MapLegend";
import { MapProgress } from "@/components/graph/MapProgress";
import { StationList } from "@/components/graph/StationList";
import { LineBullet } from "@/components/ui/LineBullet";
import { t } from "@/i18n";
import Link from "next/link";
import { themesHref } from "@/map/links";
import { getMap } from "@/map/load";
import { getThemes } from "@/map/themes";
import { mapSubjects } from "@/map/registry";
import { toView } from "@/map/view";

type Params = { subject: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return mapSubjects.map((s) => ({ subject: s.id }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const graph = getMap((await params).subject);
  if (!graph) return {};
  return { title: t.graph.metaTitle(graph.subjectTitle), description: t.graph.metaDescription(graph.subjectTitle) };
}

/** The graph map: open to everyone, driven by data/<subject>_topics.json. */
export default async function GraphMapPage({ params }: { params: Promise<Params> }) {
  const graph = getMap((await params).subject);
  if (!graph) notFound();
  const view = toView(graph);
  const reviews = view.nodes.filter((n) => n.type === "review").length;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <header className="rise">
        <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">{t.graph.title(graph.subjectTitle)}</h1>
        <p className="mt-4 max-w-2xl text-ink-2">{t.graph.intro}</p>
        <p className="tabular mt-3 text-sm font-medium text-ink-3">{t.graph.stats(view.levels.length, view.nodes.length - reviews, reviews)}</p>
        <MapProgress subjectId={view.subjectId} nodeIds={view.nodes.map((n) => n.id)} />
        <nav aria-label={t.graph.linesNav} className="mt-5">
          <ul className="flex flex-wrap gap-2">
            {view.levels.map((level, i) => (
              <li key={level.id}>
                <a
                  href={`#level-${level.id}`}
                  className="inline-flex items-center gap-2 rounded-full border border-rule-2 bg-card py-1 pl-1 pr-3.5 text-sm font-semibold text-ink transition-colors hover:border-ink"
                >
                  <LineBullet index={i} code={String(i + 1)} size="sm" />
                  {level.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        {getThemes(graph.subjectId) && (
          <Link
            href={themesHref(graph.subjectId)}
            className="mt-5 inline-flex items-center gap-3 rounded-2xl border border-rule-2 bg-card px-4 py-2.5 text-sm transition-colors hover:border-ink"
          >
            <span className="min-w-0">
              <span className="block font-bold text-ink">{t.graph.themesLink}</span>
              <span className="block text-ink-3">{t.graph.themesLinkHint}</span>
            </span>
            <span aria-hidden="true" className="text-ink">→</span>
          </Link>
        )}
      </header>
      {/* the map first, its key after it — like a printed map (design plan D3) */}
      <div className="mt-8 flex flex-col gap-6">
        <MapCanvas view={view}>
          <StationList view={view} />
        </MapCanvas>
        <MapLegend view={view} />
      </div>
    </div>
  );
}
