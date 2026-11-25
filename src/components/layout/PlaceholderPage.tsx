import Link from "next/link";
import { t } from "@/i18n";
import { mainMapHref } from "@/map/links";

interface Props {
  title: string;
  text: string;
  note?: string;
}

/** Shared layout for pages that are planned but not built yet: a station "under construction". */
export function PlaceholderPage({ title, text, note }: Props) {
  return (
    <div className="mx-auto max-w-2xl px-4 py-14 sm:px-6 sm:py-20">
      <svg viewBox="0 0 520 90" aria-hidden="true" className="rise h-auto w-full max-w-md">
        <path d="M20 45 H300" stroke="var(--ink)" strokeWidth="10" strokeLinecap="round" />
        <rect x="16" y="27" width="8" height="36" rx="4" fill="var(--ink)" />
        {[90, 160, 230].map((x) => (
          <circle key={x} cx={x} cy="45" r="7" fill="var(--card)" stroke="var(--ink)" strokeWidth="4.5" />
        ))}
        {/* the part still being built */}
        <path d="M322 45 H460" stroke="var(--rule-2)" strokeWidth="10" strokeLinecap="round" strokeDasharray="14 12" />
        <circle cx="470" cy="45" r="16" fill="var(--warn-soft)" stroke="var(--warn-ink)" strokeWidth="4" strokeDasharray="6 5" />
      </svg>
      <span className="rise mt-8 inline-block rounded-full bg-warn-soft px-3 py-1 text-xs font-semibold text-warn-ink" style={{ "--d": "60ms" } as React.CSSProperties}>
        {t.placeholder.comingSoon}
      </span>
      <h1 className="rise mt-4 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl" style={{ "--d": "100ms" } as React.CSSProperties}>
        {title}
      </h1>
      <p className="rise mt-4 text-lg leading-relaxed text-ink-2" style={{ "--d": "140ms" } as React.CSSProperties}>
        {text}
      </p>
      {note && (
        <p className="rise mt-6 rounded-xl border border-rule bg-card p-4 text-ink-2" style={{ "--d": "180ms" } as React.CSSProperties}>
          {note}
        </p>
      )}
      <Link
        href={mainMapHref}
        className="rise mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 font-semibold text-paper transition-opacity hover:opacity-85"
        style={{ "--d": "220ms" } as React.CSSProperties}
      >
        {t.placeholder.backToMap} <span aria-hidden="true">→</span>
      </Link>
    </div>
  );
}
