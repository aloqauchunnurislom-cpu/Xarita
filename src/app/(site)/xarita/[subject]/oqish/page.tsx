import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LineBullet } from "@/components/ui/LineBullet";
import { GateLink } from "@/components/user/MemberGate";
import { readingShort, readingStories, readingSubjects, readingTexts, sentenceCount, wordCount, type ReadingText } from "@/content/reading";
import { t } from "@/i18n";
import { lineColor } from "@/lib/lines";
import { mapHref, readingTextHref } from "@/map/links";
import { getMap } from "@/map/load";
import { stationNumber } from "@/map/view";

type Params = { subject: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return readingSubjects.map((subject) => ({ subject }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const graph = getMap((await params).subject);
  if (!graph) return {};
  return { title: `${t.reading.title} · ${graph.subjectTitle}`, description: t.reading.metaDescription };
}

/**
 * Graded reading texts (plan docs/reja.md §4 R): the list is public, line by line in map order; a text opens with a
 * profile (like the station pages), so its links are GateLinks.
 */
export default async function ReadingListPage({ params }: { params: Promise<Params> }) {
  const { subject } = await params;
  const graph = getMap(subject);
  const texts = readingTexts(subject);
  if (!graph || texts.length === 0) notFound();
  const order = graph.levels.flatMap((l) => l.nodeIds);
  const byStation = (a: ReadingText, b: ReadingText) => order.indexOf(a.after) - order.indexOf(b.after);
  const sorted = readingShort(subject).sort(byStation);
  const stories = readingStories(subject).sort(byStation);
  const card = (r: ReadingText, meta: string) => (
    <li key={r.id}>
      <GateLink
        href={readingTextHref(subject, r.id)}
        className="group flex h-full flex-col rounded-2xl border border-rule bg-card p-4 transition-colors hover:border-ink sm:p-5"
        style={{ borderLeft: `6px solid ${lineColor(graph.nodes.get(r.after)?.levelIndex ?? 0).base}` }}
      >
        <span className="tabular text-xs font-semibold uppercase tracking-[0.12em] text-ink-3">
          {t.reading.after(stationNumber(graph, r.after))} · {r.topic}
        </span>
        <span lang={graph.contentLang} className="mt-2 block text-lg font-bold leading-snug text-ink group-hover:underline">
          {r.titleEn}
        </span>
        <span className="mt-0.5 block text-sm text-ink-2">{r.title}</span>
        <span className="tabular mt-3 text-xs text-ink-3">{meta}</span>
      </GateLink>
    </li>
  );

  return (
    <article className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
      <nav aria-label={t.graph.breadcrumb} className="rise text-sm">
        <Link href={mapHref(subject)} className="inline-flex items-center gap-1.5 font-semibold text-ink hover:underline">
          <span aria-hidden="true">←</span> {t.graph.back}
        </Link>
      </nav>

      <header className="rise mt-6" style={{ "--d": "40ms" } as React.CSSProperties}>
        <p className="tabular text-xs font-semibold uppercase tracking-[0.14em] text-ink-3">{stories.length > 0 ? t.reading.counts(stories.length, sorted.length) : t.reading.count(texts.length)}</p>
        <h1 className="mt-2 text-balance text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">{t.reading.title}</h1>
        <p lang="en" className="mt-1 text-lg italic text-ink-3">
          {t.reading.titleEn}
        </p>
        <p className="mt-5 max-w-2xl text-ink-2">{t.reading.intro}</p>
      </header>

      {stories.length > 0 && (
        <section aria-labelledby="reading-stories" className="rise mt-10" style={{ "--d": "60ms" } as React.CSSProperties}>
          <h2 id="reading-stories" className="flex flex-wrap items-baseline gap-x-3 text-2xl font-extrabold tracking-tight text-ink">
            {t.reading.stories}
            <span lang="en" className="text-base font-normal italic text-ink-3">
              {t.reading.storiesEn}
            </span>
          </h2>
          <p className="mt-2 max-w-2xl text-ink-2">{t.reading.storiesIntro}</p>
          {graph.levels.map((level, i) => {
            const items = stories.filter((r) => graph.nodes.get(r.after)?.levelIndex === i);
            if (items.length === 0) return null;
            return (
              <div key={level.id} className="mt-6">
                <h3 id={`stories-${level.id}`} className="flex items-center gap-3 text-lg font-extrabold tracking-tight text-ink">
                  <LineBullet index={i} code={String(i + 1)} />
                  <span>{level.title}</span>
                </h3>
                <ol aria-labelledby={`stories-${level.id}`} className="mt-3 grid gap-3 sm:grid-cols-2">
                  {items.map((r) => card(r, [t.reading.sentences(sentenceCount(r)), t.reading.words(wordCount(r)), t.reading.idiomsCount(r.idioms?.length ?? 0), t.reading.questionsCount(r.questions.length)].join(" · ")))}
                </ol>
              </div>
            );
          })}
        </section>
      )}

      {stories.length > 0 && <h2 className="mt-14 border-t border-rule pt-8 text-2xl font-extrabold tracking-tight text-ink">{t.reading.texts}</h2>}

      <div className="mt-8 space-y-10">
        {graph.levels.map((level, i) => {
          const items = sorted.filter((r) => graph.nodes.get(r.after)?.levelIndex === i);
          return (
            <section key={level.id} aria-labelledby={`reading-${level.id}`} className="rise" style={{ "--d": `${80 + i * 40}ms` } as React.CSSProperties}>
              <h3 id={`reading-${level.id}`} className="flex items-center gap-3 text-xl font-extrabold tracking-tight text-ink">
                <LineBullet index={i} code={String(i + 1)} />
                <span>{level.title}</span>
              </h3>
              {items.length === 0 ? (
                <p className="mt-3 text-sm text-ink-3">{t.reading.lineEmpty}</p>
              ) : (
                <ol aria-label={t.reading.listLabel} className="mt-4 grid gap-3 sm:grid-cols-2">
                  {items.map((r) => card(r, `${t.reading.words(wordCount(r))} · ${t.reading.questionsCount(r.questions.length)}`))}
                </ol>
              )}
            </section>
          );
        })}
      </div>
    </article>
  );
}
