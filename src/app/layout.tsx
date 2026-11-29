import type { Metadata, Viewport } from "next";
import "./globals.css";
import { htmlLang, t } from "@/i18n";
import { site } from "@/lib/site";
import { themeScript } from "@/lib/theme";
import { Onboarding } from "@/components/user/Onboarding";
import { BotSync } from "@/components/user/BotSync";
import { CloudSync } from "@/components/user/CloudSync";
import { routeLevels, subjects } from "@/content";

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
  return (
    // suppressHydrationWarning: the inline script adds the `js` class and the saved theme before React hydrates.
    <html lang={htmlLang} data-scroll-behavior="smooth" suppressHydrationWarning>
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
        <CloudSync subjects={syncSubjects} />
      </body>
    </html>
  );
}
