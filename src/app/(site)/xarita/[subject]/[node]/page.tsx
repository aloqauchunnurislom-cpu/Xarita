import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LessonSlot } from "@/components/graph/LessonSlot";
import { StationPrompts } from "@/components/graph/StationPrompts";
import { StationLessonView } from "@/components/lesson/StationLessonView";
import { StationExtras } from "@/components/reading/StationExtras";
import { reviewLesson, reviewQuiz, stationLesson } from "@/content/lessons";
import { MarkStation } from "@/components/graph/MarkStation";
import { StationScore } from "@/components/graph/StationScore";
import { MemberGate } from "@/components/user/MemberGate";
import { getSubject } from "@/content";
import { topicHref } from "@/content/links";
import { lessonsOf } from "@/map/lessons";
import { Neighbourhood, type Neighbour } from "@/components/graph/Neighbourhood";
import { PlatformStrip, type PlatformStop } from "@/components/graph/PlatformStrip";
import { StrandMark } from "@/components/graph/StrandMark";
import { TopicTable } from "@/components/graph/TopicTable";
import { lineColor } from "@/lib/lines";
import { t } from "@/i18n";
import { impliedPrerequisites, nextNodes, strandsOf } from "@/map/graph";
import { mapHref, mistakesHref, nodeHref, strandHref } from "@/map/links";
import { stationKey } from "@/map/progress";
import { getMap } from "@/map/load";
import { stationPrompts } from "@/map/prompts";
import { mapSubjects } from "@/map/registry";
import type { GraphNode, MapGraph } from "@/map/types";
import { stationNumber } from "@/map/view";

type Params = { subject: string; node: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return mapSubjects.flatMap((s) => [...getMap(s.id)!.nodes.keys()].map((node) => ({ subject: s.id, node })));
}

async function find(params: Promise<Params>) {
  const { subject, node } = await params;
  const graph = getMap(subject);
  const found = graph?.nodes.get(node);
  return graph && found ? { graph, node: found } : null;
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const found = await find(params);
  if (!found) return {};
  const { graph, node } = found;
  const level = graph.levels[node.levelIndex];
  return { title: `${node.title} · ${level.title}`, description: t.graph.nodeDescription(node.title, level.title) };
}

/** The module that teaches a topic (reviews only mix topics from modules). */
function homeOf(graph: MapGraph, topicId: number): GraphNode | undefined {
  return [...graph.nodes.values()].find((n) => n.type === "module" && [...n.anchor, ...n.satellites].includes(topicId));
}

const h2 = "text-xs font-bold uppercase tracking-[0.14em] text-ink-3";

/** One station on its own page: its topics, what it needs, what it opens. The lesson itself comes later. */
export default async function GraphNodePage({ params }: { params: Promise<Params> }) {
  const found = await find(params);
  if (!found) notFound();
  const { graph, node } = found;
  const { subjectId } = graph;
  const level = graph.levels[node.levelIndex];
  const line = lineColor(node.levelIndex);

  const neighbour = (n: GraphNode): Neighbour => ({
    id: n.id,
    title: n.title,
    number: stationNumber(graph, n.id),
    type: n.type,
    levelIndex: n.levelIndex,
  });
  const implied = impliedPrerequisites(graph.nodes, node.id);
  const next = nextNodes(graph, node.id);
  const strands = strandsOf(graph, node.id);
  const stationLessonData =
    stationLesson(subjectId, node.id) ??
    (node.type === "review" && !node.practice
      ? reviewLesson(node.covers.flatMap((tp) => {
          const home = homeOf(graph, tp);
          const l = home && stationLesson(subjectId, home.id);
          // a station with rules only (no test yet) gives a review nothing to mix
          return l && l.quiz.length > 0 ? [l] : [];
        }), reviewQuiz(subjectId, node.id))
      : undefined);
  // the next station in learning order (file order), for "keyingi bekat" after the test
  const order = graph.levels.flatMap((l) => l.nodeIds);
  const nextId = order[order.indexOf(node.id) + 1];
  const nextNode = nextId ? graph.nodes.get(nextId) : undefined;
  const prevId = order[order.indexOf(node.id) - 1];
  const prevNode = prevId ? graph.nodes.get(prevId) : undefined;
  const platformStop = (n: GraphNode): PlatformStop => ({
    href: nodeHref(subjectId, n.id),
    title: n.title,
    number: stationNumber(graph, n.id),
    lang: n.type === "module" ? graph.contentLang : undefined,
  });
  const nav = {
    subjectId,
    nodeId: node.id,
    next: nextNode && { href: nodeHref(subjectId, nextNode.id), title: nextNode.title, number: stationNumber(graph, nextNode.id) },
  };
  // the test's result and wrong answers are kept in the browser (lib/quiz-store → «Xatolar daftari»)
  const track = { key: `${subjectId}:${stationKey(node.id)}`, title: node.title, href: nodeHref(subjectId, node.id), notebook: true, notebookHref: mistakesHref(subjectId) };
  // ready AI prompts, built from the station's lesson (English map only: the prompts speak of learning English)
  const cefr = /\b(A1|A2|B1|B2|C1|C2)\b/.exec(level.title)?.[1] ?? null;
  const covered = node.type === "review" ? [...new Set(node.covers.flatMap((tp) => homeOf(graph, tp)?.title ?? []))] : undefined;
  const prompts =
    graph.contentLang === "en" && stationLessonData
      ? stationPrompts({
          title: node.title,
          level: cefr,
          focus: stationLessonData.rules.map((r) => (r.titleEn ? `${r.title} (${r.titleEn})` : r.title)),
          mistakes: stationLessonData.rules.flatMap((r) => (r.warn ? [r.warn] : [])),
          before: order
            .slice(0, Math.max(0, order.indexOf(node.id)))
            .flatMap((id) => (graph.nodes.get(id)?.type === "module" ? [graph.nodes.get(id)!.title] : []))
            .slice(-4),
          covers: covered,
        })
      : [];
  const content = getSubject(subjectId);
  const lessons = lessonsOf(subjectId, node.id).flatMap((topicId) => {
    const topic = content?.levels.flatMap((l) => l.topics).find((tp) => tp.id === topicId);
    return topic ? [{ title: topic.title, href: topicHref(subjectId, topicId) }] : [];
  });

  const topicRows = (ids: number[], caption: string, withHome = false) => (
    <TopicTable
      subjectId={subjectId}
      lang={graph.contentLang}
      caption={caption}
      rows={ids.map((id) => {
        const home = withHome ? homeOf(graph, id) : undefined;
        return { topic: graph.topics.get(id)!, home: home && { number: stationNumber(graph, home.id), title: home.title, href: nodeHref(subjectId, home.id) } };
      })}
    />
  );

  // members only (user decision 2026-11-29): guests see the map's outline, stations open with a profile
  return (
    <MemberGate>
    <article className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <nav aria-label={t.graph.breadcrumb} className="rise flex flex-wrap items-center gap-2 text-sm">
        <Link href={`${mapHref(subjectId)}#station-${node.id}`} className="inline-flex items-center gap-1.5 font-semibold text-ink hover:underline">
          <span aria-hidden="true">←</span> {t.graph.back}
        </Link>
        <span aria-hidden="true" className="text-ink-3">/</span>
        <Link href={`${mapHref(subjectId)}#level-${level.id}`} className="text-ink-2 hover:underline">
          {t.graph.lineLabel(node.levelIndex + 1)} — {level.title}
        </Link>
      </nav>

      {/* the station sign: a full-width band in the line's colour (design plan D4) */}
      <header
        className="rise mt-6 rounded-2xl px-5 py-6 sm:px-8 sm:py-8"
        style={{ "--d": "40ms", background: line.base, color: line.fg } as React.CSSProperties}
      >
        <div className="flex gap-4 sm:gap-5">
        <span
          aria-hidden="true"
          className="tabular flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-4 text-base font-extrabold sm:h-14 sm:w-14"
          style={{ borderColor: line.fg, background: line.base, color: line.fg }}
        >
          {node.levelIndex + 1}
        </span>
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] opacity-85">
            {t.graph.lineLabel(node.levelIndex + 1)} · {node.type === "review" ? (node.practice ? t.graph.practice : t.graph.review) : t.graph.module} ·{" "}
            <span className="tabular">{stationNumber(graph, node.id)}</span>
          </p>
          <h1 lang={node.type === "module" ? graph.contentLang : undefined} className="mt-1 text-balance text-2xl font-extrabold tracking-tight sm:text-4xl">
            {node.title}
          </h1>
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <MarkStation subjectId={subjectId} nodeId={node.id} levelIndex={node.levelIndex} href={nodeHref(subjectId, node.id)} />
            {stationLessonData && <StationScore subjectId={subjectId} nodeId={node.id} />}
          </div>
        </div>
        </div>
        <PlatformStrip
          prev={prevNode && platformStop(prevNode)}
          current={{ title: node.title, number: stationNumber(graph, node.id), lang: node.type === "module" ? graph.contentLang : undefined }}
          next={nextNode && platformStop(nextNode)}
          fg={line.fg}
        />
      </header>

      <div className="rise mt-8 grid grid-cols-1 items-start gap-x-10 gap-y-8 lg:grid-cols-[minmax(0,1fr)_22rem]" style={{ "--d": "80ms" } as React.CSSProperties}>
        <div>
          {stationLessonData && (
            <div className="mb-10">
              <StationLessonView lesson={stationLessonData} levelIndex={node.levelIndex} nav={nav} track={track} />
            </div>
          )}
          <StationPrompts prompts={prompts} c={line} />
          <StationExtras subjectId={subjectId} nodeId={node.id} levelIndex={node.levelIndex} lang={graph.contentLang} />
          {node.type === "module" ? (
            <>
              <section aria-labelledby="anchor-title">
                <h2 id="anchor-title" className={h2}>{node.anchor.length > 1 ? t.graph.anchors : t.graph.anchor}</h2>
                {topicRows(node.anchor, node.anchor.length > 1 ? t.graph.anchors : t.graph.anchor)}
              </section>
              <section aria-labelledby="satellites-title" className="mt-8">
                <h2 id="satellites-title" className={h2}>{t.graph.satellites}</h2>
                {node.satellites.length > 0 ? topicRows(node.satellites, t.graph.satellites) : <p className="mt-2 text-sm text-ink-3">{t.graph.noSatellites}</p>}
              </section>
            </>
          ) : (
            <section aria-labelledby="covers-title">
              <h2 id="covers-title" className={h2}>{t.graph.covers}</h2>
              {topicRows(node.covers, t.graph.covers, true)}
            </section>
          )}
          <p className="mt-3 text-xs text-ink-3">{t.graph.topicLabels[subjectId]?.note ?? t.graph.statusNote}</p>
          {strands.length > 0 && (
            <section aria-labelledby="strands-title" className="mt-8">
              <h2 id="strands-title" className={h2}>{t.graph.strandsTitle}</h2>
              <p className="mt-2 text-sm text-ink-3">{t.graph.strandsText}</p>
              <ul className="mt-3 space-y-2 text-sm text-ink-2">
                {strands.map((s) => {
                  const href = strandHref(subjectId, s.id);
                  return (
                    <li key={s.id} className="flex gap-3">
                      <StrandMark index={graph.strands.indexOf(s)} />
                      {href ? (
                        <Link href={href} className="min-w-0 font-semibold text-ink underline decoration-rule-2 underline-offset-2 hover:decoration-ink">
                          {s.title} <span aria-hidden="true">→</span>
                        </Link>
                      ) : (
                        <span className="min-w-0">{s.title}</span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </section>
          )}
        </div>

        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <Neighbourhood
            subjectId={subjectId}
            lang={graph.contentLang}
            current={neighbour(node)}
            before={node.prerequisites.map((id) => ({ ...neighbour(graph.nodes.get(id)!), implied: implied.has(id) }))}
            ready={next.ready.map(neighbour)}
            later={next.later.map((l) => ({ ...neighbour(l.node), missing: l.missing.map(neighbour) }))}
          />
        </div>

        {/* a station with its own test no longer needs the "under construction" slot; one with rules only keeps it */}
        {(!stationLessonData || stationLessonData.quiz.length === 0) && (
          <LessonSlot levelIndex={node.levelIndex} lessons={lessons} rulesReady={(stationLessonData?.rules.length ?? 0) > 0} />
        )}
      </div>
    </article>
    </MemberGate>
  );
}
