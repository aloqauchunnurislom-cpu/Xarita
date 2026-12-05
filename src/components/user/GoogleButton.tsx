"use client";

import { useEffect, useState } from "react";
import { t } from "@/i18n";
import { authConfigured, startGoogleSignIn } from "@/lib/auth";

/** "Google bilan kirish": leaves for Google, comes back to /login/callback, then to `next` (a same-site path). */
export function GoogleButton({ next, label = t.auth.google, className = "" }: { next: string; label?: string; className?: string }) {
  const [state, setState] = useState<"idle" | "busy" | "failed">("idle");
  // coming back with the browser's Back button restores the page as it was ("busy"): make the button usable again
  useEffect(() => {
    const onShow = (e: PageTransitionEvent) => {
      if (e.persisted) setState("idle");
    };
    window.addEventListener("pageshow", onShow);
    return () => window.removeEventListener("pageshow", onShow);
  }, []);
  if (!authConfigured) return null;

  return (
    <div className={className}>
      <button
        type="button"
        disabled={state === "busy"}
        onClick={() => {
          setState("busy");
          startGoogleSignIn(next).catch(() => setState("failed"));
        }}
        className="flex w-full items-center justify-center gap-3 rounded-full border border-rule-2 bg-card px-5 py-3 font-semibold text-ink transition-colors hover:border-ink disabled:opacity-60"
      >
        {/* the Google "G" (brand colours are part of the mark, not theme colours) */}
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 shrink-0">
          <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5a5.5 5.5 0 0 1-2.4 3.6v3h3.9c2.2-2.1 3.5-5.1 3.5-8.8z" />
          <path fill="#34A853" d="M12 24c3.2 0 6-1.1 7.9-2.9l-3.9-3c-1 .7-2.4 1.2-4 1.2-3.1 0-5.7-2.1-6.6-4.9h-4v3.1A12 12 0 0 0 12 24z" />
          <path fill="#FBBC05" d="M5.4 14.4a7.2 7.2 0 0 1 0-4.7V6.6h-4a12 12 0 0 0 0 10.9l4-3.1z" />
          <path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4A12 12 0 0 0 1.4 6.6l4 3.1C6.3 6.9 8.9 4.8 12 4.8z" />
        </svg>
        {state === "busy" ? t.auth.googleBusy : label}
      </button>
      {state === "failed" && (
        <p role="alert" className="mt-2 text-sm text-danger">
          {t.auth.googleFailed}
        </p>
      )}
    </div>
  );
}
