import Link from "next/link";
import { t } from "@/i18n";

/** The XARITA mark: two lines meeting at an interchange (same drawing as app/icon.svg). */
export function LogoMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 32 32" className={className}>
      <path d="M4 24h9l11-16h4" fill="none" stroke="var(--l0)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4 8h9l11 16h4" fill="none" stroke="var(--l3)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="18.5" cy="16" r="4.5" fill="var(--card)" stroke="var(--ink)" strokeWidth="2.5" />
    </svg>
  );
}

/** `compact`: below 480px only the mark is shown (the account bar has four items on the right). */
export function Logo({ suffix, href = "/", compact = false }: { suffix?: string; href?: string; compact?: boolean }) {
  return (
    <Link href={href} className="flex items-center gap-2.5 text-ink">
      <LogoMark />
      <span className={`text-lg font-extrabold tracking-[0.14em] ${compact ? "hidden min-[480px]:inline" : ""}`}>{t.site.name}</span>
      {compact && <span className="sr-only min-[480px]:hidden">{t.site.name}</span>}
      {suffix && (
        <span className="hidden border-l border-rule-2 pl-2.5 text-sm font-medium text-ink-2 sm:inline">{suffix}</span>
      )}
    </Link>
  );
}
