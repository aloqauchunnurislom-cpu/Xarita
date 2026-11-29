import type { ResourceKind } from "@/content/types";
import { KindIcon } from "@/components/resources/KindIcon";
import { t } from "@/i18n";
import type { LineColor } from "@/lib/lines";
import type { ThemeResource } from "@/map/themes";

const DEFAULT_PLANNED: ResourceKind[] = ["video", "dictionary", "website", "exercise"];

const hostOf = (url: string) => {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
};

/** The metro "interchange" sign: two joined rings — here the theme connects to outside material. */
function TransferMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 30 16" className="h-4 w-[1.9rem] shrink-0">
      <rect x="6" y="4.5" width="18" height="7" rx="3.5" className="fill-ink" />
      <circle cx="8" cy="8" r="5.5" className="fill-card stroke-ink" strokeWidth="2.5" />
      <circle cx="22" cy="8" r="5.5" className="fill-card stroke-ink" strokeWidth="2.5" />
    </svg>
  );
}

/**
 * A theme's resources, styled as an interchange: when there are none yet, the planned kinds stand as empty
 * platforms ("kutilmoqda"); when they exist, each is a card that opens in a new tab.
 */
export function ThemeResources({ id, resources, planned, line }: { id: string; resources: ThemeResource[]; planned?: ResourceKind[]; line: LineColor }) {
  const headingId = `${id}-resources`;
  const empty = resources.length === 0;

  return (
    <section aria-labelledby={headingId} className="mt-6 border-t border-rule pt-5">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <TransferMark />
        <h3 id={headingId} className="font-bold text-ink">
          {t.themes.resources}{" "}
          <span lang="en" className="font-normal italic text-ink-3">
            · {t.themes.resourcesEn}
          </span>
        </h3>
        <span className="ml-auto rounded-full border border-rule-2 px-2.5 py-0.5 text-xs font-medium text-ink-2">
          {empty ? t.themes.resourcesSoonShort : <span className="tabular">{t.themes.resourcesCount(resources.length)}</span>}
        </span>
      </div>

      {empty ? (
        <>
          <p className="mt-3 text-sm text-ink-3">{t.themes.resourcesPlanned}</p>
          <ul className="mt-2.5 grid grid-cols-2 gap-2 lg:grid-cols-4">
            {(planned ?? DEFAULT_PLANNED).map((kind) => (
              <li key={kind} className="flex flex-col items-start gap-2 rounded-xl border border-dashed border-rule-2 px-3 py-2.5 sm:flex-row sm:items-center sm:gap-2.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-card-2 text-ink-3">
                  <KindIcon kind={kind} className="h-[1.1rem] w-[1.1rem]" />
                </span>
                <span className="min-w-0 leading-tight">
                  <span className="block text-sm font-semibold text-ink-2">{t.panel.resourceKinds[kind]}</span>
                  <span className="block text-xs text-ink-3">{t.themes.resourcePending}</span>
                </span>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {resources.map((r) => (
            <li key={r.url}>
              <a
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full gap-3 rounded-xl border border-rule bg-paper p-3 transition-colors hover:border-ink focus-visible:border-ink"
              >
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-ink"
                  style={{ background: `color-mix(in srgb, ${line.base} 16%, transparent)` }}
                >
                  <KindIcon kind={r.kind} />
                </span>
                <span className="min-w-0">
                  <span className="block font-semibold text-ink group-hover:underline">
                    {r.title}
                    <span className="sr-only"> {t.panel.opensNewTab}</span>
                    <span aria-hidden="true" className="ml-1 text-ink-3">
                      ↗
                    </span>
                  </span>
                  <span className="mt-0.5 block text-xs text-ink-3 [overflow-wrap:anywhere]">
                    {t.panel.resourceKinds[r.kind]} · {hostOf(r.url)}
                  </span>
                  {r.note && <span className="mt-1.5 block text-sm text-ink-2">{r.note}</span>}
                </span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
