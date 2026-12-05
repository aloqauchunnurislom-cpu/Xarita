import { Fragment } from "react";
import type { LineColor } from "@/lib/lines";

/** `\[` and `\]` stand for plain brackets (Linux lessons: `[ -f file ]`, regex `[0-9]`); kept aside while splitting. */
const OPEN = "";
const CLOSE = "";
const plain = (s: string) => s.replaceAll(OPEN, "[").replaceAll(CLOSE, "]");

/**
 * Draws lesson text: `[word]` becomes a highlight in the line's colour (tinted background + underline in the line
 * colour, ink text — line colours are not text colours). `lang` marks English sentences for screen readers.
 */
export function Marked({ text, c, lang }: { text: string; c: LineColor; lang?: string }) {
  const parts = text.replaceAll("\\[", OPEN).replaceAll("\\]", CLOSE).split(/(\[[^\]]+\])/g);
  return (
    <span lang={lang}>
      {parts.map((p, i) =>
        p.startsWith("[") && p.endsWith("]") ? (
          <mark
            key={i}
            className="rounded-[4px] px-[3px] font-bold text-ink"
            style={{ background: `color-mix(in srgb, ${c.base} 16%, transparent)`, boxShadow: `inset 0 -2px 0 ${c.base}` }}
          >
            {plain(p.slice(1, -1))}
          </mark>
        ) : (
          <Fragment key={i}>{plain(p)}</Fragment>
        ),
      )}
    </span>
  );
}
