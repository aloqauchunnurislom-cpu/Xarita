import { lineColor } from "@/lib/lines";

/**
 * A station's sign, as on the old map: modules are rings in their line's colour,
 * reviews are black-ringed interchanges. `filled` = learned (the ring fills with the line's colour).
 * Decorative — the text next to it says the same.
 */
export function Marker({ type, levelIndex, filled = false }: { type: "module" | "review"; levelIndex: number; filled?: boolean }) {
  const c = lineColor(levelIndex);
  if (type === "review")
    return (
      <span aria-hidden="true" className="graph-marker flex h-7 w-7 items-center justify-center rounded-full border-4 border-ink bg-card">
        <span className={`rounded-full ${filled ? "h-4 w-4" : "h-2 w-2"}`} style={{ background: c.base }} />
      </span>
    );
  return (
    <span
      aria-hidden="true"
      className="graph-marker block h-7 w-7 rounded-full border-[5px]"
      style={{ borderColor: c.base, background: filled ? c.base : "var(--card)" }}
    />
  );
}
