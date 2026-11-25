import { t } from "@/i18n";

/**
 * Platform announcements: everyday English phrases with their Uzbek meaning, scrolling like the LED
 * ticker on a metro platform (same dark display as the departures <Board>). With reduced motion it is
 * a still row that scrolls sideways by hand. The second copy only closes the loop (hidden from AT).
 */
export function Ticker() {
  const items = t.home.announcements;
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {items.map((a) => (
        <li key={a.en} className="flex items-center gap-2 whitespace-nowrap pr-8 text-sm sm:text-base">
          <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full border-2 border-[#f2b600]" />
          <span lang="en" className="font-semibold text-[#f2b600]">
            {a.en}
          </span>
          <span className="text-white/65">— {a.uz}</span>
        </li>
      ))}
    </ul>
  );
  return (
    <section aria-labelledby="ticker-title" className="ticker border-y border-black/40 bg-[#121418] text-[#f2f1ed]">
      <div className="mx-auto flex max-w-6xl items-stretch">
        <h2 id="ticker-title" className="z-[1] flex shrink-0 flex-col justify-center border-r border-white/10 bg-[#121418] px-4 py-2.5 sm:px-6">
          <span className="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-white/80">{t.home.announceLabel}</span>
          <span lang="en" className="text-[0.7rem] italic text-white/55">
            {t.home.announceLabelEn}
          </span>
        </h2>
        <div tabIndex={0} aria-labelledby="ticker-title" className="ticker-view relative min-w-0 flex-1 overflow-x-auto py-3 pl-6">
          <div className="ticker-track flex w-max">
            {row(false)}
            {row(true)}
          </div>
        </div>
      </div>
    </section>
  );
}
