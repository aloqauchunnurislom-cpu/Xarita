import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PracticeHeader } from "@/components/practice/PracticeHeader";
import { TranslationTrainer } from "@/components/practice/TranslationTrainer";
import { LevelSign } from "@/components/practice/ui";
import { MemberGate } from "@/components/user/MemberGate";
import { practiceData, practiceSubjects, translationCount } from "@/content/practice";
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
  return { title: `${t.practice.translation.title} · ${graph.subjectTitle}`, description: t.practice.translation.metaDescription };
}

/** Translation practice (A1–B2, 200 sentences each): what is here is public, the trainer needs a profile. */
export default async function TranslationPage({ params }: { params: Promise<Params> }) {
  const { subject } = await params;
  const graph = getMap(subject);
  const data = practiceData(subject);
  if (!graph || !data) notFound();
  const c = t.practice.translation;

  return (
    <article className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
      <PracticeHeader back={practiceHref(subject)} backLabel={t.practice.back} count={c.count(translationCount(data))} title={c.title} titleEn={c.titleEn} intro={c.intro} />
      <section aria-labelledby="tr-how" className="rise mt-8 grid gap-6 rounded-2xl border border-rule bg-card p-5 sm:grid-cols-2 sm:p-6" style={{ "--d": "60ms" } as React.CSSProperties}>
        <div>
          <h2 id="tr-how" className="text-lg font-extrabold tracking-tight text-ink">
            {c.howTitle}
          </h2>
          <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm text-ink-2">
            {c.how.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        </div>
        <ul className="space-y-2.5">
          {data.translation.map((s) => (
            <li key={s.level} className="flex items-center gap-3 text-sm text-ink-2">
              <LevelSign level={s.level} />
              <span className="tabular">{c.perLevel(s.toEn.length, s.toUz.length)}</span>
            </li>
          ))}
        </ul>
      </section>
      <div className="rise mt-8" style={{ "--d": "80ms" } as React.CSSProperties}>
        <MemberGate>
          <TranslationTrainer sets={data.translation} lang={graph.contentLang} />
        </MemberGate>
      </div>
    </article>
  );
}
