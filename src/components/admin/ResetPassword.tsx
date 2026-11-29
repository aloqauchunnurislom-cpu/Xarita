"use client";

import { useState } from "react";
import { t } from "@/i18n";
import { resetPassword } from "@/lib/admin-api";
import { Section, btnPrimary } from "./ui";

const input = "mt-1 w-full rounded-xl border border-rule-2 bg-paper px-3 py-2 text-sm text-ink focus:border-ink";

/** A learner forgot the password: set a new one for their login and tell them (e.g. in Telegram). */
export function ResetPassword() {
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<{ ok: boolean; text: string } | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    const r = await resetPassword(login, password);
    setBusy(false);
    const A = t.admin.reset;
    setNote(r === "ok" ? { ok: true, text: A.done(login.trim().toLowerCase()) } : { ok: false, text: r === "missing" ? A.missing : r === "invalid" ? A.invalid : A.error });
    if (r === "ok") setPassword("");
  }

  return (
    <Section title={t.admin.reset.title}>
      <p className="text-sm text-ink-2">{t.admin.reset.text}</p>
      <form onSubmit={submit} className="mt-4 grid gap-3 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
        <label className="block text-sm font-semibold text-ink">
          {t.account2.login}
          <input value={login} onChange={(e) => setLogin(e.target.value)} autoCapitalize="none" spellCheck={false} maxLength={32} required className={input} />
        </label>
        <label className="block text-sm font-semibold text-ink">
          {t.admin.reset.newPassword}
          <input value={password} onChange={(e) => setPassword(e.target.value)} type="text" autoComplete="off" minLength={8} maxLength={200} required className={input} />
        </label>
        <button type="submit" disabled={busy} className={`${btnPrimary} justify-center disabled:opacity-60`}>
          {busy ? t.account2.busy : t.admin.reset.submit}
        </button>
      </form>
      <p role="status" className={`mt-3 min-h-5 text-sm ${note?.ok ? "text-ok" : "text-danger"}`}>
        {note?.text}
      </p>
    </Section>
  );
}
