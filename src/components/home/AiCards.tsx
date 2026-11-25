"use client";

import type { PromptKind } from "@/content/types";
import { t } from "@/i18n";
import { lineColor } from "@/lib/lines";
import { useInView } from "@/components/motion/hooks";

/**
 * Stop 4: the three prompt kinds as short chats. When the cards come into view the learner's
 * message (the real start of the prompt) appears, the AI "types" for a moment, then its answer
 * lines grow. Without motion: message and answer lines, no typing dots.
 */
export function AiCards({ prompts }: { prompts: { kind: PromptKind; text: string }[] }) {
  const [ref, inView] = useInView<HTMLUListElement>({ threshold: 0.3 });
  return (
    <ul ref={ref} data-inview={inView} className="ai-cards grid gap-4 md:grid-cols-3">
      {prompts.map((p, i) => {
        const kind = t.panel.promptKinds[p.kind];
        const c = lineColor(i * 2);
        const base = i * 450;
        return (
          <li key={p.kind} className="enter flex flex-col rounded-2xl border border-rule bg-card p-5" style={{ "--d": `${base}ms` } as React.CSSProperties}>
            <p className="flex items-center gap-2 font-bold text-ink">
              <span aria-hidden="true" className="h-3 w-3 rounded-full" style={{ background: c.base }} />
              {kind.label}
            </p>
            <p className="text-sm text-ink-3">{kind.hint}</p>
            {/* learner's message */}
            <p className="ai-msg mt-4 self-end rounded-2xl rounded-br-md bg-ink px-3.5 py-2.5 text-[0.8rem] leading-snug text-paper" style={{ "--d": `${base + 300}ms` } as React.CSSProperties}>
              {p.text}
            </p>
            {/* AI typing, then the answer */}
            <div className="relative mt-3 min-h-20 rounded-2xl rounded-bl-md bg-card-2 px-3.5 py-3">
              <span className="ai-typing absolute left-3.5 top-3.5 flex gap-1" style={{ "--d": `${base + 800}ms` } as React.CSSProperties}>
                <span className="sr-only">{t.home.aiTyping}</span>
                {[0, 1, 2].map((k) => (
                  <span key={k} aria-hidden="true" className="ai-dot h-1.5 w-1.5 rounded-full bg-ink-3" style={{ "--k": k } as React.CSSProperties} />
                ))}
              </span>
              <span aria-hidden="true" className="block space-y-2">
                {[92, 78, 86, 54].map((w, k) => (
                  <span
                    key={k}
                    className="ai-line block h-1.5 origin-left rounded-full bg-rule-2"
                    style={{ width: `${w}%`, "--d": `${base + 1900 + k * 160}ms` } as React.CSSProperties}
                  />
                ))}
              </span>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
