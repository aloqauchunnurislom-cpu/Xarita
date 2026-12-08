import { CopyButton } from "@/components/map/CopyButton";
import { t } from "@/i18n";
import { aiAssistants } from "@/lib/ai-links";
import type { LineColor } from "@/lib/lines";
import type { StationPrompt, StationPromptKind } from "@/map/prompts";

const ICONS: Record<StationPromptKind, React.ReactNode> = {
  explain: <path d="M7.5 14.5h5M8.5 17h3M10 3a5 5 0 0 0-3 9c.6.5 1 1.2 1 2.5h4c0-1.3.4-2 1-2.5a5 5 0 0 0-3-9z" />,
  practice: <path d="M4 16l.8-3.6 8.7-8.7a1.7 1.7 0 0 1 2.4 0l.4.4a1.7 1.7 0 0 1 0 2.4l-8.7 8.7L4 16zM12 5.2l2.8 2.8" />,
  talk: <path d="M3.5 5.5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H9l-3.5 3v-3h0a2 2 0 0 1-2-2v-6zM7 8.5h6M7 11h4" />,
  check: <path d="M10 17.5a7.5 7.5 0 1 0 0-15 7.5 7.5 0 0 0 0 15zM6.8 10.3l2.2 2.2 4.2-4.7" />,
};

/**
 * "Continue with AI" on a station page (2026-12-08): four prompts built from the station's lesson (src/map/prompts.ts),
 * each copied with one button or opened, already typed in, in an assistant. Nothing is sent from the site.
 */
export function StationPrompts({ prompts, c }: { prompts: StationPrompt[]; c: LineColor }) {
  if (prompts.length === 0) return null;
  const T = t.stationAi;
  return (
    <section aria-labelledby="station-ai" className="mb-10">
      <h2 id="station-ai" className="text-xl font-extrabold tracking-tight text-ink">
        {T.title}
      </h2>
      <p className="mt-1 text-sm text-ink-2">{T.hint}</p>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {prompts.map((p) => {
          const kind = T.kinds[p.kind];
          return (
            <li key={p.kind} className="flex flex-col rounded-2xl border border-rule bg-card p-4">
              <div className="flex items-start gap-3">
                <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full" style={{ background: c.base, color: c.fg }}>
                  <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    {ICONS[p.kind]}
                  </svg>
                </span>
                <div className="min-w-0">
                  <h3 className="font-bold text-ink">{kind.label}</h3>
                  <p className="text-sm text-ink-3">{kind.hint}</p>
                </div>
              </div>
              <details className="mt-3">
                <summary className="cursor-pointer text-sm font-semibold text-ink-2 hover:text-ink">{t.topic.showPrompt}</summary>
                <p className="mt-2 whitespace-pre-wrap rounded-lg bg-card-2 p-3 font-mono text-[0.78rem] leading-relaxed text-ink-2">{p.text}</p>
              </details>
              <div className="mt-auto flex flex-wrap items-center gap-2 pt-3">
                <CopyButton text={p.text} label={kind.label} />
                {aiAssistants.map((ai) => (
                  <a
                    key={ai.id}
                    href={ai.url(p.text)}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={t.panel.openInHint}
                    className="inline-flex items-center gap-1.5 rounded-full border border-rule-2 px-3 py-1.5 text-sm font-medium text-ink transition-colors hover:border-ink"
                  >
                    {t.panel.openIn(ai.name)}
                    <span className="sr-only">
                      {" "}
                      {kind.label}, {t.panel.opensNewTab}
                    </span>
                    <span aria-hidden="true" className="text-ink-3">
                      ↗
                    </span>
                  </a>
                ))}
              </div>
            </li>
          );
        })}
      </ul>
      <p className="mt-3 text-xs text-ink-3">{T.note}</p>
    </section>
  );
}
