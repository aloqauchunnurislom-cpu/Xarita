import type { Metadata } from "next";
import Link from "next/link";
import { t } from "@/i18n";
import { LogoMark } from "@/components/layout/Logo";

export const metadata: Metadata = { title: t.notFound.title };

/** "No such station": the line breaks off where the page should be. */
export default function NotFound() {
  return (
    <main id="main" className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center px-4 py-16 text-center sm:px-6">
      <Link href="/" aria-label={t.site.name} className="rise">
        <LogoMark className="h-9 w-9" />
      </Link>
      <svg viewBox="0 0 520 120" aria-hidden="true" className="rise mt-10 h-auto w-full max-w-lg" style={{ "--d": "80ms" } as React.CSSProperties}>
        <path d="M20 60 H210" stroke="var(--l0)" strokeWidth="12" strokeLinecap="round" />
        <circle cx="80" cy="60" r="8" fill="var(--card)" stroke="var(--l0)" strokeWidth="5" />
        <circle cx="150" cy="60" r="8" fill="var(--card)" stroke="var(--l0)" strokeWidth="5" />
        <rect x="16" y="38" width="8" height="44" rx="4" fill="var(--ink)" />
        {/* the gap: the station that isn't there */}
        <path d="M232 60 H288" stroke="var(--rule-2)" strokeWidth="12" strokeLinecap="round" strokeDasharray="2 18" />
        <circle cx="260" cy="60" r="22" fill="var(--card)" stroke="var(--ink)" strokeWidth="5" strokeDasharray="7 6" />
        <text x="260" y="60" dy="0.35em" textAnchor="middle" fontSize="22" fontWeight="800" fill="var(--ink)">
          ?
        </text>
        <path d="M310 60 H500" stroke="var(--l3)" strokeWidth="12" strokeLinecap="round" />
        <circle cx="370" cy="60" r="8" fill="var(--card)" stroke="var(--l3)" strokeWidth="5" />
        <circle cx="440" cy="60" r="8" fill="var(--card)" stroke="var(--l3)" strokeWidth="5" />
        <rect x="496" y="38" width="8" height="44" rx="4" fill="var(--ink)" />
      </svg>
      <p className="rise mt-8 text-xs font-bold uppercase tracking-[0.16em] text-ink-3" style={{ "--d": "140ms" } as React.CSSProperties}>
        404
      </p>
      <h1 className="rise mt-2 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl" style={{ "--d": "160ms" } as React.CSSProperties}>
        {t.notFound.title}
      </h1>
      <p className="rise mt-3 max-w-md text-ink-2" style={{ "--d": "200ms" } as React.CSSProperties}>
        {t.notFound.text}
      </p>
      <Link
        href="/"
        className="rise mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 font-semibold text-paper transition-opacity hover:opacity-85"
        style={{ "--d": "240ms" } as React.CSSProperties}
      >
        <span aria-hidden="true">←</span> {t.notFound.back}
      </Link>
    </main>
  );
}
