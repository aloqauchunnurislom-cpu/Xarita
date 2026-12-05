import Link from "next/link";
import { t } from "@/i18n";
import { site } from "@/lib/site";
import { LogoMark } from "./Logo";

const linkClass =
  "inline-flex items-center gap-2.5 rounded-full border border-rule-2 bg-card px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-ink";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-rule bg-card">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
        <div>
          <p className="flex items-center gap-2.5 font-extrabold tracking-[0.14em] text-ink">
            <LogoMark className="h-6 w-6" />
            {t.site.name}
          </p>
          <p className="mt-3 max-w-md text-sm text-ink-2">{t.site.footer}</p>
          <p className="mt-1 text-sm text-ink-3">
            {t.home.createdBy}: <span className="font-semibold text-ink-2">{site.author}</span>
          </p>
          <p className="mt-1 text-sm">
            <Link href="/maxfiylik" className="text-ink-3 underline underline-offset-4 hover:text-ink">
              {t.footer.privacy}
            </Link>
          </p>
        </div>
        <div>
          <h2 className="text-sm font-semibold text-ink">{t.footer.contactTitle}</h2>
          <p className="mt-1 text-sm text-ink-3">{t.footer.contactText}</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            <li>
              <a href={`https://t.me/${site.telegram}`} target="_blank" rel="noopener noreferrer" className={linkClass}>
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 text-[var(--l3)]" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 4 3 11l6 2 2 6 3-4 5 3.5L21 4zM9 13l8-6" />
                </svg>
                <span>
                  <span className="sr-only">{t.footer.telegram}: </span>@{site.telegram}
                  <span className="sr-only"> {t.panel.opensNewTab}</span>
                </span>
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className={linkClass}>
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 text-[var(--l0)]" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3.5 6.5h17v11h-17v-11zM3.5 7l8.5 6.5L20.5 7" />
                </svg>
                <span className="break-all">
                  <span className="sr-only">{t.footer.email}: </span>
                  {site.email}
                </span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
