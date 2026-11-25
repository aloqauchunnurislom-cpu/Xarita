"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Whether the element is on screen. `once`: stays true after the first time (entrances);
 * otherwise follows visibility (to pause looping demos off screen).
 * Without IntersectionObserver the element counts as visible.
 */
export function useInView<T extends Element>({ once = true, threshold = 0.2, rootMargin = "0px 0px -10% 0px" } = {}) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) io.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { threshold, rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [once, threshold, rootMargin]);

  return [ref, inView] as const;
}

/**
 * Writes `--p` (0–1) on the element as it scrolls through the viewport:
 * 0 when its top reaches `start` (fraction of the viewport height from the top),
 * 1 when its bottom reaches `end`. Read it in CSS: `calc(var(--p) * …)`.
 */
export function useScrollProgress<T extends HTMLElement>({ start = 1, end = 0.5 } = {}) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const r = el.getBoundingClientRect();
      const from = r.top - vh * start; // ≤ 0 once started
      const span = r.height + vh * (start - end);
      const p = Math.min(1, Math.max(0, -from / Math.max(1, span)));
      el.style.setProperty("--p", p.toFixed(4));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [start, end]);

  return ref;
}
