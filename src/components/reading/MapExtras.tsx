import Link from "next/link";
import { GateLink } from "@/components/user/MemberGate";
import { t } from "@/i18n";

export interface MapExtra {
  href: string;
  title: string;
  titleEn: string;
  hint: string;
  meta: string;
  /** a line colour index for the round sign */
  lineIndex: number;
  /** a short code inside the sign */
  code: string;
  /** the page needs a profile: guests go to sign-up first (GateLink) */
  gated?: boolean;
}

/**
 * Next to the map: sections that belong to the whole map, not to one station (reading texts, irregular verbs). Shaped as
 * interchange signs on the paper, so they read as part of the map.
 */
export function MapExtras({ items, label = t.reading.extrasLabel }: { items: MapExtra[]; label?: string }) {
  if (items.length === 0) return null;
  return (
    <nav aria-label={label} className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
      {items.map((it) => {
        const Tag = it.gated ? GateLink : Link;
        return (
          <Tag key={it.href} href={it.href} className="group flex items-center gap-4 rounded-2xl border border-rule bg-card p-4 transition-colors hover:border-ink sm:p-5">
            <span
              aria-hidden="true"
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-4 border-ink bg-card text-sm font-extrabold text-ink"
              style={{ boxShadow: `inset 0 0 0 4px var(--l${it.lineIndex})` }}
            >
              {it.code}
            </span>
            <span className="min-w-0">
              <span className="flex flex-wrap items-baseline gap-x-2">
                <span className="text-lg font-extrabold tracking-tight text-ink group-hover:underline">{it.title}</span>
                <span lang="en" className="text-sm italic text-ink-3">
                  {it.titleEn}
                </span>
              </span>
              <span className="mt-0.5 block text-sm text-ink-2">{it.hint}</span>
              <span className="tabular mt-1 block text-xs font-semibold text-ink-3">{it.meta}</span>
            </span>
            <span aria-hidden="true" className="ml-auto text-ink-3 group-hover:text-ink">
              →
            </span>
          </Tag>
        );
      })}
    </nav>
  );
}
