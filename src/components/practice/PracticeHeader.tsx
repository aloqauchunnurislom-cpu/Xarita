import Link from "next/link";
import { t } from "@/i18n";

/** The head of a practice page: back link, count, Uzbek title with its English sign, intro (like the reading page). */
export function PracticeHeader({ back, backLabel, count, title, titleEn, intro }: { back: string; backLabel: string; count: string; title: string; titleEn: string; intro: string }) {
  return (
    <>
      <nav aria-label={t.graph.breadcrumb} className="rise text-sm">
        <Link href={back} className="inline-flex items-center gap-1.5 font-semibold text-ink hover:underline">
          <span aria-hidden="true">←</span> {backLabel}
        </Link>
      </nav>
      <header className="rise mt-6" style={{ "--d": "40ms" } as React.CSSProperties}>
        <p className="tabular text-xs font-semibold uppercase tracking-[0.14em] text-ink-3">{count}</p>
        <h1 className="mt-2 text-balance text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">{title}</h1>
        <p lang="en" className="mt-1 text-lg italic text-ink-3">
          {titleEn}
        </p>
        <p className="mt-5 max-w-2xl text-ink-2">{intro}</p>
      </header>
    </>
  );
}
