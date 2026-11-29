"use client";

import { useState } from "react";
import { t } from "@/i18n";
import { account, accountsAvailable, useSession } from "@/lib/account";
import { useHydrated, useUserData } from "@/lib/user-store";
import { AccountFields, accountProblem, authMessage, emptyAccount, type AccountValues } from "./AccountFields";

/**
 * A profile that lives only in this browser (made before accounts existed): put a login and password on it.
 * AccountSync then saves the local profile and progress into the new account.
 */
export function SaveAccountCard() {
  const hydrated = useHydrated();
  const session = useSession();
  const { profile } = useUserData();
  const [creds, setCreds] = useState<AccountValues>(emptyAccount);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  if (!accountsAvailable || !hydrated || !profile) return null;
  if (done) return <p className="rounded-2xl border border-ok bg-ok-soft p-5 text-sm font-semibold text-ok">{t.account2.saved}</p>;
  if (session) return null;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;
    const problem = accountProblem(creds);
    if (problem) return setError(problem);
    setBusy(true);
    const r = await account.signUp(creds.login, creds.password);
    setBusy(false);
    if (r !== "ok") return setError(authMessage(r));
    setDone(true);
  }

  return (
    <section aria-labelledby="save-account" className="rounded-2xl border-2 border-ink bg-card p-5 sm:p-6">
      <h2 id="save-account" className="text-lg font-extrabold text-ink">
        {t.account2.saveTitle}
      </h2>
      <p className="mt-1 text-sm text-ink-2">{t.account2.saveText}</p>
      <form onSubmit={submit} noValidate className="mt-5 max-w-md space-y-5">
        <AccountFields
          value={creds}
          isNew
          onChange={(v) => {
            setCreds(v);
            setError(null);
          }}
        />
        {error && (
          <p role="alert" className="text-sm text-danger">
            {error}
          </p>
        )}
        <button type="submit" disabled={busy} className="rounded-full bg-ink px-6 py-3 font-semibold text-paper hover:opacity-85 disabled:opacity-60">
          {busy ? t.account2.busy : t.account2.saveSubmit}
        </button>
      </form>
    </section>
  );
}
