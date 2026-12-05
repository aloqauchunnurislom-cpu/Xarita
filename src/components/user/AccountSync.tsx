"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { CALLBACK_PATH, useAuthUser } from "@/lib/auth";
import { syncAccount } from "@/lib/account";
import { useHydrated, useUserData } from "@/lib/user-store";

/**
 * Root layout: keeps the Google account (if signed in) in step with this browser — once on load, when the tab
 * comes back into view (another device may have saved), and shortly after every change. Renders nothing.
 */
export function AccountSync() {
  const hydrated = useHydrated();
  const user = useAuthUser();
  const data = useUserData();
  const pathname = usePathname();
  const first = useRef(true);

  // the callback page runs its own first sync
  const active = hydrated && !!user && pathname !== CALLBACK_PATH;

  useEffect(() => {
    if (!active) return;
    void syncAccount();
    let last = Date.now();
    const onVisible = () => {
      if (document.visibilityState === "visible" && Date.now() - last > 30_000) {
        last = Date.now();
        void syncAccount();
      }
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => document.removeEventListener("visibilitychange", onVisible);
  }, [active, user?.id]);

  useEffect(() => {
    if (!active) return;
    if (first.current) {
      first.current = false;
      return;
    }
    const timer = setTimeout(() => void syncAccount(), 1500);
    return () => clearTimeout(timer);
  }, [active, data]);

  return null;
}
