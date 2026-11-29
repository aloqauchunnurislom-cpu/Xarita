"use client";

import Link from "next/link";
import { loginFor } from "@/components/user/MemberGate";
import { t } from "@/i18n";
import { useHydrated, useUserData } from "@/lib/user-store";

/** For guests on the main map: the outline is public, names and stations open with a free profile. */
export function MapGate({ href }: { href: string }) {
  const hydrated = useHydrated();
  const { profile } = useUserData();
  if (!hydrated || profile) return null;
  return (
    <div className="flex flex-col gap-4 rounded-2xl border-2 border-ink bg-card p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
      <div className="flex gap-4">
        <span aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ink text-paper">
          <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5.5 9V6.5a4.5 4.5 0 0 1 9 0V9M4.5 9h11v8h-11z" />
          </svg>
        </span>
        <div>
          <h2 className="text-lg font-extrabold text-ink">{t.graph.gateTitle}</h2>
          <p className="mt-1 text-sm text-ink-2">{t.graph.gateText}</p>
        </div>
      </div>
      <Link href={loginFor(href)} className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 font-semibold text-paper hover:opacity-85">
        {t.graph.gateCta} <span aria-hidden="true">→</span>
      </Link>
    </div>
  );
}
