"use client";

import { useSyncExternalStore } from "react";

/**
 * Reads English aloud with the browser's own speech engine (Web Speech API, 2026-12-08): no library, no server, the
 * site sends nothing. A voice on the device is preferred (works offline, the text stays on the device), British
 * English first — the site teaches British forms (have got, at the weekend). Without an English voice no button is
 * drawn (`useCanSpeak`).
 */

const supported = () => typeof window !== "undefined" && "speechSynthesis" in window && typeof SpeechSynthesisUtterance !== "undefined";

const isEnglish = (v: SpeechSynthesisVoice) => v.lang.toLowerCase().replace("_", "-").startsWith("en");

function englishVoice(): SpeechSynthesisVoice | undefined {
  const rank = (v: SpeechSynthesisVoice) => {
    const lang = v.lang.toLowerCase().replace("_", "-");
    return (v.localService ? 0 : 10) + (lang === "en-gb" ? 0 : lang === "en-us" ? 1 : 2);
  };
  return window.speechSynthesis
    .getVoices()
    .filter(isEnglish)
    .sort((a, b) => rank(a) - rank(b))[0];
}

function subscribe(onChange: () => void) {
  if (!supported()) return () => {};
  const synth = window.speechSynthesis;
  // Chrome fills the voice list a moment after the page loads
  synth.addEventListener?.("voiceschanged", onChange);
  return () => synth.removeEventListener?.("voiceschanged", onChange);
}

const snapshot = () => supported() && window.speechSynthesis.getVoices().some(isEnglish);

/** True once the browser has an English voice; false on the server and during hydration. */
export const useCanSpeak = () => useSyncExternalStore(subscribe, snapshot, () => false);

/** Lesson markup → what is said: `[word]` highlights and `~` (hidden answers) go, `\[` `\]` stay brackets. */
export const speechText = (s: string) =>
  s.replaceAll("\\[", "(").replaceAll("\\]", ")").replace(/[[\]~]/g, "").replace(/\s+/g, " ").trim();

/** Splits after . ! ? … followed by a space, so "£3.50" or "7.45" stay whole. */
function sentences(s: string): string[] {
  const out: string[] = [];
  let start = 0;
  for (let i = 0; i < s.length; i++) {
    if (".!?…".includes(s[i]) && (i + 1 === s.length || s[i + 1] === " ")) {
      out.push(s.slice(start, i + 1).trim());
      start = i + 1;
    }
  }
  out.push(s.slice(start).trim());
  return out.filter(Boolean);
}

/** The end callback of what is being said now: a new speech ends the old one itself (browsers differ in the events). */
let current: (() => void) | null = null;

export function stopSpeaking() {
  const done = current;
  current = null;
  done?.();
  if (supported()) window.speechSynthesis.cancel();
}

/**
 * Says `text` (stopping whatever was being said). Long text goes sentence by sentence: some engines stop a long
 * utterance after about fifteen seconds. `onEnd` runs once, when the last sentence ends or the speech is stopped.
 */
export function speak(text: string, onEnd?: () => void) {
  if (!supported()) return onEnd?.();
  const synth = window.speechSynthesis;
  stopSpeaking();
  const voice = englishVoice();
  const parts = sentences(speechText(text));
  let left = parts.length;
  let ended = false;
  const finish = () => {
    if (ended) return;
    ended = true;
    if (current === finish) current = null;
    onEnd?.();
  };
  current = finish;
  for (const part of parts) {
    const u = new SpeechSynthesisUtterance(part.trim());
    if (voice) u.voice = voice;
    u.lang = voice?.lang ?? "en-GB";
    u.rate = 0.9;
    u.onend = () => {
      left -= 1;
      if (left === 0) finish();
    };
    u.onerror = finish;
    synth.speak(u);
  }
}
