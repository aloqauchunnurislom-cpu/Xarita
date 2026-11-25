import { lineColor } from "@/lib/lines";

const SIZES = {
  sm: "h-7 w-7 text-xs",
  md: "h-10 w-10 text-base",
  lg: "h-16 w-16 text-2xl",
} as const;

/** The learner's avatar: the first letter of their name on their chosen line colour. */
export function Avatar({ name, index, size = "md" }: { name: string; index: number; size?: keyof typeof SIZES }) {
  const c = lineColor(index);
  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center rounded-full font-bold uppercase ${SIZES[size]}`}
      style={{ background: c.base, color: c.fg }}
    >
      {name.trim().charAt(0) || "?"}
    </span>
  );
}
