import Link from "next/link";
import { t } from "@/i18n";
import { mainMapHref } from "@/map/links";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { Logo } from "./Logo";

/** Top bar of the account panel: the logo, "Kabinet", and the two ways out (site, map). */
export function AccountHeader() {
  return (
    <header className="border-b border-rule bg-card">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-3 px-4 sm:px-6">
        <Logo suffix={t.account.title} href="/profile" compact />
        <nav aria-label={t.account.title} className="flex items-center gap-0.5 text-sm font-medium sm:gap-1">
          <ThemeToggle />
          <Link href={mainMapHref} className="whitespace-nowrap rounded-full px-2.5 py-2 text-ink-2 transition-colors hover:bg-card-2 hover:text-ink sm:px-3">
            {t.account.openMap}
          </Link>
          <Link href="/resources" className="rounded-full px-2.5 py-2 text-ink-2 transition-colors hover:bg-card-2 hover:text-ink sm:px-3">
            {t.account.resources}
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-rule-2 px-3.5 py-2 text-ink transition-colors hover:border-ink"
          >
            <span aria-hidden="true">←</span>
            <span className="hidden min-[700px]:inline">{t.account.backToSite}</span>
            <span className="sr-only min-[700px]:hidden">{t.account.backToSite}</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
