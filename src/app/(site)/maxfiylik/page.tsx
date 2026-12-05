import type { Metadata } from "next";
import { t } from "@/i18n";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: t.privacy.title, description: t.privacy.intro };

/** Privacy policy (2026-12-05): required by Google sign-in (OAuth consent screen → Branding). */
export default function PrivacyPage() {
  const p = t.privacy;
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <header>
        <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{p.title}</h1>
        <p lang="en" className="mt-1 text-lg italic text-ink-3">
          {p.titleEn}
        </p>
        <p className="mt-2 text-sm text-ink-3">{p.updated}</p>
        <p className="mt-5 text-ink-2">{p.intro}</p>
      </header>

      {p.sections.map((s) => (
        <section key={s.title} className="mt-9">
          <h2 className="text-xl font-bold text-ink">{s.title}</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-ink-2">
            {s.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      ))}

      <p className="mt-10 border-t border-rule pt-6 text-ink-2">
        {p.contact}{" "}
        <a href={`mailto:${site.email}`} className="font-semibold text-ink underline underline-offset-4">
          {site.email}
        </a>{" "}
        ·{" "}
        <a href={`https://t.me/${site.telegram}`} target="_blank" rel="noopener noreferrer" className="font-semibold text-ink underline underline-offset-4">
          @{site.telegram}
        </a>
      </p>
    </div>
  );
}
