import { CopyButton } from "@/components/map/CopyButton";
import { t } from "@/i18n";
import { lineColor } from "@/lib/lines";
import type { Tip } from "@/content/tips";

const MONTHS = ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avgust", "sentabr", "oktabr", "noyabr", "dekabr"];
const fmt = (d: string) => {
  const [y, m, day] = d.split("-").map(Number);
  return `${day}-${MONTHS[m - 1]} ${y}`;
};

/** The big opening quote mark, drawn (the font's “ is too light at this size). */
function QuoteMark({ color, className }: { color: string; className: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 48 36" className={className}>
      <path
        fill={color}
        d="M0 36V22.2C0 9.6 6.1 2.2 18.3 0l2.2 5.1C14.1 7 10.8 11 10.4 17H19v19H0zm27 0V22.2C27 9.6 33.1 2.2 45.3 0l2.2 5.1C41.1 7 37.8 11 37.4 17H46v19H27z"
      />
    </svg>
  );
}

/**
 * One tip in a frame: an outer card, an inner hairline frame with metro-coloured corner marks, a big quote mark,
 * the text, and the author as a signature. `featured` = the newest tip, large.
 */
export function TipCard({ tip, index, featured = false }: { tip: Tip; index: number; featured?: boolean }) {
  const c = lineColor(featured ? 4 : index);
  const corners = [0, 1, 2, 3].map((i) => lineColor(featured ? i : index + i).base);
  return (
    <figure id={tip.id} className={`relative scroll-mt-24 rounded-3xl border border-rule bg-card ${featured ? "p-7 sm:p-12" : "p-6 sm:p-7"} shadow-[0_1px_0_var(--rule)]`}>
      {/* inner frame + corner marks */}
      <span aria-hidden="true" className={`pointer-events-none absolute rounded-2xl border border-rule-2 ${featured ? "inset-3 sm:inset-4" : "inset-2.5"}`} />
      {[
        "left-2 top-2 sm:left-3 sm:top-3",
        "right-2 top-2 sm:right-3 sm:top-3",
        "bottom-2 left-2 sm:bottom-3 sm:left-3",
        "bottom-2 right-2 sm:bottom-3 sm:right-3",
      ].map((pos, i) => (
        <span key={pos} aria-hidden="true" className={`absolute h-2.5 w-2.5 rounded-full ${pos}`} style={{ background: corners[i] }} />
      ))}

      <div className="relative">
        <div className="flex items-start justify-between gap-4">
          <QuoteMark color={c.base} className={featured ? "h-9 w-12 sm:h-11 sm:w-14" : "h-7 w-9"} />
          {featured && (
            <span className="rounded-full px-3 py-1 text-xs font-semibold" style={{ background: c.base, color: c.fg }}>
              {t.tips.featured}
            </span>
          )}
        </div>
        {tip.title && <figcaption className={`mt-5 font-extrabold tracking-tight text-ink ${featured ? "text-2xl sm:text-3xl" : "text-lg"}`}>{tip.title}</figcaption>}
        <blockquote className={`mt-4 text-pretty text-ink ${featured ? "text-lg leading-[1.75] sm:text-[1.35rem]" : "text-base leading-relaxed"}`}>
          <p>{tip.text}</p>
        </blockquote>

        <div className={`flex flex-wrap items-center justify-between gap-4 border-t border-dashed border-rule-2 ${featured ? "mt-8 pt-6" : "mt-6 pt-5"}`}>
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="flex h-10 w-10 items-center justify-center rounded-full text-base font-extrabold" style={{ background: c.base, color: c.fg }}>
              {tip.author.charAt(0)}
            </span>
            <span>
              <span className="block font-bold italic text-ink">— {tip.author}</span>
              <time dateTime={tip.date} className="block text-xs text-ink-3">
                {fmt(tip.date)}
              </time>
            </span>
          </div>
          <CopyButton text={`“${tip.text}” — ${tip.author}`} label={tip.title ?? tip.author} idleText={t.tips.copy} doneText={t.tips.copied} />
        </div>
      </div>
    </figure>
  );
}
