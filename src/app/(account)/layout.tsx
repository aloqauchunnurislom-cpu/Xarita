import { AccountHeader } from "@/components/layout/AccountHeader";

/**
 * The learner's own space (user decision, 2026-11-23): a plain panel, separate from the
 * public site — no main menu, no footer, no decorative motion. Only "back to the site" and the map.
 */
export default function AccountLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <AccountHeader />
      <main id="main" className="flex-1">
        {children}
      </main>
    </>
  );
}
