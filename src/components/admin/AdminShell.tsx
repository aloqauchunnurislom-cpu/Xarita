"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { t } from "@/i18n";
import { LogoMark } from "@/components/layout/Logo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { useHydrated } from "@/lib/user-store";
import { adminLogin, localEditing, useAdminSession } from "@/lib/admin-api";
import { AdminLogin } from "./AdminLogin";

const NAV = [
  { href: "/admin", key: "dashboard" },
  { href: "/admin/content", key: "content" },
  { href: "/admin/site", key: "site" },
  { href: "/admin/users", key: "users" },
  { href: "/admin/bot", key: "bot" },
] as const;

/**
 * Frame of the admin panel: its own header and section menu (separate from the site and the account).
 * Who may see what is decided by the servers, not here:
 *   - local editors work only in `npm run dev` on this computer (the local API checks it);
 *   - users / bot data come from the bot server only with a Telegram-approved admin session.
 * On the deployed site (no local editing) the whole panel asks for the Telegram sign-in first.
 */
export function AdminShell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const hydrated = useHydrated();
  const session = useAdminSession();
  const locked = hydrated && !localEditing && !session;

  return (
    <>
      <header className="border-b border-rule bg-card">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
          <Link href="/admin" className="flex items-center gap-2 text-ink">
            <LogoMark className="h-6 w-6" />
            <span className="font-extrabold tracking-[0.14em]">XARITA</span>
            <span className="hidden rounded-full bg-ink px-2 py-0.5 text-xs font-bold text-paper min-[400px]:inline">{t.admin.title}</span>
          </Link>
          <div className="flex items-center gap-1 text-sm">
            {localEditing && (
              <span title={t.admin.localBadgeHint} className="hidden rounded-full bg-warn-soft px-2.5 py-1 text-xs font-semibold text-warn-ink sm:inline">
                {t.admin.localBadge}
              </span>
            )}
            {session && (
              <>
                <span className="hidden px-2 text-ink-2 md:inline">{t.admin.signedInAs(session.name)}</span>
                <button type="button" onClick={() => void adminLogin.logout()} className="whitespace-nowrap rounded-full px-2.5 py-1.5 text-ink-2 hover:bg-card-2 hover:text-ink">
                  {t.admin.signOut}
                </button>
              </>
            )}
            <ThemeToggle />
            <Link href="/" className="whitespace-nowrap rounded-full border border-rule-2 px-3 py-1.5 text-ink transition-colors hover:border-ink">
              <span aria-hidden="true">←</span>
              <span className="hidden sm:inline"> {t.admin.backToSite}</span>
              <span className="sr-only sm:hidden">{t.admin.backToSite}</span>
            </Link>
          </div>
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col md:flex-row">
        {!locked && (
          <nav aria-label={t.admin.navLabel} className="relative shrink-0 overflow-x-auto border-b border-rule md:w-52 md:border-b-0 md:border-r md:py-6">
            <ul className="flex gap-1 px-4 py-2 md:flex-col md:px-3 md:py-0">
              {NAV.map((item) => {
                const active = item.href === "/admin" ? path === "/admin" : path.startsWith(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`block whitespace-nowrap rounded-xl px-3 py-2 text-sm font-medium transition-colors ${active ? "bg-ink text-paper" : "text-ink-2 hover:bg-card-2 hover:text-ink"}`}
                    >
                      {t.admin.nav[item.key]}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        )}
        <main id="main" className="min-w-0 flex-1 px-4 py-6 sm:px-6 md:py-8">
          {!hydrated ? <div className="min-h-[50vh]" aria-busy="true" /> : locked ? <AdminLogin /> : children}
        </main>
      </div>
    </>
  );
}
