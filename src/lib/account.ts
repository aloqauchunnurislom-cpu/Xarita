"use client";

import { LINE_COUNT } from "./lines";
import { cloudRpc } from "./cloud";
import { currentAuthUser, getAccessToken, signOutAccount } from "./auth";
import { userActions } from "./user-store";

/**
 * Keeps this browser's profile + survey + progress in step with the Google account's row in Supabase
 * (account_load / account_save, supabase/schema.sql). The whole snapshot is saved; the last saved copy is
 * remembered here, so we know whether this device or another one changed it:
 *   only the account changed → take it;  only this device → save;  both (or first sign-in here) → merge, then save.
 * Merging never loses a learned topic; "unlearning" a topic on two devices at once may bring it back — fine here.
 */

const STATE_KEY = "xarita:account-sync";

interface SyncState {
  user: string;
  /** updated_at of the account row as we last saw / saved it. */
  remoteAt: string;
  /** The snapshot (JSON) the account held at that moment. */
  base: string;
}

function loadState(user: string): SyncState | null {
  try {
    const s = JSON.parse(window.localStorage.getItem(STATE_KEY) ?? "null");
    return s && s.user === user && typeof s.remoteAt === "string" && typeof s.base === "string" ? s : null;
  } catch {
    return null;
  }
}

function saveState(s: SyncState | null) {
  try {
    if (s) window.localStorage.setItem(STATE_KEY, JSON.stringify(s));
    else window.localStorage.removeItem(STATE_KEY);
  } catch {
    // no storage: the next sync merges again, nothing is lost
  }
}

const snapshot = () => JSON.stringify(userActions.accountSnapshot());

interface Remote {
  data: unknown;
  updatedAt: string;
}

async function run(): Promise<void> {
  const user = currentAuthUser();
  if (!user) return;
  const token = await getAccessToken();
  if (!token) return;

  const remote = await cloudRpc<Remote | null>("account_load", {}, token);
  const st = loadState(user.id);

  // what the account holds, in this device's terms (null = unknown → save)
  let base: string | null = null;
  if (remote) {
    if (st && remote.updatedAt === st.remoteAt) base = st.base;
    else if (st && snapshot() === st.base) {
      userActions.adoptAccount(remote.data);
      base = snapshot();
    } else userActions.mergeAccount(remote.data);
  }

  // a signed-in learner always has a profile: the first one is made from the Google name
  if (!userActions.accountSnapshot().profile) {
    userActions.saveProfile({
      name: user.name || user.email.split("@")[0] || "—",
      avatar: Math.floor(Math.random() * LINE_COUNT),
      levelId: null,
      goalMinutes: 15,
    });
  }

  const json = snapshot();
  if (remote && json === base) {
    saveState({ user: user.id, remoteAt: remote.updatedAt, base });
    return;
  }
  const at = await cloudRpc<string>("account_save", { p: JSON.parse(json) }, token);
  if (typeof at === "string") saveState({ user: user.id, remoteAt: at, base: json });
}

let queue: Promise<void> = Promise.resolve();

/** Brings this device and the account in step (one run at a time). Errors are swallowed: it runs again later. */
export function syncAccount(): Promise<void> {
  queue = queue.then(run).catch(() => {});
  return queue;
}

/** "Chiqish" for an account: save what is left, sign out, and leave nothing of it on this device. */
export async function signOutOfAccount(): Promise<void> {
  await syncAccount();
  await signOutAccount();
  saveState(null);
  userActions.clearAll();
}
