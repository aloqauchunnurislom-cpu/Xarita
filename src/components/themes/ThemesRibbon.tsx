import Link from "next/link";
import { t } from "@/i18n";
import { lineColor } from "@/lib/lines";
import { themesHref } from "@/map/links";
import type { ThemePlan } from "@/map/themes";

/** The thematic topics as a ribbon on the map page: one card per week, each opens its theme. */
export function ThemesRibbon({ subjectId, plan, lang }: { subjectId: string; plan: ThemePlan; lang: string }) {
  const c = lineColor(5);
  const href = themesHref(subjectId);
  return (
    <section aria-labelledby="themes-ribbon" className="rounded-2xl border border-rule bg-card p-5 sm:p-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-ink-3">
            <span className="rounded-full px-2.5 py-0.5 normal-case tracking-normal" style={{ background: c.base, color: c.fg }}>
              {plan.period}
            </span>
            {plan.companion && <span className="normal-case tracking-normal">{t.themes.companion(plan.companion)}</span>}
          </p>
          <h2 id="themes-ribbon" className="mt-2 text-xl font-extrabold tracking-tight text-ink sm:text-2xl">
            {t.themes.title}
          </h2>
          <p className="mt-1 text-sm text-ink-2">{t.graph.themesLinkHint}</p>
        </div>
        <Link href={href} className="inline-flex items-center gap-1.5 rounded-full border border-rule-2 px-4 py-2 text-sm font-semibold text-ink hover:border-ink">
          {t.graph.themesAll} <span aria-hidden="true">→</span>
        </Link>
      </div>
      {/* the weeks as stops on one line */}
      <ol className="relative mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {plan.themes.map((theme) => (
          <li key={theme.id}>
            <Link
              href={`${href}#${theme.id}`}
              className="group flex h-full flex-col rounded-xl border border-rule bg-paper p-4 transition-colors hover:border-ink"
            >
              <span className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="tabular flex h-8 w-8 items-center justify-center rounded-full border-4 bg-card text-sm font-extrabold text-ink"
                  style={{ borderColor: c.base }}
                >
                  {theme.week}
                </span>
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-3">{t.themes.week(theme.week)}</span>
              </span>
              <span lang={lang} className="mt-3 block font-bold leading-snug text-ink group-hover:underline">
                {theme.title}
              </span>
              <span className="mt-1 block text-sm text-ink-2">{theme.uz}</span>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
