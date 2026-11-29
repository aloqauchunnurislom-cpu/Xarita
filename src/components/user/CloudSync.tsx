"use client";

import { useEffect } from "react";
import { useSession } from "@/lib/account";
import { cloudConfigured, cloudRpc, dropLearnerId, learnerId, type LearnerPayload } from "@/lib/cloud";
import { nextStep, routeProgress } from "@/lib/next-step";
import { currentStreak, useHydrated, useUserData, type UserData } from "@/lib/user-store";
import { learnedStations, mapProgressKey, stationKey } from "@/map/progress";
import type { SyncSubject } from "./BotSync";

/** A main map, slim: its stations in order with their line id. */
export interface SyncMap {
  id: string;
  nodes: { id: string; level: string }[];
}

function payload(id: string, { profile, progress, survey }: UserData, subjects: SyncSubject[], maps: SyncMap[]): LearnerPayload | null {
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
    subjects: [
      ...subjects.map((s) => {
        const done = progress[s.id] ?? {};
        const { learned, total } = routeProgress(s.levels, done);
        const next = nextStep(s.levels, done, profile.levelId);
        return { id: s.id, learned, total, next: next ? next.topic.id : null, nextLevel: next ? next.level.id : null };
      }),
      // the main map: "<subject>-xarita", station ids in lower case
      ...maps.map((m) => {
        const learned = learnedStations(progress, m.id, m.nodes.map((n) => n.id));
        const next = m.nodes.find((n) => !learned.has(n.id));
        return {
          id: mapProgressKey(m.id),
          learned: learned.size,
          total: m.nodes.length,
          next: next ? stationKey(next.id) : null,
          nextLevel: next ? next.level.toLowerCase() : null,
        };
      }),
    ],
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
export function CloudSync({ subjects, maps }: { subjects: SyncSubject[]; maps: SyncMap[] }) {
  const hydrated = useHydrated();
  const data = useUserData();
  const session = useSession();
  const accountId = session ? session.userId.replace(/-/g, "") : null;

  useEffect(() => {
    if (!cloudConfigured || !hydrated) return;

    // with an account the learner is counted once, by the account id, on every device; a browser id left from
    // a local profile is retired so the same person isn't counted twice
    if (accountId) {
      const old = learnerId(false);
      if (old) void cloudRpc("forget_learner", { p_id: old }).then(dropLearnerId, () => {});
    }

    if (!data.profile) {
      // signing out of an account keeps its statistics; only a local-only profile's row is removed
      if (accountId) return;
      const old = learnerId(false);
      if (!old) return;
      markSent(null);
      void cloudRpc("forget_learner", { p_id: old }).then(dropLearnerId, () => {});
      return;
    }

    const id = accountId ?? learnerId(true);
    if (!id) return;
    const body = payload(id, data, subjects, maps);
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
  }, [hydrated, data, subjects, maps, accountId]);

  return null;
}
