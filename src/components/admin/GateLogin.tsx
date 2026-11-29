"use client";

import { useState } from "react";
import { t } from "@/i18n";
import { adminGate } from "@/lib/admin-api";
import { safeLocalPath } from "@/lib/safe-path";
import { btnPrimary, panel } from "./ui";

const input = "mt-1 w-full rounded-xl border border-rule-2 bg-paper px-3 py-2 text-sm text-ink focus:border-ink";

/** The admin panel's sign-in form (login + password from the server env; see src/middleware.ts). */
export function GateLogin() {
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setError(null);
    const r = await adminGate.signIn(login, password);
    if (r === "ok") {
      const next = safeLocalPath(new URLSearchParams(window.location.search).get("next"), window.location.origin, "/admin");
      // a full load, so the server sends the panel with the new cookie
      window.location.assign(next.startsWith("/admin") && !next.startsWith("/admin/login") ? next : "/admin");
      return;
    }
    setBusy(false);
    setPassword("");
    setError(r === "wrong" ? t.admin.loginWrong : r === "blocked" ? t.admin.loginBlocked : t.admin.loginError);
  }

  return (
    <form onSubmit={submit} className={`${panel} mx-auto mt-6 max-w-sm p-6 sm:mt-12`}>
      <h1 className="text-xl font-extrabold text-ink">{t.admin.loginTitle}</h1>
      <p className="mt-2 text-sm leading-relaxed text-ink-2">{t.admin.gateText}</p>
      <label className="mt-5 block text-sm font-semibold text-ink">
        {t.admin.login}
        <input required autoComplete="username" autoCapitalize="none" spellCheck={false} value={login} onChange={(e) => setLogin(e.target.value)} maxLength={200} className={input} />
      </label>
      <label className="mt-3 block text-sm font-semibold text-ink">
        {t.admin.password}
        <input type="password" required autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} maxLength={500} className={input} />
      </label>
      <button type="submit" disabled={busy} className={`${btnPrimary} mt-5 w-full justify-center disabled:opacity-60`}>
        {busy ? t.admin.loginBusy : t.admin.loginSubmit}
      </button>
      <p role="status" className="mt-3 min-h-5 text-sm text-danger">
        {error}
      </p>
    </form>
  );
}
