"use client";

import { useEffect, useState } from "react";
import { t } from "@/i18n";
import { adminLogin, adminSignIn, useAdminSession } from "@/lib/admin-api";
import { botConfigured } from "@/lib/bot-api";
import { confirmCode } from "@/lib/reminders";
import { btn, btnPrimary, panel } from "./ui";

const POLL_MS = 2500;
const POLL_MAX = 48; // ~2 minutes — the bot server keeps a login code for 5 minutes at most

type Phase = { k: "idle" } | { k: "waiting"; code: string; shown: string } | { k: "denied" } | { k: "expired" };

const input = "mt-1 w-full rounded-xl border border-rule-2 bg-paper px-3 py-2 text-sm text-ink focus:border-ink";

/** Supabase e-mail + password sign-in (lib/admin-api.ts → lib/cloud.ts). */
function PasswordLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setError(null);
    const r = await adminLogin.password(email, password);
    setBusy(false);
    if (r === "ok") return;
    setPassword("");
    setError(r === "wrong" ? t.admin.loginWrong : r === "denied" ? t.admin.loginNotAdmin : t.admin.loginError);
  }

  return (
    <form onSubmit={submit} className={`${panel} max-w-md p-6`}>
      <h1 className="text-xl font-extrabold text-ink">{t.admin.loginTitle}</h1>
      <p className="mt-2 text-sm leading-relaxed text-ink-2">{t.admin.cloudLoginText}</p>
      <label className="mt-5 block text-sm font-semibold text-ink">
        {t.admin.email}
        <input type="email" required autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} maxLength={254} className={input} />
      </label>
      <label className="mt-3 block text-sm font-semibold text-ink">
        {t.admin.password}
        <input type="password" required autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} maxLength={200} className={input} />
      </label>
      <button type="submit" disabled={busy} className={`${btnPrimary} mt-5 disabled:opacity-60`}>
        {busy ? t.admin.loginBusy : t.admin.loginSubmit}
      </button>
      <p role="status" className="mt-3 min-h-5 text-sm text-danger">
        {error}
      </p>
    </form>
  );
}

/** Sign-in for the admin panel: Supabase when configured, else Telegram through the bot (see lib/admin-api.ts). */
export function AdminLogin() {
  if (adminSignIn === "cloud") return <PasswordLogin />;
  return <TelegramLogin />;
}

function TelegramLogin() {
  const [phase, setPhase] = useState<Phase>({ k: "idle" });

  const waitingCode = phase.k === "waiting" ? phase.code : null;
  useEffect(() => {
    if (!waitingCode) return;
    let tries = 0;
    let stop = false;
    const id = window.setInterval(async () => {
      if (stop || document.visibilityState !== "visible") return;
      if (++tries > POLL_MAX) return setPhase({ k: "expired" });
      const r = await adminLogin.poll(waitingCode);
      if (stop) return;
      if (r === "ok") setPhase({ k: "idle" });
      else if (r === "denied") setPhase({ k: "denied" });
    }, POLL_MS);
    return () => {
      stop = true;
      window.clearInterval(id);
    };
  }, [waitingCode]);

  if (adminSignIn === "none") {
    return (
      <div className={`${panel} max-w-xl p-6`}>
        <h1 className="text-xl font-extrabold text-ink">{t.admin.loginTitle}</h1>
        <p className="mt-2 text-sm leading-relaxed text-ink-2">{t.admin.noRemote}</p>
        <p className="mt-2 font-mono text-xs text-ink-3">{t.admin.noRemoteDoc}</p>
      </div>
    );
  }

  function start() {
    const { code, link } = adminLogin.start();
    window.open(link, "_blank", "noopener,noreferrer");
    setPhase({ k: "waiting", code, shown: "" });
    void confirmCode(code).then((shown) => setPhase((p) => (p.k === "waiting" && p.code === code ? { ...p, shown } : p)));
  }

  return (
    <div className={`${panel} max-w-xl p-6`}>
      <h1 className="text-xl font-extrabold text-ink">{t.admin.loginTitle}</h1>
      <p className="mt-2 text-sm leading-relaxed text-ink-2">{t.admin.loginText}</p>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        {phase.k === "waiting" ? (
          <button type="button" onClick={() => setPhase({ k: "idle" })} className={btn}>
            {t.admin.cancel}
          </button>
        ) : (
          <button type="button" onClick={start} className={btnPrimary}>
            {phase.k === "idle" ? t.admin.loginCta : t.admin.loginRetry} <span aria-hidden="true">↗</span>
          </button>
        )}
      </div>
      {phase.k === "waiting" && phase.shown && <p className="mt-4 rounded-xl bg-card-2 px-3 py-2 text-sm font-semibold text-ink">{t.admin.loginCode(phase.shown)}</p>}
      <p role="status" className={`mt-3 min-h-5 text-sm ${phase.k === "denied" || phase.k === "expired" ? "text-danger" : "text-ink-3"}`}>
        {phase.k === "waiting" ? t.admin.loginWaiting : phase.k === "denied" ? t.admin.loginDenied : phase.k === "expired" ? t.admin.loginExpired : ""}
      </p>
    </div>
  );
}

/**
 * Wraps a section whose data comes from a server: asks for the sign-in first.
 * `bot`: the section needs the Telegram bot server itself (broadcast, send log).
 */
export function RemoteGate({ children, bot = false }: { children: React.ReactNode; bot?: boolean }) {
  const session = useAdminSession();
  if (bot && (!botConfigured || session?.source === "cloud")) {
    return <p className={`${panel} max-w-xl p-6 text-sm leading-relaxed text-ink-2`}>{t.admin.botOnly}</p>;
  }
  if (session) return <>{children}</>;
  return (
    <div className="space-y-4">
      {adminSignIn !== "none" && <p className="text-sm text-ink-2">{t.admin.remoteNeedsLogin}</p>}
      <AdminLogin />
    </div>
  );
}
