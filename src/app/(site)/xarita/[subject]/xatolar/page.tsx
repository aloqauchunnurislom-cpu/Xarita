import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MistakesNotebook } from "@/components/mistakes/MistakesNotebook";
import { PracticeHeader } from "@/components/practice/PracticeHeader";
import { MemberGate } from "@/components/user/MemberGate";
import { t } from "@/i18n";
import { mapHref, practiceHref } from "@/map/links";
import { getMap } from "@/map/load";
import { mapSubjects } from "@/map/registry";

type Params = { subject: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return mapSubjects.map((s) => ({ subject: s.id }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const graph = getMap((await params).subject);
  if (!graph) return {};
  // a personal page: its content lives in the learner's browser only
  return { title: `${t.mistakes.title} · ${graph.subjectTitle}`, description: t.mistakes.metaDescription, robots: { index: false } };
}

/**
 * «Xatolar daftari» (2026-12-08): the wrong answers of the station and difference tests, asked again after a day and
 * after three days (lib/quiz-store). Members only; everything is in the browser, the page itself is empty static HTML.
 */
export default async function MistakesPage({ params }: { params: Promise<Params> }) {
  const { subject } = await params;
  const graph = getMap(subject);
  if (!graph) notFound();
  const m = t.mistakes;
  return (
    <article className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
      <PracticeHeader back={practiceHref(subject)} backLabel={t.practice.back} count={m.meta} title={m.title} titleEn={m.titleEn} intro={m.intro} />
      <div className="mt-10">
        <MemberGate>
          <MistakesNotebook subjectId={subject} lang={graph.contentLang === "en" ? "en" : undefined} mapHref={mapHref(subject)} />
        </MemberGate>
      </div>
    </article>
  );
}
