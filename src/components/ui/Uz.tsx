"use client";

import { createContext, useContext, useState } from "react";
import { t } from "@/i18n";

/**
 * Translations never show by themselves (user request 2026-12-09): the learner presses «Tarjima» first.
 * `Uz` = one sentence's translation behind its own button. `UzGroup` + `UzItem` = a word list with one button for all.
 * Both use only phrasing elements, so they fit inside a <span>; never put them inside another button.
 */
const button =
  "inline-flex items-center gap-1 rounded-full border border-rule-2 px-2.5 py-0.5 text-xs font-semibold not-italic text-ink-2 transition-colors hover:border-ink hover:text-ink";

function Toggle({ open, onClick, label }: { open: boolean; onClick: () => void; label: string }) {
  return (
    <button type="button" lang="uz" aria-expanded={open} onClick={onClick} className={button}>
      <span aria-hidden="true" className={open ? "rotate-90" : ""}>
        ›
      </span>
      {label}
    </button>
  );
}

/** `show` = open whatever the button says (a "show all" switch above); the button is then not drawn. */
export function Uz({ children, show = false, className = "text-sm text-ink-3" }: { children: React.ReactNode; show?: boolean; className?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <span className="mt-1 block">
      {!show && <Toggle open={open} onClick={() => setOpen(!open)} label={t.translation.one} />}
      {(show || open) && <span className={`mt-1 block ${className}`}>{children}</span>}
    </span>
  );
}

const Shown = createContext(false);

/** A list whose translations (`UzItem`) open together with the button above it. */
export function UzGroup({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={className}>
      <Toggle open={open} onClick={() => setOpen(!open)} label={open ? t.translation.hideAll : t.translation.showAll} />
      <Shown.Provider value={open}>{children}</Shown.Provider>
    </div>
  );
}

export function UzItem({ children }: { children: React.ReactNode }) {
  return useContext(Shown) ? <>{children}</> : null;
}
