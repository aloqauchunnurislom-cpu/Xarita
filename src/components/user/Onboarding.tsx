"use client";

import { botConfigured, sendSurvey } from "@/lib/bot-api";
import { cloudConfigured } from "@/lib/cloud";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { t } from "@/i18n";
import { mainMapHref } from "@/map/links";
import { lineColor } from "@/lib/lines";
import { SURVEY_ORDER, SURVEY_QUESTIONS, type SurveyAnswers } from "@/lib/survey";
import { useHydrated, useUserData, userActions } from "@/lib/user-store";
import { LogoMark } from "@/components/layout/Logo";

/** Fired (on window) by "Javoblarni oʻzgartirish" in the account panel to open the survey again. */
export const OPEN_SURVEY_EVENT = "xarita:open-survey";
/** "Keyinroq" hides the envelope for this browser session only — it comes back next visit. */
const SNOOZE_KEY = "xarita:survey-later";
const LEVEL_INDEX: Record<string, number> = { a1: 0, a2: 1, b1: 2, b2: 3, c1: 4 };

type Draft = Partial<SurveyAnswers>;

/**
 * The welcome survey (user request 2026-11-23). Right after a profile is created — and on later visits
 * until it is answered — an envelope flies in from the corner, grows in the middle of the screen,
 * opens, and the letter inside becomes a card with three questions, one at a time.
 * Without motion the card is shown directly. Answers are saved with the profile (user-store).
 */
export function Onboarding() {
  const hydrated = useHydrated();
  const { profile, survey } = useUserData();
  const pathname = usePathname();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const uid = useId();
  const [open, setOpen] = useState(false);
  /** "envelope" plays the arrival; "questions" is the card; "thanks" the last screen. */
  const [phase, setPhase] = useState<"envelope" | "questions" | "thanks">("envelope");
  const [step, setStep] = useState(0);
  const [draft, setDraft] = useState<Draft>({});

  // Ask once a profile exists and the survey is not answered (not on the sign-up page itself).
  useEffect(() => {
    if (!hydrated || !profile || survey || pathname.startsWith("/login")) return;
    let snoozed = false;
    try {
      snoozed = sessionStorage.getItem(SNOOZE_KEY) === "1";
    } catch {
      // storage blocked: ask anyway
    }
    if (snoozed) return;
    setPhase("envelope");
    setStep(0);
    setDraft({});
    setOpen(true);
  }, [hydrated, profile, survey, pathname]);

  // Re-open on request (account panel), with the current answers filled in; no envelope then.
  useEffect(() => {
    const reopen = () => {
      setDraft(survey?.answers ?? {});
      setStep(0);
      setPhase("questions");
      setOpen(true);
    };
    window.addEventListener(OPEN_SURVEY_EVENT, reopen);
    return () => window.removeEventListener(OPEN_SURVEY_EVENT, reopen);
  }, [survey]);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  // The envelope's arrival takes ~2.3 s; without motion (or JS timers late) go straight to the card.
  useEffect(() => {
    if (!open || phase !== "envelope") return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = setTimeout(() => setPhase("questions"), reduce ? 0 : 2300);
    return () => clearTimeout(timer);
  }, [open, phase]);

  function later() {
    try {
      sessionStorage.setItem(SNOOZE_KEY, "1");
    } catch {
      // not saved: it will simply be asked again
    }
    setOpen(false);
  }

  function finish() {
    if (!SURVEY_ORDER.every((q) => draft[q])) return;
    userActions.saveSurvey(draft as SurveyAnswers);
    sendSurvey(draft as SurveyAnswers);
    setPhase("thanks");
  }

  if (!hydrated || !profile) return null;
  const q = SURVEY_ORDER[step];
  const question = t.survey.questions[q];
  const chosen = draft[q];
  const last = step === SURVEY_ORDER.length - 1;
  const startLevel = draft.selfLevel && draft.selfLevel !== "unsure" ? draft.selfLevel : "a1";
  const startColor = lineColor(LEVEL_INDEX[startLevel] ?? 0);

  return (
    <dialog
      ref={dialogRef}
      aria-label={t.survey.dialogLabel}
      className="survey-dialog"
      onCancel={(e) => {
        // Esc = "later"
        e.preventDefault();
        later();
      }}
    >
      <div className="survey-stage" data-phase={phase}>
        {/* the envelope (decorative; plays once, then leaves) */}
        {phase === "envelope" && (
          <div aria-hidden="true" className="env">
            <div className="env-back" />
            <div className="env-letter">
              <span className="env-letter-line" style={{ background: lineColor(0).base }} />
              <span className="env-letter-line w-2/3 bg-rule-2" />
              <span className="env-letter-line w-1/2 bg-rule-2" />
            </div>
            <div className="env-front" />
            <div className="env-flap" />
            <div className="env-stamp">
              <LogoMark className="h-7 w-7" />
            </div>
            <p className="env-to">{t.survey.envelopeLabel}</p>
          </div>
        )}

        {/* the letter, opened: a card with the questions */}
        {phase !== "envelope" && (
          <div className="survey-card relative w-[min(36rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-rule bg-card shadow-[var(--shadow-2)]">
            <div aria-hidden="true" className="flex h-1.5">
              {[0, 1, 2, 3, 4].map((i) => (
                <span key={i} className="flex-1" style={{ background: lineColor(i).base }} />
              ))}
            </div>

            {phase === "questions" ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!chosen) return;
                  if (last) finish();
                  else setStep(step + 1);
                }}
                className="p-5 sm:p-7"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-ink-3">{t.survey.stamp}</p>
                    <h2 className="mt-1 text-xl font-extrabold tracking-tight text-ink sm:text-2xl">{t.survey.hello(profile.name.split(" ")[0])}</h2>
                    {step === 0 && (
                      <p className="mt-1 text-sm text-ink-2">
                        {t.survey.intro}
                        {cloudConfigured ? ` ${t.survey.cloudNote}` : botConfigured && ` ${t.survey.anonNote}`}
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={later}
                    title={t.survey.laterHint}
                    className="shrink-0 rounded-full px-3 py-1.5 text-sm font-medium text-ink-3 transition-colors hover:bg-card-2 hover:text-ink"
                  >
                    {t.survey.later}
                  </button>
                </div>

                {/* progress: the three questions are stations on a short line */}
                <ol aria-label={t.survey.stepOf(step + 1, SURVEY_ORDER.length)} className="relative mt-5 flex items-center justify-between">
                  <span aria-hidden="true" className="absolute inset-x-2 top-1/2 h-1 -translate-y-1/2 rounded-full bg-rule" />
                  <span
                    aria-hidden="true"
                    className="survey-progress absolute left-2 top-1/2 h-1 -translate-y-1/2 rounded-full bg-ink"
                    style={{ width: `calc((100% - 1rem) * ${step / SURVEY_ORDER.length})` }}
                  />
                  {[...SURVEY_ORDER, "end"].map((key, i) => (
                    <li key={key} className="relative">
                      <span
                        aria-hidden="true"
                        className={`block rounded-full border-[3px] border-ink transition-colors ${
                          key === "end" ? "h-3 w-6 rounded-sm" : "h-4 w-4"
                        } ${i < step ? "bg-ink" : i === step ? "here-pulse bg-card" : "bg-card"}`}
                      />
                    </li>
                  ))}
                </ol>

                <fieldset key={q} className="survey-question mt-6">
                  <legend className="text-lg font-bold leading-snug text-ink">
                    <span className="sr-only">{t.survey.stepOf(step + 1, SURVEY_ORDER.length)}: </span>
                    {question.title}
                  </legend>
                  <div className="mt-4 grid gap-2">
                    {SURVEY_QUESTIONS[q].map((id, i) => {
                      const opt = (question.options as Record<string, { label: string; hint: string }>)[id];
                      const selected = chosen === id;
                      const levelColor = q === "selfLevel" && id !== "unsure" ? lineColor(LEVEL_INDEX[id] ?? 0) : null;
                      return (
                        <label key={id} className="survey-option cursor-pointer" style={{ "--i": i } as React.CSSProperties}>
                          <input
                            type="radio"
                            name={`${uid}-${q}`}
                            value={id}
                            checked={selected}
                            onChange={() => setDraft((d) => ({ ...d, [q]: id }))}
                            className="peer sr-only"
                          />
                          <span
                            className={`flex items-center gap-3 rounded-xl border px-4 py-3 transition-colors peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--focus)] ${
                              selected ? "border-ink bg-card-2" : "border-rule-2 hover:border-ink"
                            }`}
                          >
                            <span
                              aria-hidden="true"
                              className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-[3px] ${selected ? "border-ink" : "border-rule-2"}`}
                            >
                              {selected && <span className="h-2 w-2 rounded-full bg-ink" />}
                            </span>
                            {levelColor && (
                              <span aria-hidden="true" className="h-3 w-3 shrink-0 rounded-full" style={{ background: levelColor.base }} />
                            )}
                            <span className="min-w-0">
                              <span className="block font-semibold text-ink">{opt.label}</span>
                              {opt.hint && <span className="block text-sm text-ink-3">{opt.hint}</span>}
                            </span>
                          </span>
                        </label>
                      );
                    })}
                  </div>
                  {q === "selfLevel" && <p className="mt-3 text-sm text-ink-3">{t.survey.levelNote}</p>}
                </fieldset>

                <div className="mt-6 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setStep(step - 1)}
                    disabled={step === 0}
                    className="rounded-full border border-rule-2 px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-ink disabled:invisible"
                  >
                    ← {t.survey.back}
                  </button>
                  <span className="tabular text-sm text-ink-3">
                    {step + 1} / {SURVEY_ORDER.length}
                  </span>
                  <button
                    type="submit"
                    disabled={!chosen}
                    className="rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-paper transition-opacity hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    {last ? t.survey.finish : t.survey.next} →
                  </button>
                </div>
              </form>
            ) : (
              <div className="survey-thanks p-6 text-center sm:p-8">
                {/* three stations, all reached */}
                <div aria-hidden="true" className="relative mx-auto flex w-48 items-center justify-between">
                  <span className="absolute inset-x-1 top-1/2 h-1.5 -translate-y-1/2 rounded-full" style={{ background: startColor.base }} />
                  {[0, 1, 2].map((i) => (
                    <span key={i} className="station-in relative h-5 w-5 rounded-full border-4" style={{ borderColor: startColor.base, background: "var(--card)", "--d": `${i * 120}ms` } as React.CSSProperties} />
                  ))}
                  <span className="station-in relative h-8 w-2.5 rounded-full bg-ink" style={{ "--d": "360ms" } as React.CSSProperties} />
                </div>
                <h2 className="mt-6 text-2xl font-extrabold tracking-tight text-ink">{t.survey.thanksTitle}</h2>
                <p className="mx-auto mt-2 max-w-sm text-ink-2">{t.survey.thanksText}</p>
                <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-card-2 px-3 py-1.5 text-sm font-semibold text-ink">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-extrabold" style={{ background: startColor.base, color: startColor.fg }}>
                    {startLevel.toUpperCase()}
                  </span>
                  {t.survey.startHere(startLevel.toUpperCase())}
                </p>
                <div className="mt-7 flex flex-wrap justify-center gap-3">
                  <Link
                    href={mainMapHref}
                    onClick={() => setOpen(false)}
                    className="rounded-full bg-ink px-6 py-3 font-semibold text-paper transition-opacity hover:opacity-85"
                  >
                    {t.survey.openMap} →
                  </Link>
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="rounded-full border border-rule-2 px-6 py-3 font-semibold text-ink transition-colors hover:border-ink"
                  >
                    {t.survey.close}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </dialog>
  );
}
