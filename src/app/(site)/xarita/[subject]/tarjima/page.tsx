import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PracticeHeader } from "@/components/practice/PracticeHeader";
import { TranslationTopics } from "@/components/practice/TranslationTopics";
import { practiceData, practiceSubjects, translationCount } from "@/content/practice";
import { t } from "@/i18n";
import { practiceHref, translationTopicHref } from "@/map/links";
import { getMap } from "@/map/load";
import { topicSign } from "@/map/translation";

type Params = { subject: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return practiceSubjects.map((subject) => ({ subject }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const graph = getMap((await params).subject);
  if (!graph) return {};
  return { title: `${t.practice.translation.title} · ${graph.subjectTitle}`, description: t.practice.translation.metaDescription };
}

/** Translation practice by topic (2026-12-10): the list is public, a topic's trainer needs a profile. */
export default async function TranslationPage({ params }: { params: Promise<Params> }) {
  const { subject } = await params;
  const graph = getMap(subject);
  const data = practiceData(subject);
  if (!graph || !data) notFound();
  const c = t.practice.translation;

  return (
    <article className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
      <PracticeHeader back={practiceHref(subject)} backLabel={t.practice.back} count={c.topicsCount(data.translation.length, translationCount(data))} title={c.title} titleEn={c.titleEn} intro={c.intro} />
      <section aria-labelledby="tr-how" className="rise mt-8 rounded-2xl border border-rule bg-card p-5 sm:p-6" style={{ "--d": "60ms" } as React.CSSProperties}>
        <h2 id="tr-how" className="text-lg font-extrabold tracking-tight text-ink">
          {c.howTitle}
        </h2>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm text-ink-2">
          {c.how.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
      </section>
      <div className="rise mt-8" style={{ "--d": "80ms" } as React.CSSProperties}>
        <TranslationTopics
          topics={data.translation.map((x) => ({
            id: x.id,
            level: x.level,
            href: translationTopicHref(subject, x.id),
            ...topicSign(graph, data.translation, x),
            meta: c.topicMeta(x.toEn.length, x.toUz.length),
          }))}
        />
      </div>
    </article>
  );
}
