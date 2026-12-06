"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { t } from "@/i18n";
import { mainMapHref, practiceHref } from "@/map/links";
import { useHydrated, useUserData } from "@/lib/user-store";
import { Avatar } from "@/components/ui/Avatar";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { Logo } from "./Logo";

const mainPracticeHref = practiceHref("english");
/** Pages of the practice section (2026-12-01): under /xarita/<subject>/ but they light up "Mashgʻulotlar", not the map. */
const PRACTICE_PAGE = /^\/xarita\/[^/]+\/(mashgulotlar|suhbat|idiomalar|tarjima|yozish|oqish|feellar|mavzular)(\/|$)/;

const NAV = [
  { href: "/", label: t.nav.home },
  { href: mainMapHref, label: t.nav.map },
  { href: mainPracticeHref, label: t.nav.practice },
  { href: "/level-check", label: t.nav.levelCheck },
  { href: "/yol-2027", label: t.nav.habits },
  { href: "/maslahatlar", label: t.nav.tips },
];

/**
 * Main menu of the public site, drawn as a short line: the menu items are stations and the
 * current page is marked by an ink segment with a station dot that slides from item to item.
 * Transparent over the home hero, solid once the page scrolls.
 * The learner's account is NOT part of the menu: one button leads to the separate panel (/profile).
 */
export function SiteHeader() {
  const pathname = usePathname();
  const { profile } = useUserData();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [marker, setMarker] = useState<{ x: number; w: number } | null>(null);
  const hydrated = useHydrated();
  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href === mainPracticeHref) return PRACTICE_PAGE.test(pathname);
    if (href === mainMapHref) return pathname.startsWith(href) && !PRACTICE_PAGE.test(pathname);
    return pathname.startsWith(href);
  };
  const activeIndex = NAV.findIndex((n) => isActive(n.href));
  const overHero = pathname === "/" && !scrolled && !open;

  // Slide the "current page" marker under the active item (re-measured on resize).
  useLayoutEffect(() => {
    const measure = () => {
      const li = listRef.current?.querySelectorAll("li")[activeIndex];
      setMarker(li ? { x: li.offsetLeft, w: li.offsetWidth } : null);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [activeIndex]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the menu after navigating, and on Escape (focus goes back to the button).
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  // Until browser storage is read, don't claim "logged out" (no "Kirish" flash). Keep the space.
  const account = !hydrated ? (
    <span aria-hidden="true" className="block h-9 w-24" />
  ) : profile ? (
    <Link
      href="/profile"
      aria-label={`${t.nav.account}: ${profile.name}`}
      className="flex items-center gap-2 rounded-full border border-rule-2 bg-card py-1 pl-1 pr-3.5 text-sm font-semibold text-ink transition-colors hover:border-ink"
    >
      <Avatar name={profile.name} index={profile.avatar} size="sm" />
      {t.nav.account}
    </Link>
  ) : (
    <Link href="/login" className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-paper transition-opacity hover:opacity-85">
      {t.nav.login}
    </Link>
  );

  return (
    <header
      ref={headerRef}
      data-over-hero={overHero || undefined}
      className={`site-header sticky top-0 z-40 border-b transition-[background-color,border-color] duration-300 ${
        overHero ? "border-transparent bg-transparent" : "border-rule bg-paper/90 backdrop-blur"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Logo />

        <div className="flex items-center gap-1.5 sm:gap-2">
          <nav aria-label={t.nav.label} className="relative hidden lg:block">
            {/* the rail every item sits on */}
            <span aria-hidden="true" className="absolute inset-x-2 -bottom-2 h-0.5 rounded-full bg-rule" />
            <ul ref={listRef} className="flex items-center text-sm font-medium">
              {NAV.map((n) => (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    aria-current={isActive(n.href) ? "page" : undefined}
                    className={`block px-3.5 py-2 transition-colors ${isActive(n.href) ? "font-semibold text-ink" : "text-ink-2 hover:text-ink"}`}
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
            {marker && (
                <span
                  aria-hidden="true"
                  className="nav-marker absolute -bottom-2 left-0 h-0.5"
                  style={{ transform: `translateX(${marker.x + 10}px)`, width: marker.w - 20 }}
                >
                  <span className="absolute inset-0 rounded-full bg-ink" />
                  <span className="absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-ink bg-paper" />
                </span>
              )}
          </nav>
          <ThemeToggle />
          {account}
          <button
            ref={buttonRef}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.nav.menuClose : t.nav.menuOpen}
            onClick={() => setOpen((o) => !o)}
            className="-mr-1 flex h-10 w-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-card-2 lg:hidden"
          >
            <svg aria-hidden="true" viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <path className="menu-bar" style={{ transform: open ? "translateY(4px) rotate(45deg)" : undefined }} d="M3.5 6h13" />
              <path className="menu-bar" style={{ opacity: open ? 0 : 1 }} d="M3.5 10h13" />
              <path className="menu-bar" style={{ transform: open ? "translateY(-4px) rotate(-45deg)" : undefined }} d="M3.5 14h13" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu: a vertical line, the items are its stations */}
      <div id="mobile-menu" data-open={open} inert={!open} className="mobile-menu lg:hidden">
        <div className="overflow-hidden">
          <nav aria-label={t.nav.label} className="relative border-t border-rule bg-paper">
            <span aria-hidden="true" className="menu-line absolute bottom-7 left-[2.125rem] top-7 w-1 -translate-x-1/2 rounded-full bg-ink" />
            <ul className="mx-auto max-w-6xl px-4 py-3">
              {NAV.map((n, i) => {
                const active = isActive(n.href);
                return (
                  <li key={n.href} className="menu-item relative" style={{ "--i": i } as React.CSSProperties}>
                    <Link
                      href={n.href}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setOpen(false)}
                      className={`flex items-center gap-4 rounded-xl px-3 py-3 text-base transition-colors hover:bg-card-2 ${active ? "font-bold text-ink" : "font-medium text-ink-2"}`}
                    >
                      <span
                        aria-hidden="true"
                        className={`relative z-10 block h-4 w-4 shrink-0 rounded-full border-[3px] border-ink ${active ? "bg-ink" : "bg-paper"}`}
                      />
                      {n.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}
