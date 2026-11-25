"use client";

import { useEffect, useState } from "react";
import { t } from "@/i18n";
import { adminLogin, useAdminSession } from "@/lib/admin-api";
import { botConfigured } from "@/lib/bot-api";
import { confirmCode } from "@/lib/reminders";
import { btn, btnPrimary, panel } from "./ui";

const POLL_MS = 2500;
const POLL_MAX = 48; // ~2 minutes — the bot server keeps a login code for 5 minutes at most

type Phase = { k: "idle" } | { k: "waiting"; code: string; shown: string } | { k: "denied" } | { k: "expired" };

/** Telegram sign-in for the admin panel (see lib/admin-api.ts). */
export function AdminLogin() {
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

  if (!botConfigured) {
    return (
      <div className={`${panel} max-w-xl p-6`}>
        <h1 className="text-xl font-extrabold text-ink">{t.admin.loginTitle}</h1>
        <p className="mt-2 text-sm leading-relaxed text-ink-2">{t.admin.noBot}</p>
        <p className="mt-2 font-mono text-xs text-ink-3">{t.admin.noBotDoc}</p>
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

/** Wraps a section whose data comes from the bot server: asks for the Telegram sign-in first. */
export function RemoteGate({ children }: { children: React.ReactNode }) {
  const session = useAdminSession();
  if (session) return <>{children}</>;
  return (
    <div className="space-y-4">
      {botConfigured && <p className="text-sm text-ink-2">{t.admin.remoteNeedsLogin}</p>}
      <AdminLogin />
    </div>
  );
}
