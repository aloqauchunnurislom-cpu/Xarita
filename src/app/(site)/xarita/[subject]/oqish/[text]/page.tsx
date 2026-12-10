import type { Metadata } from "next";
import Link from "next/link";
import { Marked } from "@/components/lesson/Marked";
import { SpeakButton } from "@/components/ui/SpeakButton";
import { UzGroup, UzItem } from "@/components/ui/Uz";
import { notFound } from "next/navigation";
import { ReadingQuiz } from "@/components/reading/ReadingQuiz";
import { MemberGate } from "@/components/user/MemberGate";
import { plainText, readingSubjects, readingText, readingTexts, sentenceCount, wordCount } from "@/content/reading";
import { t } from "@/i18n";
import { lineColor } from "@/lib/lines";
import { nodeHref, readingHref } from "@/map/links";
import { getMap } from "@/map/load";
import { stationNumber } from "@/map/view";

type Params = { subject: string; text: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return readingSubjects.flatMap((subject) => readingTexts(subject).map((r) => ({ subject, text: r.id })));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { subject, text } = await params;
  const r = readingText(subject, text);
  if (!r) return {};
  return { title: `${r.titleEn} · ${t.reading.title}`, description: `${r.title}. ${t.reading.metaDescription}` };
}

const h2 = "text-xs font-bold uppercase tracking-[0.14em] text-ink-3";

/** One reading text: the text with a translation under each paragraph, its words, then the questions. Members only. */
export default async function ReadingTextPage({ params }: { params: Promise<Params> }) {
  const { subject, text } = await params;
  const graph = getMap(subject);
  const r = readingText(subject, text);
  const station = r && graph?.nodes.get(r.after);
  if (!graph || !r || !station) notFound();
  const c = lineColor(station.levelIndex);
  const lang = graph.contentLang;
  const textId = "reading-text";

  return (
    <MemberGate>
      <article className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        <nav aria-label={t.graph.breadcrumb} className="rise flex flex-wrap items-center gap-2 text-sm">
          <Link href={readingHref(subject)} className="inline-flex items-center gap-1.5 font-semibold text-ink hover:underline">
            <span aria-hidden="true">←</span> {t.reading.backToList}
          </Link>
          <span aria-hidden="true" className="text-ink-3">/</span>
          <span className="text-ink-2">{graph.levels[station.levelIndex].title}</span>
        </nav>

        <header className="rise mt-6 rounded-2xl border border-rule bg-card px-5 py-6 sm:px-8" style={{ "--d": "40ms", borderLeft: `8px solid ${c.base}` } as React.CSSProperties}>
          <p className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-ink-3">
            <span className="rounded-full px-2.5 py-0.5 normal-case tracking-normal" style={{ background: c.base, color: c.fg }}>
              {r.kind === "story" ? t.reading.stories : t.reading.title}
            </span>
            <span>{r.topic}</span>
            <span className="tabular">
              · {r.kind === "story" && `${t.reading.sentences(sentenceCount(r))} · `}
              {t.reading.words(wordCount(r))}
            </span>
          </p>
          <h1 lang={lang} className="mt-3 text-balance text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            {r.titleEn}
          </h1>
          <p className="mt-1 text-ink-2">{r.title}</p>
          <p className="mt-4 text-sm text-ink-2">
            <Link href={nodeHref(subject, station.id)} className="font-semibold text-ink underline-offset-2 hover:underline">
              {t.reading.after(stationNumber(graph, station.id))}: <span lang={lang}>{station.title}</span>
            </Link>
            <span className="text-ink-3"> — {t.reading.readAfterHint}</span>
          </p>
        </header>

        <div className="rise mt-8 grid grid-cols-1 items-start gap-x-10 gap-y-8 lg:grid-cols-[minmax(0,1fr)_20rem]" style={{ "--d": "80ms" } as React.CSSProperties}>
          <section id={textId} aria-labelledby="reading-text-title" className="scroll-mt-24">
            <h2 id="reading-text-title" className={h2}>
              {t.reading.text}
            </h2>
            <div className="mt-4 space-y-5">
              {r.paragraphs.map((para, i) => (
                <div key={i}>
                  <div className="flex items-start gap-2">
                    <p lang={lang} className="min-w-0 flex-1 whitespace-pre-line text-lg leading-relaxed text-ink">
                      {r.kind === "story" ? <Marked text={para.en} c={c} /> : para.en}
                    </p>
                    <SpeakButton text={plainText(para.en)} />
                  </div>
                  <details className="group mt-2">
                    <summary className="inline-flex cursor-pointer select-none items-center gap-1.5 rounded-full border border-rule-2 px-3 py-1 text-xs font-semibold text-ink-2 hover:border-ink">
                      <span aria-hidden="true" className="transition-transform group-open:rotate-90">›</span> {t.reading.translation}
                    </summary>
                    <p className="mt-2 whitespace-pre-line rounded-xl bg-card-2 px-4 py-3 text-ink-2">{para.uz}</p>
                  </details>
                </div>
              ))}
            </div>
          </section>

          {/* a story's phrases + words are taller than the screen: the column scrolls by itself beside the text */}
          <div className="space-y-4 lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto">
          {r.idioms && (
            <section aria-labelledby="reading-idioms" className="rounded-2xl border border-rule bg-card p-5" style={{ borderTop: `6px solid ${c.base}` }}>
              <h2 id="reading-idioms" className={h2}>
                {t.reading.idioms} · <span lang="en">{t.reading.idiomsEn}</span>
              </h2>
              <p className="mt-1 text-sm text-ink-3">{t.reading.idiomsHint}</p>
              <UzGroup className="mt-3">
                <dl className="mt-2 divide-y divide-rule text-sm">
                  {r.idioms.map((x) => (
                    <div key={x.en} className="py-2">
                      <dt lang={lang} className="font-semibold text-ink">
                        {x.en}
                      </dt>
                      <UzItem>
                        <dd className="mt-0.5 text-ink-2">{x.uz}</dd>
                      </UzItem>
                    </div>
                  ))}
                </dl>
              </UzGroup>
            </section>
          )}
          <section aria-labelledby="reading-glossary" className="rounded-2xl border border-rule bg-card p-5">
            <h2 id="reading-glossary" className={h2}>
              {t.reading.glossary} · <span lang="en">{t.reading.glossaryEn}</span>
            </h2>
            <UzGroup className="mt-3">
            <dl className="mt-2 divide-y divide-rule text-sm">
              {r.glossary.map((g) => (
                <div key={g.en} className="flex flex-wrap justify-between gap-x-3 py-2">
                  <dt lang={lang} className="font-semibold text-ink">
                    {g.en}
                  </dt>
                  <UzItem>
                    <dd className="text-ink-2">{g.uz}</dd>
                  </UzItem>
                </div>
              ))}
            </dl>
            </UzGroup>
          </section>
          </div>

          <section aria-labelledby="reading-questions" className="lg:col-span-1">
            <h2 id="reading-questions" className={h2}>
              {t.reading.questions}
            </h2>
            <p className="mb-4 mt-2 text-sm text-ink-2">{t.reading.questionsHint}</p>
            <ReadingQuiz questions={r.questions} c={c} textId={textId} />
          </section>
        </div>
      </article>
    </MemberGate>
  );
}
