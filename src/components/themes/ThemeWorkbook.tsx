import type { ThemeWork } from "@/content/themes";
import { t } from "@/i18n";
import type { LineColor } from "@/lib/lines";

const summary =
  "flex cursor-pointer select-none items-center justify-between gap-3 rounded-xl px-4 py-3 font-bold text-ink hover:bg-card-2 [&::-webkit-details-marker]:hidden";
const sub = "text-xs font-bold uppercase tracking-[0.14em] text-ink-3";

/** A folding part of the workbook: works without JavaScript (details / summary). */
function Part({ title, hint, open, children }: { title: string; hint?: string; open?: boolean; children: React.ReactNode }) {
  return (
    <details open={open} className="group rounded-xl border border-rule bg-paper">
      <summary className={summary}>
        <span className="min-w-0">
          <span className="block">{title}</span>
          {hint && <span className="block text-xs font-normal text-ink-3">{hint}</span>}
        </span>
        <span aria-hidden="true" className="text-ink-3 transition-transform group-open:rotate-90">
          ›
        </span>
      </summary>
      <div className="border-t border-rule px-4 pb-4 pt-3">{children}</div>
    </details>
  );
}

function Translation({ text }: { text: string }) {
  return (
    <details className="mt-1.5">
      <summary className="inline-flex cursor-pointer select-none rounded-full border border-rule-2 px-2.5 py-0.5 text-xs font-semibold text-ink-2 hover:border-ink">
        {t.themes.work.translation}
      </summary>
      <p className="mt-1.5 whitespace-pre-line rounded-lg bg-card-2 px-3 py-2 text-sm text-ink-2">{text}</p>
    </details>
  );
}

/**
 * The workbook of one theme (plan docs/reja.md §4 W): words, a reading text, a dialogue, sentences to learn by heart and a
 * model piece of writing — five folding parts under the theme's card. Nothing for a theme without a workbook yet.
 */
export function ThemeWorkbook({ work, lang, line }: { work: ThemeWork | undefined; lang: string; line: LineColor }) {
  if (!work) return null;
  return (
    <section aria-label={t.themes.work.label} className="mt-6 space-y-2">
      <h3 className={sub}>{t.themes.work.label}</h3>

      <Part title={t.themes.work.words} hint={t.themes.work.wordsHint(work.words.length)} open>
        <dl className="grid gap-x-6 sm:grid-cols-2">
          {work.words.map((x) => (
            <div key={x.en} className="border-b border-rule py-2">
              <dt className="flex flex-wrap items-baseline justify-between gap-x-3">
                <span lang={lang} className="font-bold text-ink">
                  {x.en}
                </span>
                <span className="text-sm text-ink-2">{x.uz}</span>
              </dt>
              <dd lang={lang} className="mt-0.5 text-sm italic text-ink-2">
                {x.example}
              </dd>
            </div>
          ))}
        </dl>
      </Part>

      <Part title={`${t.themes.work.reading}: ${work.reading.titleEn}`} hint={work.reading.title}>
        <div className="space-y-4">
          {work.reading.paragraphs.map((para, i) => (
            <div key={i}>
              <p lang={lang} className="leading-relaxed text-ink">
                {para.en}
              </p>
              <Translation text={para.uz} />
            </div>
          ))}
        </div>
        <h4 className={`${sub} mt-5`}>{t.themes.work.glossary}</h4>
        <ul className="mt-2 flex flex-wrap gap-1.5 text-sm">
          {work.reading.glossary.map((g) => (
            <li key={g.en} className="rounded-full border border-rule-2 px-2.5 py-1">
              <span lang={lang} className="font-semibold text-ink">
                {g.en}
              </span>{" "}
              <span className="text-ink-2">— {g.uz}</span>
            </li>
          ))}
        </ul>
        <h4 className={`${sub} mt-5`}>{t.themes.work.questions}</h4>
        <ol className="mt-2 space-y-2 text-sm">
          {work.reading.questions.map((q, i) => (
            <li key={q.q}>
              <span lang={lang} className="font-semibold text-ink">
                {i + 1}. {q.q}
              </span>
              <details className="mt-1">
                <summary className="inline-flex cursor-pointer select-none rounded-full border border-rule-2 px-2.5 py-0.5 text-xs font-semibold text-ink-2 hover:border-ink">
                  {t.themes.work.answer}
                </summary>
                <p lang={lang} className="mt-1 text-ink-2">
                  {q.a}
                </p>
              </details>
            </li>
          ))}
        </ol>
      </Part>

      <Part title={`${t.themes.work.dialogue}: ${work.dialogue.titleEn}`} hint={work.dialogue.title}>
        <ol className="space-y-3">
          {work.dialogue.lines.map((l, i) => {
            const first = l.who === work.dialogue.lines[0].who;
            return (
              <li key={i} className={`flex ${first ? "" : "justify-end"}`}>
                <div className={`max-w-[85%] rounded-2xl px-4 py-2.5 ${first ? "rounded-tl-sm bg-card-2" : "rounded-tr-sm border border-rule-2 bg-card"}`}>
                  <p className="text-xs font-bold text-ink-3">{l.who}</p>
                  <p lang={lang} className="text-ink">
                    {l.en}
                  </p>
                  <p className="mt-0.5 text-sm text-ink-3">{l.uz}</p>
                </div>
              </li>
            );
          })}
        </ol>
        <h4 className={`${sub} mt-5`}>{t.themes.work.phrases}</h4>
        <ul className="mt-2 space-y-1 text-sm">
          {work.dialogue.phrases.map((ph) => (
            <li key={ph.en} className="flex flex-wrap gap-x-2">
              <span lang={lang} className="font-semibold text-ink">
                {ph.en}
              </span>
              <span className="text-ink-2">— {ph.uz}</span>
            </li>
          ))}
        </ul>
      </Part>

      <Part title={t.themes.work.memorize} hint={t.themes.work.memorizeHint}>
        <ol className="space-y-2.5">
          {work.memorize.map((m, i) => (
            <li key={m.en} className="flex gap-3">
              <span
                aria-hidden="true"
                className="tabular mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-[3px] bg-card text-xs font-extrabold text-ink"
                style={{ borderColor: line.base }}
              >
                {i + 1}
              </span>
              <span className="min-w-0">
                <span lang={lang} className="block font-semibold text-ink">
                  {m.en}
                </span>
                <span className="block text-sm text-ink-2">{m.uz}</span>
              </span>
            </li>
          ))}
        </ol>
      </Part>

      <Part title={t.themes.work.writing} hint={work.writing.task}>
        <h4 className={sub}>{t.themes.work.task}</h4>
        <p className="mt-1 text-ink-2">{work.writing.task}</p>
        <h4 className={`${sub} mt-5`}>{t.themes.work.sample}</h4>
        <div lang={lang} className="mt-2 whitespace-pre-line rounded-xl border border-rule bg-card px-4 py-3 leading-relaxed text-ink">
          {work.writing.sample.en}
        </div>
        <details className="mt-2">
          <summary className="inline-flex cursor-pointer select-none rounded-full border border-rule-2 px-2.5 py-0.5 text-xs font-semibold text-ink-2 hover:border-ink">
            {t.themes.work.sampleUz}
          </summary>
          <p className="mt-1.5 whitespace-pre-line rounded-lg bg-card-2 px-3 py-2 text-sm text-ink-2">{work.writing.sample.uz}</p>
        </details>
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <div>
            <h4 className={sub}>{t.themes.work.usefulPhrases}</h4>
            <ul lang={lang} className="mt-2 space-y-1 text-sm text-ink">
              {work.writing.phrases.map((ph) => (
                <li key={ph}>{ph}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className={sub}>{t.themes.work.checklist}</h4>
            <ul className="mt-2 space-y-1.5 text-sm text-ink-2">
              {work.writing.checklist.map((c) => (
                <li key={c} className="flex gap-2">
                  <span aria-hidden="true">☐</span>
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Part>
    </section>
  );
}
