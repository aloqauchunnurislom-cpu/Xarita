"use client";

import { useEffect, useRef, useState } from "react";
import { t } from "@/i18n";

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // fall through to the legacy method
  }
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

interface CopyButtonProps {
  /** What is copied. A function is called at click time (e.g. to build a URL from `location`). */
  text: string | (() => string);
  /** What is being copied, for screen readers ("Copy: <label>"). */
  label?: string;
  /** Button text; defaults to "Copy" / "Copied!". */
  idleText?: string;
  doneText?: string;
  /** Icon-only round button (the text is still announced). */
  iconOnly?: boolean;
  /** Icon shown while idle (20×20 viewBox paths); defaults to two sheets of paper. */
  icon?: React.ReactNode;
}

export function CopyButton({ text, label, idleText = t.panel.copy, doneText = t.panel.copied, iconOnly, icon }: CopyButtonProps) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  async function onClick() {
    const ok = await copyText(typeof text === "function" ? text() : text);
    setState(ok ? "copied" : "failed");
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setState("idle"), 2000);
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label ? `${idleText}: ${label}` : iconOnly ? idleText : undefined}
      title={iconOnly ? idleText : undefined}
      className={`inline-flex items-center gap-1.5 rounded-full border text-sm font-medium transition-colors ${
        iconOnly ? "h-10 w-10 justify-center" : "px-3 py-1.5"
      } ${
        state === "copied"
          ? "border-transparent bg-ok-soft text-ok"
          : state === "failed"
            ? "border-danger text-danger"
            : "border-rule-2 bg-card text-ink hover:border-ink"
      }`}
    >
      <svg
        key={state}
        aria-hidden="true"
        viewBox="0 0 20 20"
        className={`h-4 w-4 ${state === "copied" ? "pop" : ""}`}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {state === "copied" ? (
          <path d="M4 10.5l4 4 8-9" />
        ) : (
          (icon ?? (
            <>
              <rect x="7" y="7" width="9" height="10" rx="2" />
              <path d="M13 7V5a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h1" />
            </>
          ))
        )}
      </svg>
      <span aria-live="polite" className={iconOnly ? "sr-only" : undefined}>
        {state === "copied" ? doneText : state === "failed" ? t.panel.copyFailed : iconOnly ? "" : idleText}
      </span>
    </button>
  );
}
