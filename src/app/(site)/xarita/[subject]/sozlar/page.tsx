import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PracticeHeader } from "@/components/practice/PracticeHeader";
import { VocabTrainer } from "@/components/vocabulary/VocabTrainer";
import { vocabularyData, vocabularySubjects } from "@/content/vocabulary";
import { t } from "@/i18n";
import { practiceHref } from "@/map/links";
import { getMap } from "@/map/load";

type Params = { subject: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return vocabularySubjects.map((subject) => ({ subject }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const graph = getMap((await params).subject);
  if (!graph) return {};
  return { title: `${t.practice.vocabulary.title} · ${graph.subjectTitle}`, description: t.practice.vocabulary.metaDescription };
}

/**
 * «Soʻz boyligi» (2026-12-08): the map's strand S-VOCAB «Eng koʻp ishlatiladigan soʻzlar» as its own page — everyday
 * words by topic (public lists), cards and a test with spaced review (members only, lib/vocab-store).
 */
export default async function VocabularyPage({ params }: { params: Promise<Params> }) {
  const { subject } = await params;
  const graph = getMap(subject);
  const sets = vocabularyData(subject);
  if (!graph || sets.length === 0) notFound();
  const v = t.practice.vocabulary;
  return (
    <article className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <PracticeHeader back={practiceHref(subject)} backLabel={t.practice.back} count={v.count(sets.length, sets.reduce((n, s) => n + s.words.length, 0))} title={v.title} titleEn={v.titleEn} intro={v.intro} />
      <div className="mt-10">
        <VocabTrainer sets={sets} />
      </div>
    </article>
  );
}
