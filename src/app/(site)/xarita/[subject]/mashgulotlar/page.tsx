import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PracticeHeader } from "@/components/practice/PracticeHeader";
import { practiceExtras } from "@/components/practice/extras";
import { MapExtras } from "@/components/reading/MapExtras";
import { practiceSubjects } from "@/content/practice";
import { t } from "@/i18n";
import { mapHref } from "@/map/links";
import { getMap } from "@/map/load";

type Params = { subject: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return practiceSubjects.map((subject) => ({ subject }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const graph = getMap((await params).subject);
  if (!graph) return {};
  return { title: `${t.practice.title} · ${graph.subjectTitle}`, description: t.practice.metaDescription };
}

/**
 * The practice section (user request 2026-12-01): one place for everything beside the map's lessons — conversation,
 * idioms, translation, reading, thematic topics and irregular verbs. Public; each section decides what needs a profile.
 */
export default async function PracticeHubPage({ params }: { params: Promise<Params> }) {
  const { subject } = await params;
  const graph = getMap(subject);
  if (!graph) notFound();
  const items = practiceExtras(subject);

  return (
    <article className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <PracticeHeader back={mapHref(subject)} backLabel={t.graph.back} count={t.practice.count(items.length)} title={t.practice.title} titleEn={t.practice.titleEn} intro={t.practice.intro} />
      <div className="rise mt-10" style={{ "--d": "80ms" } as React.CSSProperties}>
        <MapExtras items={items} label={t.practice.sectionsLabel} />
      </div>
    </article>
  );
}
