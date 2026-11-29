"use client";

import { useState } from "react";
import { t } from "@/i18n";
import { account, accountData } from "@/lib/account";
import { userActions } from "@/lib/user-store";
import { AccountFields, accountProblem, authMessage, emptyAccount, type AccountValues } from "./AccountFields";

/** Sign in to an existing account; its data is pulled onto this device before moving on. */
export function AccountLoginForm({ onDone }: { onDone: () => void }) {
  const [creds, setCreds] = useState<AccountValues>(emptyAccount);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;
    const problem = accountProblem(creds, false);
    if (problem) return setError(t.account2.wrong);
    setBusy(true);
    const r = await account.signIn(creds.login, creds.password);
    if (r !== "ok") {
      setBusy(false);
      setCreds({ ...creds, password: "" });
      return setError(authMessage(r));
    }
    const remote = await accountData.pull();
    if (remote !== null) userActions.adopt(remote);
    onDone();
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-6">
      <AccountFields
        value={creds}
        isNew={false}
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
      <button type="submit" disabled={busy} className="rounded-full bg-ink px-6 py-3 font-semibold text-paper transition-opacity hover:opacity-85 disabled:opacity-60">
        {busy ? t.account2.busy : t.account2.loginSubmit}
      </button>
      <p className="text-sm text-ink-3">{t.account2.forgot}</p>
    </form>
  );
}
