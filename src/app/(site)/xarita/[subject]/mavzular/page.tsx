import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { t } from "@/i18n";
import { lineColor, softLine } from "@/lib/lines";
import { mapHref } from "@/map/links";
import { getMap } from "@/map/load";
import { getThemes, themeSubjects } from "@/map/themes";

type Params = { subject: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return themeSubjects.map((subject) => ({ subject }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const graph = getMap((await params).subject);
  if (!graph) return {};
  return { title: `${t.themes.title} · ${graph.subjectTitle}`, description: t.themes.metaDescription };
}

/** Thematic topics live on their own line (teal), apart from the level lines of the grammar map. */
const LINE = lineColor(5);
const h3 = "text-xs font-bold uppercase tracking-[0.14em] text-ink-3";

export default async function ThemesPage({ params }: { params: Promise<Params> }) {
  const { subject } = await params;
  const graph = getMap(subject);
  const plan = getThemes(subject);
  if (!graph || !plan) notFound();
  const lang = graph.contentLang;
  const draft = plan.status === "draft";

  return (
    <article className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
      <nav aria-label={t.graph.breadcrumb} className="rise text-sm">
        <Link href={mapHref(subject)} className="inline-flex items-center gap-1.5 font-semibold text-ink hover:underline">
          <span aria-hidden="true">←</span> {t.graph.back}
        </Link>
      </nav>

      <header className="rise mt-6" style={{ "--d": "40ms" } as React.CSSProperties}>
        <p className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-ink-3">
          <span className="rounded-full px-2.5 py-1 normal-case tracking-normal" style={{ background: LINE.base, color: LINE.fg }}>
            {plan.period}
          </span>
          <span className="tabular">{t.themes.count(plan.themes.length)}</span>
          {draft && <span className="rounded-full bg-warn-soft px-2.5 py-1 font-medium normal-case tracking-normal text-warn-ink">{t.themes.draftBadge}</span>}
        </p>
        <h1 className="mt-3 text-balance text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">{t.themes.title}</h1>
        <p lang="en" className="mt-1 text-lg italic text-ink-3">
          {t.themes.titleEn}
        </p>
        {plan.companion && (
          <p className="mt-4 inline-flex items-center gap-2.5 rounded-full border border-rule-2 bg-card py-1.5 pl-1.5 pr-4 text-sm font-semibold text-ink">
            <span aria-hidden="true" className="inline-flex h-7 w-7 items-center justify-center rounded-full text-xs font-extrabold" style={{ background: LINE.base, color: LINE.fg }}>
              {plan.companion.charAt(0)}
            </span>
            {t.themes.companion(plan.companion)}
          </p>
        )}
        <p className="mt-5 max-w-2xl text-ink-2">{t.themes.intro}</p>
        {draft && <p className="mt-4 max-w-2xl rounded-xl bg-warn-soft px-4 py-3 text-sm text-warn-ink">{t.themes.draftNotice}</p>}
      </header>

      {/* the method: three stops every theme goes through */}
      <section aria-label={t.themes.stepsLabel} className="rise mt-8" style={{ "--d": "80ms" } as React.CSSProperties}>
        <ol className="grid gap-3 sm:grid-cols-3">
          {t.themes.steps.map((step, i) => (
            <li key={step.title} className="relative flex items-center gap-3 rounded-2xl border border-rule bg-card px-4 py-3">
              <span
                aria-hidden="true"
                className="tabular inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-[3px] bg-card text-sm font-extrabold text-ink"
                style={{ borderColor: LINE.base }}
              >
                {i + 1}
              </span>
              <span className="min-w-0">
                <span lang={"en" in step ? "en" : undefined} className="block font-bold text-ink">
                  {step.title}
                </span>
                <span className="block text-sm text-ink-2">{step.text}</span>
              </span>
            </li>
          ))}
        </ol>
      </section>

      {/* the themes: stations on one line, a week each */}
      <section aria-label={t.themes.list} className="rise relative mt-10" style={{ "--d": "120ms" } as React.CSSProperties}>
        <span aria-hidden="true" className="absolute bottom-6 left-[1.05rem] top-6 w-1.5 rounded-full sm:left-[1.3rem]" style={{ background: softLine(LINE) }} />
        <ol className="relative space-y-6">
          {plan.themes.map((theme) => (
            <li key={theme.id} id={theme.id} className="flex scroll-mt-24 gap-4 sm:gap-5">
              <span
                aria-hidden="true"
                className="mt-4 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-4 bg-card text-sm font-extrabold text-ink ring-4 ring-paper sm:h-12 sm:w-12"
                style={{ borderColor: LINE.base }}
              >
                {theme.week}
              </span>
              <div className="min-w-0 flex-1 rounded-2xl border border-rule bg-card p-5 sm:p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-3">{t.themes.week(theme.week)}</p>
                <h2 lang={lang} className="mt-1 text-balance text-xl font-extrabold tracking-tight text-ink sm:text-2xl">
                  {theme.title}
                </h2>
                <p className="mt-1 text-ink-2">{theme.uz}</p>

                <div className="mt-5 grid gap-6 md:grid-cols-3">
                  <section aria-label={t.themes.vocabulary}>
                    <h3 className={h3}>{t.themes.vocabulary}</h3>
                    <ul lang={lang} className="mt-2.5 flex flex-wrap gap-1.5">
                      {theme.vocabulary.map((w) => (
                        <li key={w} className="rounded-full border border-rule-2 px-2.5 py-1 text-sm text-ink">
                          {w}
                        </li>
                      ))}
                    </ul>
                  </section>
                  <section aria-label={t.themes.speaking}>
                    <h3 className={h3}>{t.themes.speaking}</h3>
                    <ul className="mt-2.5 space-y-2 text-sm text-ink-2">
                      {theme.speaking.map((s) => (
                        <li key={s} className="flex gap-2">
                          <span aria-hidden="true" className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: LINE.base }} />
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                  <section aria-label={t.themes.questions}>
                    <h3 className={h3}>{t.themes.questions}</h3>
                    <ol lang={lang} className="mt-2.5 space-y-2 text-sm text-ink">
                      {theme.questions.map((q, i) => (
                        <li key={q} className="flex gap-2">
                          <span aria-hidden="true" className="tabular w-4 shrink-0 font-semibold text-ink-3">
                            {i + 1}.
                          </span>
                          <span>{q}</span>
                        </li>
                      ))}
                    </ol>
                  </section>
                </div>

                <div className="mt-6 rounded-xl border border-dashed border-rule-2 px-4 py-3 text-sm">
                  <h3 className={h3}>{t.themes.resources}</h3>
                  {theme.resources.length > 0 ? (
                    <ul className="mt-2 space-y-1">
                      {theme.resources.map((r) => (
                        <li key={r.url}>
                          <a href={r.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-ink underline underline-offset-2">
                            {r.title}
                          </a>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-1 text-ink-3">{t.themes.resourcesSoon}</p>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </article>
  );
}
