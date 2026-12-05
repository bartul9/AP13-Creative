"use client";

/**
 * Reveal on scroll. One shared IntersectionObserver marks elements with
 * `data-in` the first time they enter the viewport (or if they are already
 * above it, e.g. after an anchor jump). The transition itself is CSS
 * (`.rv`, `.rv-group` in globals.css) and only hides content when JS runs.
 */

import type { CSSProperties, ElementType, ReactNode } from "react";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

let observer: IntersectionObserver | null = null;

function getObserver() {
  if (observer || typeof window === "undefined") return observer;
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
          (entry.target as HTMLElement).dataset.in = "";
          observer?.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.1, rootMargin: "0px 0px -8% 0px" },
  );
  return observer;
}

/** Marks the element with `data-in` once it has scrolled into view. */
export function useInView<T extends HTMLElement = HTMLElement>() {
  const ref = useRef<T | null>(null);
  useEffect(() => {
    const node = ref.current;
    const io = getObserver();
    if (!node || !io) return;
    io.observe(node);
    return () => io.unobserve(node);
  }, []);
  return ref;
}

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** ms delay before the transition starts */
  delay?: number;
  as?: ElementType;
  /** stagger the direct children instead of moving the wrapper */
  group?: boolean;
  /** only observe (sets `data-in`), no fade: for diagrams that draw themselves */
  bare?: boolean;
  id?: string;
};

export function Reveal({ children, className, delay = 0, as, group = false, bare = false, id }: RevealProps) {
  const Tag = (as ?? "div") as ElementType;
  const ref = useInView();
  return (
    <Tag
      ref={ref}
      id={id}
      className={cn(!bare && (group ? "rv-group" : "rv"), className)}
      style={delay ? ({ "--rv-delay": `${delay}ms` } as CSSProperties) : undefined}
    >
      {children}
    </Tag>
  );
}
