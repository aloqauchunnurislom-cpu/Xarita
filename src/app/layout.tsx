import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { htmlLang, t } from "@/i18n";
import { site } from "@/lib/site";
import { themeScript } from "@/lib/theme";
import { Onboarding } from "@/components/user/Onboarding";
import { BotSync } from "@/components/user/BotSync";
import { CloudSync } from "@/components/user/CloudSync";
import { AccountSync } from "@/components/user/AccountSync";
import { routeLevels, subjects } from "@/content";
import { getMap } from "@/map/load";
import { mapSubjects } from "@/map/registry";

/**
 * Sofia Sans (OFL, src/app/fonts/OFL.txt) — self-hosted, no Google Fonts. The files carry the Uzbek ʻ (U+02BB)
 * and ʼ (U+02BC); arrows fall back to the system font. Semi Condensed is for station names on the map.
 */
const sofia = localFont({
  src: [
    { path: "./fonts/sofia-sans.woff2", style: "normal", weight: "1 1000" },
    { path: "./fonts/sofia-sans-italic.woff2", style: "italic", weight: "1 1000" },
  ],
  variable: "--font-sofia",
  display: "swap",
  fallback: ["system-ui", "Segoe UI", "Roboto", "Arial", "sans-serif"],
});
const station = localFont({
  src: "./fonts/sofia-sans-semi-condensed.woff2",
  weight: "1 1000",
  variable: "--font-station-face",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: t.site.name, template: `%s — ${t.site.name}` },
  description: t.site.metaDescription,
  applicationName: t.site.name,
  authors: [{ name: site.author }],
  // the image itself comes from app/opengraph-image.tsx (drawn with next/og)
  openGraph: { type: "website", siteName: t.site.name, locale: "uz_UZ" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f5f1" },
    { media: "(prefers-color-scheme: dark)", color: "#111317" },
  ],
};

/**
 * The bare document. Two route groups give it a frame:
 *   (site)    — public pages with the main menu and footer;
 *   (account) — the learner's own space (profile, login): a simple panel, no main menu.
 */
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const syncSubjects = subjects.map((s) => ({ id: s.id, title: s.title, levels: routeLevels(s) }));
  const syncMaps = mapSubjects.flatMap((m) => {
    const g = getMap(m.id);
    return g ? [{ id: m.id, nodes: g.levels.flatMap((l) => l.nodeIds.map((id) => ({ id, level: l.id }))) }] : [];
  });
  return (
    // suppressHydrationWarning: the inline script adds the `js` class and the saved theme before React hydrates.
    <html lang={htmlLang} data-scroll-behavior="smooth" className={`${sofia.variable} ${station.variable}`} suppressHydrationWarning>
      <head>
        {/* Hidden "before" states of entrances apply only when JavaScript runs (see globals.css). */}
        <script dangerouslySetInnerHTML={{ __html: `document.documentElement.classList.add('js');${themeScript}` }} />
      </head>
      <body className="flex min-h-dvh flex-col antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
        >
          {t.site.skipToContent}
        </a>
        {children}
        {/* the welcome envelope, once a profile exists and the survey is unanswered */}
        <Onboarding />
        {/* sends reminder settings + a progress summary to the Telegram bot, once linked */}
        <BotSync subjects={syncSubjects} />
        {/* sends profile, survey and progress summary to the author's statistics (Supabase), when configured */}
        <CloudSync subjects={syncSubjects} maps={syncMaps} />
        {/* login + password accounts: keeps this device and the account in step */}
        <AccountSync />
      </body>
    </html>
  );
}
