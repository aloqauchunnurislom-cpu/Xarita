"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { accountsAvailable } from "@/lib/account";
import { AccountLoginForm } from "./AccountLoginForm";
import { t } from "@/i18n";
import { useHydrated, useUserData } from "@/lib/user-store";
import { Avatar } from "@/components/ui/Avatar";
import { ProfileForm, type LevelOption } from "./ProfileForm";
import { safeLocalPath } from "@/lib/safe-path";

/**
 * Where to go after creating the profile: `?next=` (e.g. the map topic the learner came from),
 * only if it is a path on this site; otherwise the account panel.
 */
function returnPath(): string {
  return safeLocalPath(new URLSearchParams(window.location.search).get("next"), window.location.origin, "/profile");
}

const panel = "rounded-2xl border border-rule bg-card";

/**
 * "Login" without a server: the learner creates a local profile (no
 * password). If a profile already exists, it points to the account panel.
 */
export function LoginView({ levels }: { levels: LevelOption[] }) {
  const router = useRouter();
  const hydrated = useHydrated();
  const { profile } = useUserData();
  const [mode, setMode] = useState<"new" | "login">("new");
  // ?kirish (or ?mode=login) opens the sign-in tab
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    if (q.has("kirish") || q.get("mode") === "login") setMode("login");
  }, []);

  return (
    <div className="mx-auto grid max-w-4xl gap-6 px-4 py-8 sm:px-6 sm:py-10 md:grid-cols-[minmax(0,6fr)_minmax(0,4fr)]">
      <section className={`${panel} p-5 sm:p-7`}>
        {/* Until storage is read we don't know whether a profile exists: show neither (no flash of the form) */}
        {!hydrated ? (
          <div className="min-h-[28rem]" aria-busy="true" />
        ) : profile ? (
          <div className="flex flex-col items-center py-10 text-center">
            <Avatar name={profile.name} index={profile.avatar} size="lg" />
            <h1 className="mt-5 text-2xl font-extrabold text-ink">{t.auth.alreadyTitle(profile.name)}</h1>
            <Link
              href="/profile"
              className="mt-6 rounded-full bg-ink px-6 py-3 font-semibold text-paper transition-opacity hover:opacity-85"
            >
              {t.auth.goToProfile}
            </Link>
          </div>
        ) : (
          <>
            {accountsAvailable && (
              <div role="tablist" aria-label={t.account2.tabNew} className="mb-7 inline-flex rounded-full border border-rule-2 bg-paper p-1">
                {(["new", "login"] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    role="tab"
                    aria-selected={mode === m}
                    onClick={() => setMode(m)}
                    className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${mode === m ? "bg-ink text-paper" : "text-ink-2 hover:text-ink"}`}
                  >
                    {m === "new" ? t.account2.tabNew : t.account2.tabLogin}
                  </button>
                ))}
              </div>
            )}
            {mode === "login" && accountsAvailable ? (
              <>
                <h1 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">{t.account2.loginTitle}</h1>
                <p className="mb-7 mt-2 text-ink-2">{t.account2.loginText}</p>
                <AccountLoginForm onDone={() => router.push(returnPath())} />
              </>
            ) : (
              <>
                <h1 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">{t.auth.createTitle}</h1>
                <p className="mb-7 mt-2 text-ink-2">{t.auth.createText}</p>
                <ProfileForm levels={levels} askLevel={false} withAccount={accountsAvailable} submitLabel={t.auth.submitCreate} onSaved={() => router.push(returnPath())} />
              </>
            )}
          </>
        )}
      </section>

      <aside className="space-y-4">
        <ul className={`${panel} space-y-3 p-5`}>
          {t.auth.benefits.map((b) => (
            <li key={b} className="flex items-start gap-3 text-sm text-ink">
              <span aria-hidden="true" className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-ok-soft text-ok">
                <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4">
                  <path d="M3.5 8.5l3 3 6-7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              {b}
            </li>
          ))}
        </ul>
        <div className={`${panel} p-5`}>
          <p className="font-semibold text-ink">{t.auth.privacyTitle}</p>
          <p className="mt-1 text-sm leading-relaxed text-ink-2">{t.auth.privacyText}</p>
          <p className="mt-4 border-t border-rule pt-4 text-sm text-ink-3">
            <span className="mr-2 rounded-full bg-warn-soft px-2 py-0.5 text-xs font-medium text-warn-ink">{t.auth.soonTitle}</span>
            {t.auth.soonText}
          </p>
        </div>
        <p className="px-1 text-sm text-ink-3">{t.auth.freeNote}</p>
      </aside>
    </div>
  );
}
