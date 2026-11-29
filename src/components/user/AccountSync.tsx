"use client";

import { useEffect, useRef } from "react";
import { accountData, useSession } from "@/lib/account";
import { userActions, useHydrated, useUserData } from "@/lib/user-store";

const PULL_EVERY_MS = 30_000;

/**
 * Keeps this device and the learner's account in step (mounted once in the root layout, renders nothing):
 * after sign-in (and on every visit) the account's data is merged in, then the merged result is saved back;
 * later changes are saved after a short pause; coming back to the tab pulls what other devices saved.
 */
export function AccountSync() {
  const session = useSession();
  const hydrated = useHydrated();
  const data = useUserData();
  const ready = useRef<string | null>(null); // user id whose first pull is done
  const pushed = useRef<string>("");
  const lastPull = useRef(0);
  const userId = session?.userId ?? null;

  // first pull for this account on this page load
  useEffect(() => {
    if (!hydrated || !userId || ready.current === userId) return;
    let live = true;
    (async () => {
      const remote = await accountData.pull();
      if (!live || remote === null) return; // offline: try again on the next load
      userActions.adopt(remote);
      lastPull.current = Date.now();
      const merged = JSON.stringify(userActions.accountData());
      if (await accountData.push(JSON.parse(merged))) pushed.current = merged;
      ready.current = userId;
    })();
    return () => {
      live = false;
    };
  }, [hydrated, userId]);

  // save changes
  useEffect(() => {
    if (!userId || ready.current !== userId) return;
    const json = JSON.stringify({ profile: data.profile, survey: data.survey, progress: data.progress });
    if (json === pushed.current) return;
    const timer = setTimeout(async () => {
      if (await accountData.push(JSON.parse(json))) pushed.current = json;
    }, 1500);
    return () => clearTimeout(timer);
  }, [data, userId]);

  // other devices: pull again when the learner comes back to this tab
  useEffect(() => {
    if (!userId) return;
    const onVisible = async () => {
      if (document.visibilityState !== "visible" || ready.current !== userId || Date.now() - lastPull.current < PULL_EVERY_MS) return;
      lastPull.current = Date.now();
      const remote = await accountData.pull();
      if (remote !== null) userActions.adopt(remote);
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => document.removeEventListener("visibilitychange", onVisible);
  }, [userId]);

  return null;
}
