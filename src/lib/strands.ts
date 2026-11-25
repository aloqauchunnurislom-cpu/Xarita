/**
 * How strands look: thin lines beside the map, told apart by letter, colour and dash.
 * Colours come from the palette's unused lines plus grey; text on them is `paper`.
 */
const COLORS = ["var(--l4)", "var(--l5)", "var(--ink-3)", "var(--ink)"];

export function strandStyle(index: number) {
  const color = COLORS[index % COLORS.length];
  const dashed = index % 2 === 1;
  const line = (deg: number) => (dashed ? `repeating-linear-gradient(${deg}deg, ${color} 0 8px, transparent 8px 12px)` : color);
  return { letter: String.fromCharCode(97 + index), color, lineX: line(90), lineY: line(180) };
}
