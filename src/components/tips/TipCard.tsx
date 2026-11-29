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
/** Sentences, so the featured tip can open one at a time. */
const sentences = (text: string) => text.split(/(?<=[.!?…])\s+/).filter(Boolean);
const delay = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

export function TipCard({ tip, index, featured = false }: { tip: Tip; index: number; featured?: boolean }) {
  const c = lineColor(featured ? 4 : index);
  const corners = [0, 1, 2, 3].map((i) => lineColor(featured ? i : index + i).base);
  const parts = featured ? sentences(tip.text) : [tip.text];
  // featured: the frame draws itself, then the quote mark, title, sentences one by one, the signature
  const textStart = 700;
  const step = 160;
  const signAt = textStart + parts.length * step + 150;
  return (
    <figure
      id={tip.id}
      className={`tip-card group relative scroll-mt-24 overflow-hidden rounded-3xl border border-rule bg-card ${featured ? "tip-featured p-7 sm:p-12" : "p-6 sm:p-7"}`}
      style={{ "--tip": c.base } as React.CSSProperties}
    >
      {/* a soft glow of the card's colour behind the quote mark */}
      <span aria-hidden="true" className="tip-glow pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full" style={{ background: `radial-gradient(closest-side, color-mix(in srgb, ${c.base} ${featured ? 16 : 10}%, transparent), transparent)` }} />
      {/* inner frame (draws itself on the featured tip) + corner marks */}
      <svg
        aria-hidden="true"
        className={`pointer-events-none absolute overflow-visible ${featured ? "left-3 top-3 h-[calc(100%-24px)] w-[calc(100%-24px)] sm:left-4 sm:top-4 sm:h-[calc(100%-32px)] sm:w-[calc(100%-32px)]" : "left-2.5 top-2.5 h-[calc(100%-20px)] w-[calc(100%-20px)]"}`}
      >
        <rect x="0" y="0" width="100%" height="100%" rx="16" fill="none" stroke="var(--rule-2)" strokeWidth="1" pathLength={1} className={featured ? "tip-frame" : undefined} />
      </svg>
      {[
        "left-2 top-2 sm:left-3 sm:top-3",
        "right-2 top-2 sm:right-3 sm:top-3",
        "bottom-2 right-2 sm:bottom-3 sm:right-3",
        "bottom-2 left-2 sm:bottom-3 sm:left-3",
      ].map((pos, i) => (
        <span
          key={pos}
          aria-hidden="true"
          className={`tip-corner absolute h-2.5 w-2.5 rounded-full ${featured ? "station-in" : ""} ${pos}`}
          style={{ background: corners[i], ...(featured ? delay(120 + i * 140) : {}) }}
        />
      ))}

      <div className="relative">
        <div className="flex items-start justify-between gap-4">
          <span className={featured ? "tip-quote" : undefined} style={featured ? delay(520) : undefined}>
            <QuoteMark color={c.base} className={featured ? "h-9 w-12 sm:h-11 sm:w-14" : "h-7 w-9"} />
          </span>
          {featured && (
            <span className="tip-badge rounded-full px-3 py-1 text-xs font-semibold" style={{ background: c.base, color: c.fg }}>
              {t.tips.featured}
            </span>
          )}
        </div>
        {tip.title && (
          <figcaption className={`mt-5 font-extrabold tracking-tight text-ink ${featured ? "tip-line text-2xl sm:text-3xl" : "text-lg"}`} style={featured ? delay(textStart - 100) : undefined}>
            {tip.title}
          </figcaption>
        )}
        <blockquote className={`mt-4 text-pretty text-ink ${featured ? "text-lg leading-[1.75] sm:text-[1.35rem]" : "text-base leading-relaxed"}`}>
          <p>
            {parts.map((part, i) => (
              <span key={i} className={featured ? "tip-line" : undefined} style={featured ? delay(textStart + i * step) : undefined}>
                {part}{" "}
              </span>
            ))}
          </p>
        </blockquote>

        <div className={`flex flex-wrap items-center justify-between gap-4 border-t border-dashed border-rule-2 ${featured ? "mt-8 pt-6" : "mt-6 pt-5"}`}>
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="flex h-10 w-10 items-center justify-center rounded-full text-base font-extrabold" style={{ background: c.base, color: c.fg }}>
              {tip.author.charAt(0)}
            </span>
            <span>
              <span className="relative block w-fit font-bold italic text-ink">
                — {tip.author}
                {/* the signature's underline */}
                <span aria-hidden="true" className={`absolute -bottom-0.5 left-0 h-0.5 w-full rounded-full ${featured ? "grow-x" : "tip-underline"}`} style={{ background: c.base, ...(featured ? delay(signAt) : {}) }} />
              </span>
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
