import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapCanvas } from "@/components/graph/MapCanvas";
import { MapLegend } from "@/components/graph/MapLegend";
import { MapProgress } from "@/components/graph/MapProgress";
import { StationList } from "@/components/graph/StationList";
import { LineBullet } from "@/components/ui/LineBullet";
import { t } from "@/i18n";
import { MapGate } from "@/components/graph/MapGate";
import { MapExtras, type MapExtra } from "@/components/reading/MapExtras";
import { practiceExtras } from "@/components/practice/extras";
import { practiceData } from "@/content/practice";
import { ThemesRibbon } from "@/components/themes/ThemesRibbon";
import { mapHref, practiceHref, themesHref, verbsHref } from "@/map/links";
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
  const themes = getThemes(graph.subjectId);
  // the practice sections beside the map (themes have their own ribbon above, verbs are linked from their stations),
  // then the hub with all of them
  const extras: MapExtra[] = [
    ...practiceExtras(graph.subjectId).filter((x) => x.href !== themesHref(graph.subjectId) && x.href !== verbsHref(graph.subjectId)),
    ...(practiceData(graph.subjectId)
      ? [{ href: practiceHref(graph.subjectId), title: t.practice.title, titleEn: t.practice.titleEn, hint: t.practice.mapHint, meta: t.practice.count(practiceExtras(graph.subjectId).length), lineIndex: 5, code: "+" }]
      : []),
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <header className="rise">
        <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">{t.graph.title(graph.subjectTitle)}</h1>
        <p className="mt-4 max-w-2xl text-ink-2">{t.graph.intro}</p>
        <p className="tabular mt-3 text-sm font-medium text-ink-3">{t.graph.stats(view.levels.length, view.nodes.length - reviews, reviews)}</p>
        <MapProgress subjectId={view.subjectId} nodeIds={view.nodes.map((n) => n.id)} />
        {/* every subject's map, the current one marked (Diskret tuzilmalar joined 2026-12-02) */}
        {mapSubjects.length > 1 && (
          <nav aria-label={t.graph.subjectsNav} className="mt-5">
            <ul className="flex flex-wrap gap-2">
              {mapSubjects.map((s) => (
                <li key={s.id}>
                  <Link
                    href={mapHref(s.id)}
                    aria-current={s.id === graph.subjectId ? "page" : undefined}
                    className={`inline-flex rounded-full border px-3.5 py-1.5 text-sm font-semibold transition-colors ${s.id === graph.subjectId ? "border-ink bg-ink text-paper" : "border-rule-2 bg-card text-ink hover:border-ink"}`}
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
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
      </header>
      {/* the map first, its key after it — like a printed map (design plan D3) */}
      <div className="mt-8 flex flex-col gap-6">
        {themes && <ThemesRibbon subjectId={graph.subjectId} plan={themes} lang={graph.contentLang} />}
        <MapExtras items={extras} />
        <MapGate href={mapHref(graph.subjectId)} />
        <MapCanvas view={view}>
          <StationList view={view} />
        </MapCanvas>
        <MapLegend view={view} />
      </div>
    </div>
  );
}
