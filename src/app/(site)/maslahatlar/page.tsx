import type { Metadata } from "next";
import { TipCard } from "@/components/tips/TipCard";
import { tips } from "@/content/tips";
import { t } from "@/i18n";

export const metadata: Metadata = { title: t.tips.title, description: t.tips.text };

/** Maslahatlar (user request 2026-11-29): quotes and advice for learners, newest first (data/maslahatlar.json). */
export default function TipsPage() {
  const [first, ...rest] = tips;
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
      <header className="rise">
        <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">{t.tips.title}</h1>
        <p lang="en" className="mt-1 text-lg italic text-ink-3">
          {t.tips.titleEn}
        </p>
        <p className="mt-4 max-w-2xl text-ink-2">{t.tips.text}</p>
      </header>

      {first ? (
        <div className="rise mt-10" style={{ "--d": "60ms" } as React.CSSProperties}>
          <TipCard tip={first} index={0} featured />
        </div>
      ) : (
        <p className="mt-10 text-ink-3">{t.tips.empty}</p>
      )}

      {rest.length > 0 && (
        <section aria-labelledby="more-tips" className="mt-14">
          <h2 id="more-tips" className="text-xs font-bold uppercase tracking-[0.14em] text-ink-3">
            {t.tips.more}
          </h2>
          <div className="mt-5 grid gap-6 md:grid-cols-2">
            {rest.map((tip, i) => (
              <TipCard key={tip.id} tip={tip} index={i + 1} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
