"use client";

import { useCallback, useEffect, useId, useState } from "react";
import { t } from "@/i18n";
import { botApi, botConfigured, botStartLink } from "@/lib/bot-api";
import { DEFAULT_TIME, WEEKDAYS, confirmCode, defaultReminders, deviceTimeZone, isTime, newLinkCode, type Weekday } from "@/lib/reminders";
import { userActions, useUserData } from "@/lib/user-store";

const btn = "rounded-full border border-rule-2 px-4 py-2 text-sm font-semibold text-ink transition-colors hover:border-ink disabled:cursor-not-allowed disabled:opacity-50";
const btnPrimary = "inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-paper transition-opacity hover:opacity-85";
const POLL_MS = 3000;
const POLL_MAX = 60; // ~3 minutes

type Note = { ok: boolean; text: string } | null;

/**
 * Account panel → Telegram reminders: pick a time and the days, link the bot, test it.
 * Linking: the site makes a secret code, opens t.me/<bot>?start=<code>, and asks the bot
 * server until it reports the learner pressed Start (docs/telegram-bot.md).
 * Settings live in the store; <BotSync> sends them to the bot whenever they change.
 */
export function ReminderCard() {
  const { reminders: r } = useUserData();
  const [waiting, setWaiting] = useState(false);
  const [busy, setBusy] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [note, setNote] = useState<Note>(null);
  const [shownCode, setShownCode] = useState("");
  const timeId = useId();

  const time = r?.time ?? DEFAULT_TIME;
  const days: Weekday[] = r?.days ?? [...WEEKDAYS];
  const linked = r?.linked === true;

  /** Ask the bot whether the link is made; true when it is. */
  const check = useCallback(async (code: string, quiet: boolean) => {
    try {
      const s = await botApi.status(code);
      if (s.linked) {
        userActions.setReminders({ linked: true, chatName: s.chatName });
        setWaiting(false);
        setNote(null);
        return true;
      }
      if (!quiet) setNote({ ok: false, text: t.reminders.notYet });
    } catch {
      if (!quiet) setNote({ ok: false, text: t.reminders.error });
    }
    return false;
  }, []);

  // While waiting for "Start": ask every few seconds (only while the page is visible) and when the learner comes back.
  useEffect(() => {
    if (!waiting || !r || r.linked) return;
    const code = r.linkCode;
    let tries = 0;
    const tick = () => {
      if (document.visibilityState !== "visible") return;
      if (++tries > POLL_MAX) setWaiting(false);
      else void check(code, true);
    };
    const id = window.setInterval(tick, POLL_MS);
    window.addEventListener("focus", tick);
    return () => {
      window.clearInterval(id);
      window.removeEventListener("focus", tick);
    };
  }, [waiting, r, check]);

  if (!botConfigured) {
    return (
      <section aria-labelledby="reminders-title" className="rounded-2xl border border-rule bg-card p-5 sm:p-6">
        <h2 id="reminders-title" className="font-bold text-ink">
          {t.reminders.title}
        </h2>
        <p className="mt-1 text-sm text-ink-3">{t.reminders.soon}</p>
      </section>
    );
  }

  function connect() {
    const code = r?.linkCode ?? defaultReminders().linkCode;
    userActions.setReminders({ linkCode: code, tz: deviceTimeZone() });
    window.open(botStartLink(code), "_blank", "noopener,noreferrer");
    setNote(null);
    setWaiting(true);
    void confirmCode(code).then(setShownCode);
  }

  async function sendTest() {
    if (!r) return;
    setBusy(true);
    try {
      const ok = await botApi.test(r.linkCode);
      setNote(ok ? { ok: true, text: t.reminders.testSent } : { ok: false, text: t.reminders.error });
    } catch {
      setNote({ ok: false, text: t.reminders.error });
    }
    setBusy(false);
  }

  async function unlink() {
    if (!r) return;
    setBusy(true);
    try {
      await botApi.unlink(r.linkCode);
      // keep the chosen time and days; a fresh code for the next link
      userActions.setReminders({ linked: false, chatName: null, linkCode: newLinkCode() });
      setNote(null);
    } catch {
      setNote({ ok: false, text: t.reminders.error });
    }
    setBusy(false);
    setConfirm(false);
  }

  const toggleDay = (d: Weekday) =>
    userActions.setReminders({ days: days.includes(d) ? days.filter((x) => x !== d) : [...days, d].sort((a, b) => a - b) });

  return (
    <section aria-labelledby="reminders-title" className="rounded-2xl border border-rule bg-card p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <h2 id="reminders-title" className="font-bold text-ink">
            {t.reminders.title}
          </h2>
          <p className="mt-1 max-w-xl text-sm text-ink-3">{t.reminders.text}</p>
        </div>
        {linked && (
          <p className="inline-flex items-center gap-2 rounded-full bg-ok-soft px-3 py-1 text-sm font-semibold text-ok">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-ok" />
            {t.reminders.linked(r?.chatName ?? null)}
          </p>
        )}
      </div>

      {/* When */}
      <div className="mt-5 flex flex-wrap items-end gap-x-8 gap-y-4">
        <div>
          <label htmlFor={timeId} className="block text-sm font-semibold text-ink">
            {t.reminders.time}
          </label>
          <input
            id={timeId}
            type="time"
            step={60}
            value={time}
            onChange={(e) => isTime(e.target.value) && userActions.setReminders({ time: e.target.value })}
            className="mt-1.5 rounded-xl border border-rule-2 bg-paper px-3 py-2 text-ink tabular"
          />
        </div>
        <fieldset>
          <legend className="text-sm font-semibold text-ink">{t.reminders.days}</legend>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {WEEKDAYS.map((d, i) => {
              const on = days.includes(d);
              return (
                <button
                  key={d}
                  type="button"
                  aria-pressed={on}
                  aria-label={t.reminders.dayLong[i]}
                  onClick={() => toggleDay(d)}
                  className={`h-9 w-9 rounded-full border text-sm font-semibold transition-colors sm:h-10 sm:w-10 ${on ? "border-ink bg-ink text-paper" : "border-rule-2 text-ink-2 hover:border-ink"}`}
                >
                  {t.reminders.dayShort[i]}
                </button>
              );
            })}
          </div>
        </fieldset>
      </div>
      <p className="mt-2 text-xs text-ink-3">
        {days.length === 7 ? `${t.reminders.everyDay} · ` : ""}
        {t.reminders.tz(r?.tz ?? deviceTimeZone())}
      </p>
      {days.length === 0 && <p className="mt-2 text-sm text-danger">{t.reminders.noDays}</p>}

      {/* Link / manage */}
      <div className="mt-5 border-t border-rule pt-5">
        {linked ? (
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              role="switch"
              aria-checked={r?.enabled ?? true}
              onClick={() => userActions.setReminders({ enabled: !(r?.enabled ?? true) })}
              className="inline-flex items-center gap-3 rounded-full py-1 pr-2 text-sm font-semibold text-ink"
            >
              <span aria-hidden="true" className={`relative h-6 w-11 rounded-full transition-colors ${r?.enabled ? "bg-ok" : "bg-rule-2"}`}>
                <span className={`absolute top-1 h-4 w-4 rounded-full bg-card shadow-[var(--shadow-1)] ${r?.enabled ? "left-6" : "left-1"}`} />
              </span>
              {t.reminders.enabled}
            </button>
            <span className="flex-1" />
            <button type="button" onClick={sendTest} disabled={busy || !r?.enabled} className={btn}>
              {t.reminders.test}
            </button>
            {confirm ? (
              <>
                <button
                  type="button"
                  onClick={unlink}
                  disabled={busy}
                  className="rounded-full bg-danger px-4 py-2 text-sm font-semibold text-paper transition-opacity hover:opacity-85"
                >
                  {t.reminders.unlinkConfirm}
                </button>
                <button type="button" onClick={() => setConfirm(false)} className={btn}>
                  {t.auth.cancel}
                </button>
              </>
            ) : (
              <button type="button" onClick={() => setConfirm(true)} className="rounded-full px-3 py-2 text-sm text-ink-2 hover:text-danger">
                {t.reminders.unlink}
              </button>
            )}
          </div>
        ) : (
          <div className="flex flex-col items-start gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <button type="button" onClick={connect} className={btnPrimary}>
                {t.reminders.connect} <span aria-hidden="true">↗</span>
              </button>
              {waiting && r && (
                <button type="button" onClick={() => void check(r.linkCode, false)} className={btn}>
                  {t.reminders.check}
                </button>
              )}
            </div>
            <p className="text-sm text-ink-3">{waiting ? t.reminders.waiting : t.reminders.connectHint}</p>
            {waiting && shownCode && <p className="rounded-xl bg-card-2 px-3 py-2 text-sm text-ink">{t.reminders.confirmCode(shownCode)}</p>}
          </div>
        )}
        <p role="status" className={`mt-2 min-h-5 text-sm ${note?.ok ? "text-ok" : "text-danger"}`}>
          {note?.text}
        </p>
        <p className="text-xs text-ink-3">{t.reminders.privacy}</p>
      </div>
    </section>
  );
}
