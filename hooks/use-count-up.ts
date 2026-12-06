"use client";

import { useEffect, useRef, useState } from "react";

/**
 * "Count" motion: the shown number rolls to `target` (from 0 the first time the
 * element scrolls into view, then from its last value). Instant under reduced motion.
 */
export function useCountUp<T extends HTMLElement>(target: number, ms = 700) {
  const ref = useRef<T | null>(null);
  const [value, setValue] = useState(target);
  const [seen, setSeen] = useState(false);
  const from = useRef(0);

  useEffect(() => {
    const node = ref.current;
    if (!node || seen) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setSeen(true);
      return;
    }
    setValue(0);
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(node);
    return () => io.disconnect();
  }, [seen]);

  useEffect(() => {
    if (!seen) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setValue(target);
      return;
    }
    const start = performance.now();
    const a = from.current;
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / ms);
      const eased = 1 - Math.pow(1 - t, 3);
      const v = Math.round(a + (target - a) * eased);
      from.current = v;
      setValue(v);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, seen, ms]);

  return [ref, value] as const;
}
