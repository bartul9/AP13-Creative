"use client";

import { useEffect } from "react";

/** Moves the card spotlight to the cursor. One delegated listener, one write per frame. */
export function CardSpotlight() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let last: PointerEvent | null = null;
    const apply = () => {
      raf = 0;
      const card = (last?.target as Element | null)?.closest<HTMLElement>(".card-link, .card-hover");
      if (!card || !last) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${last.clientX - r.left}px`);
      card.style.setProperty("--my", `${last.clientY - r.top}px`);
      if (card.classList.contains("card-tilt")) {
        // -1..1 from the centre; the stage UI tilts about the axis across the pointer
        const px = ((last.clientX - r.left) / r.width) * 2 - 1;
        const py = ((last.clientY - r.top) / r.height) * 2 - 1;
        const deg = Math.min(1, Math.hypot(px, py)) * 9;
        card.style.setProperty("--px", px.toFixed(3));
        card.style.setProperty("--py", py.toFixed(3));
        card.style.setProperty("--tilt", `${(-py).toFixed(3)} ${px.toFixed(3)} 0 ${deg.toFixed(2)}deg`);
      }
    };
    const onMove = (e: PointerEvent) => {
      last = e;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      document.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);
  return null;
}
