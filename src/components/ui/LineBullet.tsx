import { lineColor } from "@/lib/lines";

const SIZES = {
  sm: "h-7 w-7 text-[0.7rem]",
  md: "h-10 w-10 text-sm",
  lg: "h-12 w-12 text-base",
} as const;

/** A level's round "line bullet", like the line badges on a metro map. Decorative: its code is repeated in text. */
export function LineBullet({ index, code, size = "md" }: { index: number; code: string; size?: keyof typeof SIZES }) {
  const c = lineColor(index);
  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center rounded-full font-extrabold tracking-tight ring-[3px] ring-card ${SIZES[size]}`}
      style={{ background: c.base, color: c.fg }}
    >
      {code}
    </span>
  );
}
