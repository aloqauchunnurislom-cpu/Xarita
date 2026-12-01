import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MemberGate } from "@/components/user/MemberGate";
import { VerbsTrainer } from "@/components/verbs/VerbsTrainer";
import { verbsData, verbSubjects } from "@/content/verbs";
import { t } from "@/i18n";
import { mapHref } from "@/map/links";
import { getMap } from "@/map/load";

type Params = { subject: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return verbSubjects.map((subject) => ({ subject }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const graph = getMap((await params).subject);
  if (!graph) return {};
  return { title: `${t.verbs.title} · ${graph.subjectTitle}`, description: t.verbs.metaDescription };
}

/** Irregular verbs: the table and four kinds of practice (plan docs/reja.md §4 N). Members only, like the station pages. */
export default async function VerbsPage({ params }: { params: Promise<Params> }) {
  const { subject } = await params;
  const graph = getMap(subject);
  const data = verbsData(subject);
  if (!graph || !data) notFound();

  return (
    <MemberGate>
      <article className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
        <nav aria-label={t.graph.breadcrumb} className="rise text-sm">
          <Link href={mapHref(subject)} className="inline-flex items-center gap-1.5 font-semibold text-ink hover:underline">
            <span aria-hidden="true">←</span> {t.graph.back}
          </Link>
        </nav>
        <header className="rise mt-6" style={{ "--d": "40ms" } as React.CSSProperties}>
          <p className="tabular text-xs font-semibold uppercase tracking-[0.14em] text-ink-3">{t.verbs.count(data.verbs.length)}</p>
          <h1 className="mt-2 text-balance text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">{t.verbs.title}</h1>
          <p lang="en" className="mt-1 text-lg italic text-ink-3">
            {t.verbs.titleEn}
          </p>
          <p className="mt-5 max-w-2xl text-ink-2">{t.verbs.intro}</p>
        </header>
        <div className="rise mt-8" style={{ "--d": "80ms" } as React.CSSProperties}>
          <VerbsTrainer verbs={data.verbs} sentences={data.sentences} />
        </div>
      </article>
    </MemberGate>
  );
}
