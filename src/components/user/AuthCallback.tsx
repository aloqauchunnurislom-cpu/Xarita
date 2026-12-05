"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { t } from "@/i18n";
import { finishSignIn } from "@/lib/auth";
import { syncAccount } from "@/lib/account";
import { safeLocalPath } from "@/lib/safe-path";

/** /login/callback: Google → Supabase sends the learner back here with ?code=…; swap it, sync, go on. */
export function AuthCallback() {
  const router = useRouter();
  const [failed, setFailed] = useState(false);
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return; // the code works once (React dev runs effects twice)
    started.current = true;
    const params = new URLSearchParams(window.location.search);
    const code = params.get("code");
    if (!code || params.get("error")) {
      setFailed(true);
      return;
    }
    (async () => {
      try {
        const { next } = await finishSignIn(code);
        await syncAccount();
        router.replace(safeLocalPath(next, window.location.origin, "/profile"));
      } catch {
        setFailed(true);
      }
    })();
  }, [router]);

  return (
    <div className="mx-auto max-w-md px-4 py-16 text-center sm:px-6">
      {failed ? (
        <div className="rounded-2xl border border-rule bg-card p-8">
          <h1 className="text-2xl font-extrabold text-ink">{t.auth.callbackFailed}</h1>
          <p className="mt-3 text-ink-2">{t.auth.callbackFailedText}</p>
          <Link href="/login" className="mt-6 inline-flex rounded-full bg-ink px-6 py-3 font-semibold text-paper transition-opacity hover:opacity-85">
            {t.auth.callbackRetry}
          </Link>
        </div>
      ) : (
        <p role="status" aria-live="polite" className="text-lg font-semibold text-ink-2">
          {t.auth.callbackBusy}
        </p>
      )}
    </div>
  );
}
