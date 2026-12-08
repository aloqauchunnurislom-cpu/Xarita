import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NumbersTrainer } from "@/components/numbers/NumbersTrainer";
import { PracticeHeader } from "@/components/practice/PracticeHeader";
import { SpeakButton } from "@/components/ui/SpeakButton";
import { MemberGate } from "@/components/user/MemberGate";
import { numbersRules } from "@/content/numbers/english";
import { t } from "@/i18n";
import { lineColor } from "@/lib/lines";
import { practiceHref } from "@/map/links";
import { getMap } from "@/map/load";
import { Marked } from "@/components/lesson/Marked";

type Params = { subject: string };

/** English only: the rules and the generators speak British English. */
const SUBJECTS = ["english"];

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return SUBJECTS.map((subject) => ({ subject }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const graph = getMap((await params).subject);
  if (!graph) return {};
  return { title: `${t.practice.numbers.title} · ${graph.subjectTitle}`, description: t.practice.numbers.metaDescription };
}

const h2 = "text-xs font-bold uppercase tracking-[0.14em] text-ink-3";

/**
 * Numbers, dates, time (2026-12-08): the map's strand S-NUM had no content. Short rules (public) and an endless
 * trainer (members only, like every practice mode); the English in both is made by src/content/numbers.
 */
export default async function NumbersPage({ params }: { params: Promise<Params> }) {
  const { subject } = await params;
  const graph = getMap(subject);
  if (!graph || !SUBJECTS.includes(subject)) notFound();
  const c = t.practice.numbers;
  const line = lineColor(0);

  return (
    <article className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <PracticeHeader back={practiceHref(subject)} backLabel={t.practice.back} count={c.count} title={c.title} titleEn={c.titleEn} intro={c.intro} />

      <section aria-labelledby="numbers-rules" className="mt-10">
        <h2 id="numbers-rules" className={h2}>
          {c.rulesTitle}
        </h2>
        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          {numbersRules.map((r) => (
            <section key={r.id} aria-labelledby={`num-${r.id}`} className="rounded-2xl border border-rule bg-card p-5">
              <h3 id={`num-${r.id}`} className="text-lg font-bold text-ink">
                {r.title}{" "}
                <span lang="en" className="text-base font-semibold italic text-ink-3">
                  {r.titleEn}
                </span>
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-2">
                <Marked text={r.text} c={line} />
              </p>
              <table className="mt-4 w-full text-left text-sm">
                <thead className="text-xs uppercase tracking-[0.1em] text-ink-3">
                  <tr>
                    <th scope="col" className="py-1.5 pr-3 font-semibold">
                      {c.written}
                    </th>
                    <th scope="col" className="py-1.5 font-semibold">
                      {c.said}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-rule">
                  {r.rows.map((row) => (
                    <tr key={row.written}>
                      <td className="tabular whitespace-nowrap py-1.5 pr-3 align-top font-bold text-ink">{row.written}</td>
                      <td className="py-1.5">
                        <span className="flex items-start justify-between gap-2">
                          <span className="min-w-0">
                            <span lang="en" className="block text-ink">
                              {row.said}
                            </span>
                            {row.note && <span className="block text-xs text-ink-3">{row.note}</span>}
                          </span>
                          <SpeakButton text={row.said} className="-my-1" />
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {r.warn && <p className="mt-3 rounded-xl bg-card-2 px-3 py-2 text-sm text-ink-2">{r.warn}</p>}
            </section>
          ))}
        </div>
      </section>

      <section aria-labelledby="numbers-practice" className="mt-12">
        <h2 id="numbers-practice" className="text-xl font-extrabold tracking-tight text-ink">
          {c.practiceTitle}
        </h2>
        <div className="mt-4">
          <MemberGate>
            <NumbersTrainer lang={graph.contentLang} />
          </MemberGate>
        </div>
      </section>
    </article>
  );
}
