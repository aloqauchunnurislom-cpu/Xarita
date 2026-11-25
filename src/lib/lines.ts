/**
 * Transit-map palette: every level of a subject is one coloured "line" of the route
 * (A1 red, A2 gold, B1 green, B2 blue, C1 purple, teal). The same colours are the avatar colours.
 *
 * The colours themselves are CSS variables (`--l0…--l5`, text on them `--lN-fg`) defined per theme in
 * globals.css — darker on light paper, brighter on dark — so every value here is a `var(...)` string,
 * usable in inline styles, SVG fill/stroke and color-mix(). Contrast is measured in docs/dizayn-reja-4.md.
 */
export interface LineColor {
  base: string;
  fg: string;
}

export const LINE_COUNT = 6;

export function lineColor(index: number): LineColor {
  const i = ((index % LINE_COUNT) + LINE_COUNT) % LINE_COUNT;
  return { base: `var(--l${i})`, fg: `var(--l${i}-fg)` };
}

/** The not-yet-travelled part of a line: the same colour, faded. */
export const softLine = (c: LineColor) => `color-mix(in srgb, ${c.base} 32%, transparent)`;
