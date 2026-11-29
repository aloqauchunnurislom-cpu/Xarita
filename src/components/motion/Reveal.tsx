"use client";

import { useInView } from "./hooks";

/** A wrapper that sets data-inview once it is on screen; children with `.enter` (and `--d`) rise in. */
export function Reveal({ children, className }: { children: React.ReactNode; className?: string }) {
  const [ref, inView] = useInView<HTMLDivElement>();
  return (
    <div ref={ref} data-inview={inView} className={className}>
      {children}
    </div>
  );
}
