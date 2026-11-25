"use client";

import { useEffect, useState } from "react";
import { t } from "@/i18n";
import { THEME_KEY, type ThemeChoice } from "@/lib/theme";

const ORDER: ThemeChoice[] = ["system", "light", "dark"];
const PAPER = { light: "#f6f5f1", dark: "#111317" };

function apply(choice: ThemeChoice) {
  const root = document.documentElement;
  if (choice === "system") delete root.dataset.theme;
  else root.dataset.theme = choice;
  const dark = choice === "dark" || (choice === "system" && matchMedia("(prefers-color-scheme: dark)").matches);
  document.querySelectorAll('meta[name="theme-color"]').forEach((m) => m.setAttribute("content", dark ? PAPER.dark : PAPER.light));
}

const ICONS: Record<ThemeChoice, React.ReactNode> = {
  // half-filled circle: follows the device
  system: (
    <>
      <circle cx="10" cy="10" r="6.5" />
      <path d="M10 3.5a6.5 6.5 0 0 1 0 13z" fill="currentColor" stroke="none" />
    </>
  ),
  // sun
  light: (
    <>
      <circle cx="10" cy="10" r="3.2" />
      <path d="M10 2.5v1.8M10 15.7v1.8M2.5 10h1.8M15.7 10h1.8M4.7 4.7l1.3 1.3M14 14l1.3 1.3M4.7 15.3 6 14M14 6l1.3-1.3" />
    </>
  ),
  // moon
  dark: <path d="M15.5 12.3A6.5 6.5 0 0 1 7.7 4.5a6.5 6.5 0 1 0 7.8 7.8z" />,
};

/** Cycles the colour theme: device setting → light → dark. The choice is kept in this browser. */
export function ThemeToggle() {
  const [choice, setChoice] = useState<ThemeChoice>("system");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === "light" || saved === "dark") setChoice(saved);
    } catch {
      // storage blocked: stay on the device setting
    }
  }, []);

  function next() {
    const to = ORDER[(ORDER.indexOf(choice) + 1) % ORDER.length];
    setChoice(to);
    apply(to);
    try {
      if (to === "system") localStorage.removeItem(THEME_KEY);
      else localStorage.setItem(THEME_KEY, to);
    } catch {
      // not saved; still applied for this visit
    }
  }

  const label = `${t.theme.label}: ${t.theme[choice]}`;
  return (
    <button
      type="button"
      onClick={next}
      aria-label={`${label}. ${t.theme.change}`}
      title={label}
      className="flex h-10 w-10 items-center justify-center rounded-full text-ink-2 transition-colors hover:bg-card-2 hover:text-ink"
    >
      <svg key={choice} aria-hidden="true" viewBox="0 0 20 20" className="theme-icon h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
        {ICONS[choice]}
      </svg>
    </button>
  );
}
