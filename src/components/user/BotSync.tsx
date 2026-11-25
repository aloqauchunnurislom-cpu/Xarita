"use client";

import { useEffect, useRef } from "react";
import { botApi, botConfigured, type BotSnapshot } from "@/lib/bot-api";
import { nextStep, routeProgress, type RouteLevel } from "@/lib/next-step";
import { deviceTimeZone, newLinkCode } from "@/lib/reminders";
import { currentStreak, userActions, useUserData, type UserData } from "@/lib/user-store";

export interface SyncSubject {
  id: string;
  title: string;
  levels: RouteLevel[];
}

function snapshot({ profile, progress, reminders }: UserData, subjects: SyncSubject[]): BotSnapshot | null {
  if (!profile || !reminders) return null;
  let last: string | null = null;
  for (const topics of Object.values(progress)) {
    for (const at of Object.values(topics)) if (!last || at > last) last = at;
  }
  return {
    v: 2,
    settings: { enabled: reminders.enabled, time: reminders.time, days: reminders.days, tz: reminders.tz },
    subjects: subjects.map((s) => {
      const done = progress[s.id] ?? {};
      const { learned, total } = routeProgress(s.levels, done);
      const next = nextStep(s.levels, done, profile.levelId);
      return { id: s.id, learned, total, next: next ? next.topic.id : null };
    }),
    lastLearnedAt: last,
    streak: currentStreak(progress),
    lang: "uz",
  };
}

/**
 * Keeps the Telegram bot up to date (mounted once in the root layout, renders nothing):
 * when this browser is linked, every change of the reminder settings or progress is sent
 * to the bot server (debounced, only when something changed). If the bot no longer knows
 * the link (the learner stopped the bot), the link is reset so it can be made again.
 */
export function BotSync({ subjects }: { subjects: SyncSubject[] }) {
  const data = useUserData();
  const sent = useRef<string | null>(null);
  const linked = data.reminders?.linked === true;
  const code = data.reminders?.linkCode;

  // A device that moved to another time zone sends reminders at the new local time.
  useEffect(() => {
    if (linked && data.reminders && data.reminders.tz !== deviceTimeZone()) userActions.setReminders({ tz: deviceTimeZone() });
  }, [linked, data.reminders]);

  useEffect(() => {
    if (!botConfigured || !linked || !code) return;
    const snap = snapshot(data, subjects);
    if (!snap) return;
    const json = JSON.stringify(snap);
    if (json === sent.current) return;
    const timer = setTimeout(async () => {
      try {
        const ok = await botApi.sync(code, snap);
        if (ok) sent.current = json;
        else userActions.setReminders({ linked: false, chatName: null, linkCode: newLinkCode() });
      } catch {
        // offline or the bot is down: try again on the next change or page load
      }
    }, 1500);
    return () => clearTimeout(timer);
  }, [data, subjects, linked, code]);

  return null;
}
