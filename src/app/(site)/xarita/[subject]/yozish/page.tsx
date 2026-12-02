import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PracticeHeader } from "@/components/practice/PracticeHeader";
import { WritingView } from "@/components/practice/WritingView";
import { practiceData, practiceSubjects } from "@/content/practice";
import { t } from "@/i18n";
import { practiceHref } from "@/map/links";
import { getMap } from "@/map/load";

type Params = { subject: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return practiceSubjects.map((subject) => ({ subject }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const graph = getMap((await params).subject);
  if (!graph) return {};
  return { title: `${t.practice.writing.title} · ${graph.subjectTitle}`, description: t.practice.writing.metaDescription };
}

/** Writing samples (A1–B2, 20 each): the tasks are public, a sample opens with a profile. */
export default async function WritingPage({ params }: { params: Promise<Params> }) {
  const { subject } = await params;
  const graph = getMap(subject);
  const data = practiceData(subject);
  if (!graph || !data) notFound();
  const c = t.practice.writing;

  return (
    <article className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
      <PracticeHeader back={practiceHref(subject)} backLabel={t.practice.back} count={c.count(data.writing.length)} title={c.title} titleEn={c.titleEn} intro={c.intro} />
      <p className="rise mt-3 max-w-2xl text-sm text-ink-3" style={{ "--d": "60ms" } as React.CSSProperties}>
        {t.practice.membersNote}
      </p>
      <div className="rise mt-8" style={{ "--d": "80ms" } as React.CSSProperties}>
        <WritingView samples={data.writing} lang={graph.contentLang} />
      </div>
    </article>
  );
}
