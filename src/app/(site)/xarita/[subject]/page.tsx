import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MapCanvas } from "@/components/graph/MapCanvas";
import { StationList } from "@/components/graph/StationList";
import { t } from "@/i18n";
import { getMap } from "@/map/load";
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
      <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{t.graph.title(graph.subjectTitle)}</h1>
      <p className="mt-3 max-w-2xl text-ink-2">{t.graph.intro}</p>
      <p className="mt-2 text-sm text-ink-3">{t.graph.stats(view.levels.length, view.nodes.length - reviews, reviews)}</p>
      <div className="mt-8">
        <MapCanvas view={view}>
          <StationList view={view} />
        </MapCanvas>
      </div>
    </div>
  );
}
