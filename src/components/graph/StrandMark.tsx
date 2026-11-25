import { strandStyle } from "@/lib/strands";

/** The sign of a strand in legends: a short piece of its line with its letter. */
export function StrandMark({ index }: { index: number }) {
  const s = strandStyle(index);
  return (
    <span aria-hidden="true" className="flex shrink-0 items-center gap-1 self-start pt-0.5">
      <span className="flex h-4 w-4 items-center justify-center rounded-full text-[0.625rem] font-bold leading-none text-paper" style={{ background: s.color }}>
        {s.letter}
      </span>
      <span className="block h-[3px] w-6" style={{ background: s.lineX }} />
    </span>
  );
}
