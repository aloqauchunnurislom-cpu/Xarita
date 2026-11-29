"use client";

import { useEffect } from "react";
import { cloudConfigured, cloudRpc, dropLearnerId, learnerId, type LearnerPayload } from "@/lib/cloud";
import { nextStep, routeProgress } from "@/lib/next-step";
import { currentStreak, useHydrated, useUserData, type UserData } from "@/lib/user-store";
import type { SyncSubject } from "./BotSync";

function payload(id: string, { profile, progress, survey }: UserData, subjects: SyncSubject[]): LearnerPayload | null {
  if (!profile) return null;
  let last: string | null = null;
  for (const topics of Object.values(progress)) {
    for (const at of Object.values(topics)) if (!last || at > last) last = at;
  }
  return {
    id,
    name: profile.name.trim().slice(0, 64) || "—",
    avatar: profile.avatar,
    levelId: profile.levelId,
    survey: survey ? { ...survey.answers } : null,
    surveyAt: survey?.answeredAt ?? null,
    subjects: subjects.map((s) => {
      const done = progress[s.id] ?? {};
      const { learned, total } = routeProgress(s.levels, done);
      const next = nextStep(s.levels, done, profile.levelId);
      return { id: s.id, learned, total, next: next ? next.topic.id : null, nextLevel: next ? next.level.id : null };
    }),
    streak: currentStreak(progress),
    lastLearnedAt: last,
    profileCreatedAt: profile.createdAt,
  };
}

const today = () => new Date().toISOString().slice(0, 10);

// what was last sent, kept for the tab's session so full page loads don't send the same data again
const SENT_KEY = "xarita:cloud-sent";
const lastSent = (): string | null => {
  try {
    return window.sessionStorage.getItem(SENT_KEY);
  } catch {
    return null;
  }
};
const markSent = (key: string | null) => {
  try {
    if (key) window.sessionStorage.setItem(SENT_KEY, key);
    else window.sessionStorage.removeItem(SENT_KEY);
  } catch {
    // no storage: send again next time
  }
};

/**
 * Sends the learner's profile summary to the author's statistics (Supabase, lib/cloud.ts). Mounted once in the
 * root layout, renders nothing. Sends when something changed, and at least once a day a learner visits
 * (so "last seen" stays true). When the profile is removed ("Chiqish"), the row is deleted too.
 */
export function CloudSync({ subjects }: { subjects: SyncSubject[] }) {
  const hydrated = useHydrated();
  const data = useUserData();

  useEffect(() => {
    if (!cloudConfigured || !hydrated) return;

    if (!data.profile) {
      const old = learnerId(false);
      if (!old) return;
      markSent(null);
      void cloudRpc("forget_learner", { p_id: old }).then(dropLearnerId, () => {});
      return;
    }

    const id = learnerId(true);
    if (!id) return;
    const body = payload(id, data, subjects);
    if (!body) return;
    const key = `${today()}|${JSON.stringify(body)}`;
    if (key === lastSent()) return;
    const timer = setTimeout(async () => {
      try {
        await cloudRpc("sync_learner", { p: body });
        markSent(key);
      } catch {
        // offline or rejected: try again on the next change or page load
      }
    }, 2000);
    return () => clearTimeout(timer);
  }, [hydrated, data, subjects]);

  return null;
}
