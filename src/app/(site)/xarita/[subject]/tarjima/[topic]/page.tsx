import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PracticeHeader } from "@/components/practice/PracticeHeader";
import { TranslationTrainer } from "@/components/practice/TranslationTrainer";
import { MemberGate } from "@/components/user/MemberGate";
import { practiceData, practiceSubjects, translationTopic } from "@/content/practice";
import { t } from "@/i18n";
import { nodeHref, translationHref, translationTopicHref } from "@/map/links";
import { getMap } from "@/map/load";
import { topicSign } from "@/map/translation";

type Params = { subject: string; topic: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return practiceSubjects.flatMap((subject) => practiceData(subject)!.translation.map((x) => ({ subject, topic: x.id })));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { subject, topic } = await params;
  const graph = getMap(subject);
  const data = practiceData(subject);
  const found = translationTopic(subject, topic);
  if (!graph || !data || !found) return {};
  return { title: `${t.practice.translation.title}: ${topicSign(graph, data.translation, found).title}`, robots: { index: false } };
}

/** The translation sentences of one topic (2026-12-10). */
export default async function TranslationTopicPage({ params }: { params: Promise<Params> }) {
  const { subject, topic } = await params;
  const graph = getMap(subject);
  const data = practiceData(subject);
  const found = translationTopic(subject, topic);
  if (!graph || !data || !found) notFound();
  const c = t.practice.translation;
  const sign = topicSign(graph, data.translation, found);
  const k = data.translation.indexOf(found);
  const around = [data.translation[k - 1], data.translation[k + 1]] as const;
  const link = (x: (typeof around)[number], label: string, dir: "prev" | "next") =>
    x && (
      <Link href={translationTopicHref(subject, x.id)} className={`group min-w-0 rounded-xl border border-rule bg-card px-4 py-3 hover:border-ink ${dir === "next" ? "text-right sm:col-start-2" : ""}`}>
        <span className="block text-xs font-semibold text-ink-3">{label}</span>
        <span lang={graph.contentLang} className="block font-semibold text-ink group-hover:underline">
          {topicSign(graph, data.translation, x).title}
        </span>
      </Link>
    );

  return (
    <article className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
      <PracticeHeader
        back={`${translationHref(subject)}?daraja=${found.level}`}
        backLabel={c.backToTopics}
        count={`${found.level} · ${sign.number} · ${c.topicMeta(found.toEn.length, found.toUz.length)}`}
        title={c.title}
        titleEn={sign.title}
        intro={sign.subtitle ? `${sign.subtitle}. ${c.topicIntro}` : c.topicIntro}
      />
      {found.station && (
        <p className="rise mt-3 text-sm">
          <Link href={nodeHref(subject, found.station)} className="font-semibold text-ink underline decoration-rule-2 underline-offset-2 hover:decoration-ink">
            {c.toStation} <span aria-hidden="true">→</span>
          </Link>
        </p>
      )}
      <div className="rise mt-8" style={{ "--d": "80ms" } as React.CSSProperties}>
        <MemberGate>
          <TranslationTrainer level={found.level} toEn={found.toEn} toUz={found.toUz} lang={graph.contentLang} />
          <nav aria-label={c.backToTopics} className="mt-8 grid gap-3 sm:grid-cols-2">
            {link(around[0], c.prevTopic, "prev")}
            {link(around[1], c.nextTopic, "next")}
          </nav>
        </MemberGate>
      </div>
    </article>
  );
}
