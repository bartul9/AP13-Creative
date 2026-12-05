"use client";

/**
 * Masked word reveal: every word rises out of its own clipping mask with a
 * staggered delay the first time the heading enters the viewport.
 * Segments let part of a heading carry its own class (gradient ink, italic…).
 */

import type { ElementType } from "react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type Segment = string | { text: string; className?: string };

type SplitTextProps = {
  as?: ElementType;
  className?: string;
  segments: Segment[];
  /** base delay in ms */
  delay?: number;
  /** stagger per word in ms */
  stagger?: number;
  /** reveal immediately on mount (above the fold) */
  immediate?: boolean;
};

export function SplitText({
  as,
  className,
  segments,
  delay = 0,
  stagger = 45,
  immediate = false,
}: SplitTextProps) {
  const Tag = (as ?? "h2") as ElementType;
  const ref = useRef<HTMLElement | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (immediate) {
      const id = requestAnimationFrame(() => setShown(true));
      return () => cancelAnimationFrame(id);
    }
    const node = ref.current;
    if (!node) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting || e.boundingClientRect.top < 0) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.2, rootMargin: "0px 0px -6% 0px" },
    );
    io.observe(node);
    return () => io.disconnect();
  }, [immediate]);

  let i = 0;
  const label = segments
    .map((s) => (typeof s === "string" ? s : s.text))
    .join("");

  return (
    <Tag
      ref={ref}
      aria-label={label}
      className={cn("split-text", shown && "is-shown", className)}
    >
      {segments.map((seg, si) => {
        const text = typeof seg === "string" ? seg : seg.text;
        const segClass = typeof seg === "string" ? undefined : seg.className;
        return text.split(/(\s+)/).map((word, wi) => {
          if (!word) return null;
          if (/^\s+$/.test(word)) return " ";
          const d = delay + i++ * stagger;
          return (
            <span key={`${si}-${wi}`} className="split-mask" aria-hidden="true">
              <span
                className={cn("split-word", segClass)}
                style={{ transitionDelay: `${d}ms` }}
              >
                {word}
              </span>
            </span>
          );
        });
      })}
    </Tag>
  );
}
