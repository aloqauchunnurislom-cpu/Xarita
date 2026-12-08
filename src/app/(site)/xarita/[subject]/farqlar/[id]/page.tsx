import type { Metadata } from "next";
import Link from "next/link";
import { SpeakButton } from "@/components/ui/SpeakButton";
import { notFound } from "next/navigation";
import { DiffQuiz } from "@/components/differences/DiffQuiz";
import { Marked } from "@/components/lesson/Marked";
import { PracticeHeader } from "@/components/practice/PracticeHeader";
import { GateLink } from "@/components/user/MemberGate";
import { difference, differenceSubjects, differences, type DiffLevel } from "@/content/differences";
import { t } from "@/i18n";
import { lineColor } from "@/lib/lines";
import { differenceHref, differencesHref, mistakesHref, nodeHref } from "@/map/links";
import { getMap } from "@/map/load";
import { stationNumber } from "@/map/view";

type Params = { subject: string; id: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return differenceSubjects.flatMap((subject) => differences(subject).map((d) => ({ subject, id: d.id })));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { subject, id } = await params;
  const d = difference(subject, id);
  if (!d) return {};
  return { title: `${d.title} · ${t.practice.differences.title}`, description: d.idea };
}

const LEVEL_INDEX: Record<DiffLevel, number> = { A1: 0, A2: 1, B1: 2 };
const RULES_ID = "farq-rules";

/** Uzbek text with English words in *asterisks*: those become italic English. */
function Emph({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*[^*]+\*)/g).map((p, i) =>
        p.startsWith("*") && p.endsWith("*") && p.length > 2 ? (
          <em key={i} lang="en">
            {p.slice(1, -1)}
          </em>
        ) : (
          <span key={i}>{p}</span>
        ),
      )}
    </>
  );
}

const h2 = "text-xs font-bold uppercase tracking-[0.14em] text-ink-3";

/**
 * One difference (docs/farqlar-mezonlari.md §3): the idea, the forms, one situation in every form, examples by form,
 * how Uzbek tells them apart, typical mistakes, the stations it rests on, and the test (members only). Each form has
 * its own line colour, used for its highlights everywhere on the page.
 */
export default async function DifferencePage({ params }: { params: Promise<Params> }) {
  const { subject, id } = await params;
  const graph = getMap(subject);
  const d = difference(subject, id);
  if (!graph || !d) notFound();
  const c = t.practice.differences;
  const list = differences(subject);
  const at = list.indexOf(d);
  const prev = list[at - 1];
  const next = list[at + 1];
  const formColor = (k: number) => lineColor(k);
  const lang = graph.contentLang;

  return (
    <article className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <PracticeHeader
        back={differencesHref(subject)}
        backLabel={c.back}
        count={`${d.level} · ${c.levels[d.level]} · ${c.after(stationNumber(graph, d.after))}`}
        title={d.title}
        titleEn={d.titleEn}
        intro={d.idea}
      />

      <section id={RULES_ID} aria-labelledby="farq-forms" className="rise mt-10 scroll-mt-24" style={{ "--d": "60ms" } as React.CSSProperties}>
        <h2 id="farq-forms" className={h2}>
          {c.formsTitle}
        </h2>
        <ol className={`mt-3 grid gap-3 ${d.forms.length > 3 ? "sm:grid-cols-2" : d.forms.length === 3 ? "md:grid-cols-3" : "sm:grid-cols-2"}`}>
          {d.forms.map((f, k) => {
            const fc = formColor(k);
            return (
              <li key={f.name} className="rounded-2xl border border-rule bg-card p-4" style={{ borderTop: `6px solid ${fc.base}` }}>
                <p className="font-extrabold text-ink">{f.name}</p>
                <p lang={lang} className="mt-1 font-mono text-sm text-ink-2">
                  {f.formula}
                </p>
                <dl className="mt-3 space-y-2 text-sm">
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-ink-3">{c.formCols.when}</dt>
                    <dd className="text-ink-2">{f.use}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-ink-3">{c.formCols.signals}</dt>
                    <dd>
                      <ul className="mt-1 flex flex-wrap gap-1.5">
                        {f.signals.map((s) => (
                          <li key={s} className="rounded-full border border-rule bg-paper px-2.5 py-0.5 text-xs text-ink-2">
                            {s}
                          </li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-ink-3">{c.formCols.uz}</dt>
                    <dd className="text-ink-2">{f.uz}</dd>
                  </div>
                </dl>
              </li>
            );
          })}
        </ol>
      </section>

      <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-10 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="min-w-0">
          <section aria-labelledby="farq-scene">
            <h2 id="farq-scene" className={h2}>
              {c.sceneTitle}
            </h2>
            <p className="mt-1 text-sm text-ink-3">{c.sceneText}</p>
            <ol className="mt-3 space-y-3">
              {d.scene.map((s, k) => {
                const fc = formColor(s.form);
                return (
                  <li key={k} className="rounded-xl border border-rule bg-card py-3 pl-4 pr-4" style={{ borderLeft: `6px solid ${fc.base}` }}>
                    <p className="text-xs font-semibold text-ink-3">{d.forms[s.form].name}</p>
                    <p className="mt-1 flex items-start justify-between gap-2 text-lg font-bold text-ink">
                      <Marked text={s.en} c={fc} lang={lang} />
                      <SpeakButton text={s.en} className="-mr-2 -mt-0.5" />
                    </p>
                    <p className="mt-0.5 text-sm text-ink-2">{s.uz}</p>
                    <p className="mt-2 text-sm text-ink-2">
                      <span className="font-semibold text-ink">{c.why}:</span> {s.why}
                    </p>
                  </li>
                );
              })}
            </ol>
          </section>

          <section aria-labelledby="farq-examples" className="mt-10">
            <h2 id="farq-examples" className={h2}>
              {c.examplesTitle}
            </h2>
            <div className="mt-3 space-y-5">
              {d.forms.map((f, k) => {
                const fc = formColor(k);
                const items = d.examples.filter((e) => e.form === k);
                return (
                  <div key={f.name}>
                    <h3 className="flex items-center gap-2 text-sm font-bold text-ink">
                      <span aria-hidden="true" className="h-2.5 w-6 rounded-full" style={{ background: fc.base }} />
                      {f.name}
                    </h3>
                    <ul className="mt-2 space-y-2">
                      {items.map((e) => (
                        <li key={e.en} className="border-l-2 border-rule pl-3">
                          <p className="flex items-start justify-between gap-2 font-semibold text-ink">
                            <Marked text={e.en} c={fc} lang={lang} />
                            <SpeakButton text={e.en} className="-mt-1" />
                          </p>
                          <p className="text-sm text-ink-3">{e.uz}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </section>

          <section aria-labelledby="farq-mistakes" className="mt-10">
            <h2 id="farq-mistakes" className={h2}>
              {c.mistakesTitle}
            </h2>
            <ul className="mt-3 space-y-3">
              {d.mistakes.map((m) => (
                <li key={m.wrong} className="rounded-xl border border-rule bg-card p-4">
                  <p className="text-ink-2">
                    <span aria-hidden="true" className="mr-2 font-bold text-danger">
                      ✕
                    </span>
                    <span className="sr-only">{c.wrong}: </span>
                    <s lang={lang}>{m.wrong}</s>
                  </p>
                  <p className="mt-1 font-semibold text-ink">
                    <span aria-hidden="true" className="mr-2 font-bold text-ok">
                      ✓
                    </span>
                    <span className="sr-only">{c.right}: </span>
                    <Marked text={m.right} c={lineColor(LEVEL_INDEX[d.level])} lang={lang} />
                  </p>
                  <p className="mt-1 text-sm text-ink-3">{m.why}</p>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="space-y-6">
          <section aria-labelledby="farq-uz" className="rounded-2xl border border-rule bg-card-2 p-5">
            <h2 id="farq-uz" className={h2}>
              {c.uzTitle}
            </h2>
            <p className="mt-2 text-sm text-ink-2">
              <Emph text={d.uzNote} />
            </p>
          </section>
          <section aria-labelledby="farq-stations" className="rounded-2xl border border-rule bg-card p-5">
            <h2 id="farq-stations" className={h2}>
              {c.stationsTitle}
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              {d.stations.map((sid) => {
                const node = graph.nodes.get(sid);
                if (!node) return null;
                return (
                  <li key={sid}>
                    <GateLink href={nodeHref(subject, sid)} className="flex gap-2 text-ink hover:underline">
                      <span className="tabular shrink-0 font-semibold">{stationNumber(graph, sid)}</span>
                      <span lang={lang}>{node.title}</span>
                    </GateLink>
                  </li>
                );
              })}
            </ul>
          </section>
        </aside>
      </div>

      <section aria-labelledby="farq-quiz" className="mt-12 rounded-2xl border border-rule bg-card p-5 sm:p-7">
        <h2 id="farq-quiz" className="text-2xl font-extrabold tracking-tight text-ink">
          {c.quizTitle}
        </h2>
        <p className="mt-1 text-sm text-ink-3">{c.quizText(d.quiz.length)}</p>
        <div className="mt-5">
          <DiffQuiz quiz={d.quiz.map(({ prompt, options, answer, explain }) => ({ prompt, options, answer, explain }))} levelIndex={LEVEL_INDEX[d.level]}
            rulesId={RULES_ID}
            track={{ key: `${subject}:farq-${d.id}`, title: d.title, href: differenceHref(subject, d.id), notebook: true, notebookHref: mistakesHref(subject) }}
          />
        </div>
      </section>

      <nav aria-label={c.title} className="mt-10 flex flex-col gap-3 sm:flex-row sm:justify-between">
        {prev ? (
          <Link href={differenceHref(subject, prev.id)} className="rounded-xl border border-rule bg-card px-4 py-3 text-sm hover:border-ink">
            <span className="block text-xs text-ink-3">← {c.prev}</span>
            <span className="font-semibold text-ink">{prev.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link href={differenceHref(subject, next.id)} className="rounded-xl border border-rule bg-card px-4 py-3 text-sm hover:border-ink sm:text-right">
            <span className="block text-xs text-ink-3">{c.next} →</span>
            <span className="font-semibold text-ink">{next.title}</span>
          </Link>
        )}
      </nav>
    </article>
  );
}
