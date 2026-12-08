"use client";

import { useEffect, useRef, useState } from "react";
import { t } from "@/i18n";
import { speak, stopSpeaking, useCanSpeak } from "@/lib/speech";

/**
 * A small speaker button that reads an English sentence aloud (lib/speech.ts). Drawn only when the browser has an
 * English voice; pressing it again stops. Never put it inside another button.
 */
export function SpeakButton({ text, className = "" }: { text: string; className?: string }) {
  const can = useCanSpeak();
  const [on, setOn] = useState(false);
  const speaking = useRef(false);
  // leaving the page (or the card) stops this button's speech, not anybody else's
  useEffect(
    () => () => {
      if (speaking.current) stopSpeaking();
    },
    [],
  );
  if (!can) return null;

  function toggle() {
    if (on) {
      stopSpeaking();
      return;
    }
    speaking.current = true;
    setOn(true);
    speak(text, () => {
      speaking.current = false;
      setOn(false);
    });
  }

  return (
    <button
      type="button"
      lang="uz"
      onClick={toggle}
      aria-label={on ? t.speech.stop : t.speech.listen}
      title={on ? t.speech.stop : t.speech.title}
      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors hover:bg-card-2 hover:text-ink ${on ? "bg-card-2 text-ink" : "text-ink-3"} ${className}`}
    >
      <svg aria-hidden="true" viewBox="0 0 20 20" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3.5 7.75h2.75L10 4.5v11l-3.75-3.25H3.5z" />
        {on ? <path d="M13.25 7.75l4 4.5M17.25 7.75l-4 4.5" /> : <path d="M13 7.5a3.5 3.5 0 0 1 0 5M15.25 5.25a6.75 6.75 0 0 1 0 9.5" />}
      </svg>
    </button>
  );
}
