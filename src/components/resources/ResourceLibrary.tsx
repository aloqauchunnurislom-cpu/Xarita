"use client";

import Link from "next/link";
import { useState } from "react";
import type { Resource, ResourceKind } from "@/content/types";
import { topicHref } from "@/content/links";
import { t } from "@/i18n";
import { lineColor } from "@/lib/lines";

export interface LibraryItem {
  resource: Resource;
  topics: { id: string; title: string; levelCode: string; levelIndex: number }[];
}

interface Props {
  subjectId: string;
  items: LibraryItem[];
}

const KIND_ORDER: ResourceKind[] = ["website", "dictionary", "video", "book", "exercise"];

const KIND_ICONS: Record<ResourceKind, React.ReactNode> = {
  // globe
  website: <path d="M10 17.5a7.5 7.5 0 1 0 0-15 7.5 7.5 0 0 0 0 15zM2.5 10h15M10 2.5c2 2.2 3 4.7 3 7.5s-1 5.3-3 7.5c-2-2.2-3-4.7-3-7.5s1-5.3 3-7.5z" />,
  // open book with "Aa"
  dictionary: <path d="M10 5.5C8.5 4.3 6.3 3.8 3 4v11c3.3-.2 5.5.3 7 1.5 1.5-1.2 3.7-1.7 7-1.5V4c-3.3-.2-5.5.3-7 1.5zM10 5.5v11" />,
  // play button
  video: <path d="M10 17.5a7.5 7.5 0 1 0 0-15 7.5 7.5 0 0 0 0 15zM8.5 7.2v5.6l4.5-2.8-4.5-2.8z" />,
  // closed book
  book: <path d="M5 3.5h9.5v13H5a1.5 1.5 0 0 1-1.5-1.5V5A1.5 1.5 0 0 1 5 3.5zM3.5 14.5A1.5 1.5 0 0 1 5 13h9.5" />,
  // pencil on paper
  exercise: <path d="M4 16l.8-3.6 8.7-8.7a1.7 1.7 0 0 1 2.4 0l.4.4a1.7 1.7 0 0 1 0 2.4l-8.7 8.7L4 16zM12 5.2l2.8 2.8" />,
};

const hostOf = (url: string) => {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
};

/** Every resource of a subject, filterable by kind, each linked back to the topics that recommend it. */
export function ResourceLibrary({ subjectId, items }: Props) {
  const [kind, setKind] = useState<ResourceKind | "all">("all");
  const kinds = KIND_ORDER.filter((k) => items.some((it) => it.resource.kind === k));
  const shown = kind === "all" ? items : items.filter((it) => it.resource.kind === kind);

  return (
    <div className="mt-10">
      <div role="group" aria-label={t.resourcesPage.filterLabel} className="flex flex-wrap gap-2">
        {(["all", ...kinds] as const).map((k) => {
          const active = kind === k;
          const n = k === "all" ? items.length : items.filter((it) => it.resource.kind === k).length;
          return (
            <button
              key={k}
              type="button"
              aria-pressed={active}
              onClick={() => setKind(k)}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                active
                  ? "border-ink bg-ink text-paper"
                  : "border-rule-2 bg-card text-ink-2 hover:border-ink hover:text-ink"
              }`}
            >
              {k === "all" ? t.resourcesPage.all : t.panel.resourceKinds[k]}
              <span className={`tabular text-xs ${active ? "opacity-80" : "text-ink-3"}`}>{n}</span>
            </button>
          );
        })}
      </div>

      <p aria-live="polite" className="sr-only">
        {t.resourcesPage.count(shown.length)}
      </p>

      {shown.length === 0 ? (
        <p className="mt-8 text-ink-3">{t.resourcesPage.empty}</p>
      ) : (
        <ul className="mt-8 divide-y divide-rule overflow-hidden rounded-2xl border border-rule bg-card">
          {shown.map(({ resource: r, topics }) => (
            <li key={r.url} className="grid gap-4 p-5 sm:grid-cols-[2.75rem_minmax(0,1fr)] sm:p-6">
              <span
                aria-hidden="true"
                className="hidden h-11 w-11 items-center justify-center rounded-xl bg-card-2 text-ink sm:flex"
              >
                <svg
                  viewBox="0 0 20 20"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {KIND_ICONS[r.kind]}
                </svg>
              </span>
              <div className="min-w-0">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <a
                    href={r.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group text-lg font-semibold text-ink hover:underline"
                  >
                    {r.title}
                    <span className="sr-only"> {t.panel.opensNewTab}</span>
                    <span
                      aria-hidden="true"
                      className="ml-1 inline-block text-ink-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
                    >
                      ↗
                    </span>
                  </a>
                  <span className="text-sm text-ink-3">{hostOf(r.url)}</span>
                  <span className="rounded bg-card-2 px-1.5 py-0.5 text-xs text-ink-2 sm:hidden">
                    {t.panel.resourceKinds[r.kind]}
                  </span>
                </div>
                {r.note && <p className="mt-1 text-ink-2">{r.note}</p>}
                <p className="mt-4 text-sm text-ink-3">{t.resourcesPage.usedIn}</p>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {topics.map((tp) => {
                    const c = lineColor(tp.levelIndex);
                    return (
                      <li key={tp.id}>
                        <Link
                          href={topicHref(subjectId, tp.id)}
                          className="inline-flex items-center gap-2 rounded-full border border-rule-2 bg-paper py-1 pl-1 pr-3 text-sm text-ink transition-colors hover:border-ink"
                        >
                          <span className="rounded-full px-1.5 py-0.5 text-[0.65rem] font-extrabold" style={{ background: c.base, color: c.fg }}>
                            {tp.levelCode}
                          </span>
                          {tp.title}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
