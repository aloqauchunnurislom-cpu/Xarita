import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PracticeHeader } from "@/components/practice/PracticeHeader";
import { duration, listeningCount, listeningData, listeningSubjects, shortTitle, videoHref } from "@/content/listening";
import { t } from "@/i18n";
import { lineColor } from "@/lib/lines";
import { practiceHref } from "@/map/links";
import { getMap } from "@/map/load";

type Params = { subject: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return listeningSubjects.map((subject) => ({ subject }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const graph = getMap((await params).subject);
  if (!graph) return {};
  return { title: `${t.practice.listening.title} · ${graph.subjectTitle}`, description: t.practice.listening.metaDescription };
}

/**
 * Listening (user request 2026-12-08): shadowing videos from a YouTube playlist, short topics first, then longer
 * stories. Public; the videos open on YouTube in a new tab and the channel is credited.
 */
export default async function ListeningPage({ params }: { params: Promise<Params> }) {
  const { subject } = await params;
  const graph = getMap(subject);
  const data = listeningData(subject);
  if (!graph || !data) notFound();
  const c = t.practice.listening;

  return (
    <article className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <PracticeHeader back={practiceHref(subject)} backLabel={t.practice.back} count={c.count(listeningCount(data))} title={c.title} titleEn={c.titleEn} intro={c.intro} />
      <p className="rise mt-3 max-w-2xl text-sm text-ink-3" style={{ "--d": "60ms" } as React.CSSProperties}>
        {c.level(data.level)} · {c.credit(data.channel)}{" "}
        <a href={data.playlistUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-ink underline underline-offset-2">
          {c.playlist}
          <span className="sr-only"> {c.newTab}</span>
        </a>
      </p>

      <section aria-labelledby="listening-how" className="rise mt-8 max-w-3xl rounded-2xl border border-rule bg-card p-5" style={{ "--d": "80ms" } as React.CSSProperties}>
        <h2 id="listening-how" className="text-xs font-bold uppercase tracking-[0.14em] text-ink-3">
          {c.howTitle}
        </h2>
        <ol className="mt-3 space-y-2 text-sm text-ink-2">
          {c.how.map((step, i) => (
            <li key={i} className="flex gap-3">
              <span aria-hidden="true" className="tabular flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 border-ink text-xs font-bold text-ink">
                {i + 1}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </section>

      {data.groups.map((g, gi) => {
        const head = c.groups[g.id];
        const line = lineColor(gi);
        return (
          <section key={g.id} aria-labelledby={`listening-${g.id}`} className="mt-10">
            <h2 id={`listening-${g.id}`} className="flex items-center gap-3 text-2xl font-extrabold tracking-tight text-ink">
              <span aria-hidden="true" className="h-3 w-10 rounded-full" style={{ background: line.base }} />
              {head.title}
            </h2>
            <p className="mt-1 text-sm text-ink-2">
              {head.text} {c.count(g.videos.length)}.
            </p>
            <ol className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {g.videos.map((v, i) => (
                <li key={v.id}>
                  <a
                    href={videoHref(v.id)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex h-full items-start gap-3 rounded-2xl border border-rule bg-card p-4 transition-colors hover:border-ink"
                  >
                    <span
                      aria-hidden="true"
                      className="tabular flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-[3px] border-ink bg-card text-xs font-extrabold text-ink"
                      style={{ boxShadow: `inset 0 0 0 3px ${line.base}` }}
                    >
                      {i + 1}
                    </span>
                    <span className="min-w-0">
                      <span lang="en" className="block font-bold text-ink group-hover:underline">
                        {shortTitle(v.title)}
                      </span>
                      <span className="tabular mt-1 block text-xs text-ink-3">
                        ▶ {c.minutes(duration(v.seconds))}
                        <span className="sr-only"> {c.newTab}</span>
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </section>
        );
      })}
    </article>
  );
}
