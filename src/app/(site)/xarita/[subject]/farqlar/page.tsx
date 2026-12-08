import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PracticeHeader } from "@/components/practice/PracticeHeader";
import { differenceSubjects, differences, type DiffLevel } from "@/content/differences";
import { t } from "@/i18n";
import { lineColor } from "@/lib/lines";
import { differenceHref, practiceHref } from "@/map/links";
import { getMap } from "@/map/load";
import { stationNumber } from "@/map/view";

type Params = { subject: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return differenceSubjects.map((subject) => ({ subject }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const graph = getMap((await params).subject);
  if (!graph) return {};
  return { title: `${t.practice.differences.title} · ${graph.subjectTitle}`, description: t.practice.differences.metaDescription };
}

const LEVELS: DiffLevel[] = ["A1", "A2", "B1"];

/**
 * «Farqlar» (user request 2026-12-08, docs/farqlar-mezonlari.md): similar forms side by side, by level, each level in
 * the order of the station after which the difference opens. Public; each difference's test needs a profile.
 */
export default async function DifferencesPage({ params }: { params: Promise<Params> }) {
  const { subject } = await params;
  const graph = getMap(subject);
  const list = differences(subject);
  if (!graph || list.length === 0) notFound();
  const c = t.practice.differences;

  return (
    <article className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <PracticeHeader back={practiceHref(subject)} backLabel={t.practice.back} count={c.count(list.length)} title={c.title} titleEn={c.titleEn} intro={c.intro} />
      <p className="rise mt-3 max-w-2xl text-sm text-ink-3" style={{ "--d": "60ms" } as React.CSSProperties}>
        {c.membersNote}
      </p>

      {LEVELS.map((level, li) => {
        const items = list.filter((d) => d.level === level);
        if (items.length === 0) return null;
        const line = lineColor(li);
        return (
          <section key={level} aria-labelledby={`farq-${level}`} className="mt-10">
            <h2 id={`farq-${level}`} className="flex items-center gap-3 text-2xl font-extrabold tracking-tight text-ink">
              <span aria-hidden="true" className="tabular flex h-9 w-9 items-center justify-center rounded-full text-sm font-extrabold" style={{ background: line.base, color: line.fg }}>
                {level}
              </span>
              {c.levels[level]}
            </h2>
            <p className="mt-1 text-sm text-ink-2">
              {c.levelIntro[level]} {c.count(items.length)}.
            </p>
            <ol className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {items.map((d, i) => (
                <li key={d.id}>
                  <Link href={differenceHref(subject, d.id)} className="group flex h-full items-start gap-3 rounded-2xl border border-rule bg-card p-4 transition-colors hover:border-ink">
                    <span
                      aria-hidden="true"
                      className="tabular flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-[3px] border-ink bg-card text-xs font-extrabold text-ink"
                      style={{ boxShadow: `inset 0 0 0 3px ${line.base}` }}
                    >
                      {i + 1}
                    </span>
                    <span className="min-w-0">
                      <span className="block font-bold text-ink group-hover:underline">{d.title}</span>
                      <span lang="en" className="mt-0.5 block text-sm italic text-ink-3">
                        {d.titleEn}
                      </span>
                      <span className="tabular mt-2 block text-xs text-ink-3">
                        {c.after(stationNumber(graph, d.after))} · {c.forms(d.forms.length)}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </section>
        );
      })}
    </article>
  );
}
