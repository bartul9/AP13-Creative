"use client";

/**
 * Scroll scene engine (no dependencies).
 *
 * One shared requestAnimationFrame loop measures every mounted <Scene>
 * that is currently inside the viewport (IntersectionObserver-gated) and
 * writes its scroll progress into CSS custom properties. All motion is then
 * expressed in CSS with transform / opacity / filter / clip-path only.
 *
 *   --p      0 → 1  whole journey: top enters bottom of viewport → bottom leaves top
 *   --enter  0 → 1  top travels from viewport bottom to 30% from the top
 *   --exit   0 → 1  section scrolled past the top of the viewport (0 until you scroll)
 *   --pin    0 → 1  progress while a tall section is pinned (sticky inner)
 *
 * The root element also gets --sy (scrollY in px) for global depth-0 parallax,
 * and the classes .motion-reduced / .motion-lite (touch devices) so CSS can
 * settle or soften effects.
 */

import type { CSSProperties, ElementType, ReactNode } from "react";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

type Listener = (el: HTMLElement, vars: SceneVars) => void;
type SceneVars = { p: number; enter: number; exit: number; pin: number };
type Entry = { el: HTMLElement; visible: boolean; onUpdate?: Listener };

const entries = new Set<Entry>();
let raf = 0;
let started = false;
let reduced = false;

const clamp = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

function measure(entry: Entry, vh: number) {
  const r = entry.el.getBoundingClientRect();
  const vars: SceneVars = {
    p: clamp((vh - r.top) / (vh + r.height)),
    enter: clamp((vh - r.top) / (vh * 0.7)),
    exit: clamp(-r.top / (r.height * 0.85)),
    pin: r.height > vh ? clamp(-r.top / (r.height - vh)) : clamp((vh - r.top) / (vh + r.height)),
  };
  const s = entry.el.style;
  s.setProperty("--p", vars.p.toFixed(4));
  s.setProperty("--enter", vars.enter.toFixed(4));
  s.setProperty("--exit", vars.exit.toFixed(4));
  s.setProperty("--pin", vars.pin.toFixed(4));
  entry.onUpdate?.(entry.el, vars);
}

function tick() {
  raf = 0;
  const vh = window.innerHeight;
  document.documentElement.style.setProperty("--sy", `${window.scrollY}`);
  entries.forEach((e) => {
    if (e.visible) measure(e, vh);
  });
}

function schedule() {
  if (!raf) raf = requestAnimationFrame(tick);
}

function start() {
  if (started || typeof window === "undefined") return;
  started = true;
  const root = document.documentElement;
  const rm = window.matchMedia("(prefers-reduced-motion: reduce)");
  const coarse = window.matchMedia("(pointer: coarse)");
  const apply = () => {
    reduced = rm.matches;
    root.classList.toggle("motion-reduced", rm.matches);
    root.classList.toggle("motion-lite", coarse.matches);
    schedule();
  };
  apply();
  rm.addEventListener("change", apply);
  coarse.addEventListener("change", apply);
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule, { passive: true });
}

const io =
  typeof window !== "undefined"
    ? new IntersectionObserver(
        (list) => {
          list.forEach((item) => {
            entries.forEach((e) => {
              if (e.el === item.target) e.visible = item.isIntersecting;
            });
          });
          schedule();
        },
        { rootMargin: "15% 0px 15% 0px" },
      )
    : null;

export function useScene(onUpdate?: Listener) {
  const ref = useRef<HTMLElement | null>(null);
  const cb = useRef(onUpdate);
  cb.current = onUpdate;

  useEffect(() => {
    const el = ref.current;
    if (!el || !io) return;
    start();
    const entry: Entry = {
      el,
      visible: true,
      onUpdate: (node, vars) => cb.current?.(node, vars),
    };
    entries.add(entry);
    io.observe(el);
    measure(entry, window.innerHeight);
    return () => {
      io.unobserve(el);
      entries.delete(entry);
    };
  }, []);

  return ref;
}

export function prefersReducedMotion() {
  return reduced;
}

type SceneProps = {
  as?: ElementType;
  id?: string;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
  /** semantic name for debugging / styling hooks */
  scene?: string;
};

/** A section whose scroll progress drives its depth layers via CSS vars. */
export function Scene({ as, id, className, style, children, scene }: SceneProps) {
  const Tag = (as ?? "section") as ElementType;
  const ref = useScene();
  return (
    <Tag
      ref={ref}
      id={id}
      data-scene={scene}
      className={cn("scene", className)}
      style={style}
    >
      {children}
    </Tag>
  );
}
