"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { t } from "@/i18n";
import { useHydrated, useUserData } from "@/lib/user-store";

/** `/login?next=<path>` — LoginView brings the learner back to `path` after the profile is made. */
export const loginFor = (path: string) => `/login?next=${encodeURIComponent(path)}`;

/**
 * Members-only content (user decision 2026-11-23): the map and the resources open only with a profile.
 * Guests get a short "create a profile" card that returns them to the exact page (and topic) they asked for.
 *
 * This is a UX gate, not access control: there is no server, so the content still ships in the page.
 */
export function MemberGate({ children }: { children: React.ReactNode }) {
  const hydrated = useHydrated();
  const { profile } = useUserData();
  const [here, setHere] = useState("/");
  useEffect(() => setHere(window.location.pathname + window.location.search + window.location.hash), []);

  if (!hydrated) return <div className="min-h-[60vh]" aria-busy="true" />;
  if (profile) return <>{children}</>;

  return (
    <div className="mx-auto max-w-xl px-4 py-14 sm:px-6">
      <div className="rounded-2xl border border-rule bg-card p-7 text-center sm:p-9">
        <span aria-hidden="true" className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-card-2 text-ink">
          <svg viewBox="0 0 20 20" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5.5 9V6.5a4.5 4.5 0 0 1 9 0V9M4.5 9h11v8h-11z" />
          </svg>
        </span>
        <h1 className="mt-5 text-2xl font-extrabold tracking-tight text-ink">{t.gate.title}</h1>
        <p className="mt-3 text-ink-2">{t.gate.text}</p>
        <ul className="mx-auto mt-5 max-w-sm space-y-2 text-left text-sm text-ink">
          {t.gate.points.map((p) => (
            <li key={p} className="flex gap-3">
              <span aria-hidden="true" className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-ink" />
              {p}
            </li>
          ))}
        </ul>
        <Link
          href={loginFor(here)}
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 font-semibold text-paper transition-opacity hover:opacity-85"
        >
          {t.gate.cta} <span aria-hidden="true">→</span>
        </Link>
        <p className="mt-4 text-xs text-ink-3">{t.gate.note}</p>
      </div>
    </div>
  );
}

/**
 * A link into members-only pages: members go straight there, guests are sent to create a
 * profile first (and come back to the same place afterwards).
 */
export function GateLink({ href, ...rest }: React.ComponentProps<typeof Link> & { href: string }) {
  const hydrated = useHydrated();
  const { profile } = useUserData();
  const target = hydrated && !profile ? loginFor(href) : href;
  return <Link href={target} {...rest} />;
}
