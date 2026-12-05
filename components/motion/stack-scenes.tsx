"use client";

/**
 * Card-stack and depth scenes used on the homepage.
 *
 *  CardStack   cascading card stack — each card pins under the nav with a small
 *              offset; as the next card slides over it, it recedes (scale +
 *              dim) like a deck being dealt.
 *  LayerStack  "exploded view" of the five-layer architecture: the stack enters
 *              tilted in perspective and compressed, then flattens and spreads
 *              into a readable list as it scrolls into place.
 *  Iris        circle-iris reveal for the closing contact panel.
 *  Bleed       oversized outlined typography that drifts sideways with scroll.
 */

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useScene } from "@/components/motion/scene";

export function CardStack({ cards }: { cards: ReactNode[] }) {
  const ref = useScene();
  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className="scene card-stack"
      style={{ ["--n" as string]: cards.length }}
    >
      {cards.map((card, i) => (
        <div key={i} className="stack-card" data-depth="3" style={{ ["--i" as string]: i }}>
          {card}
        </div>
      ))}
    </div>
  );
}

export function LayerStack({
  layers,
}: {
  layers: { icon: ReactNode; name: string; detail: string }[];
}) {
  const ref = useScene();
  return (
    <div ref={ref as React.RefObject<HTMLDivElement>} className="scene layer-stack" data-depth="3">
      <div className="layer-stack-inner">
        {layers.map((l, i) => (
          <div
            key={l.name}
            className="layer-plate panel"
            style={{ ["--i" as string]: i, ["--n" as string]: layers.length }}
          >
            <span className="font-mono text-xs text-foreground/50">L{i + 1}</span>
            <span className="flex size-10 flex-shrink-0 items-center justify-center rounded-lg border border-primary/25 bg-primary/[0.06] text-primary">
              {l.icon}
            </span>
            <div>
              <h3 className="text-base font-semibold text-foreground">{l.name}</h3>
              <p className="mt-1 text-sm leading-relaxed text-foreground/72">{l.detail}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Iris({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useScene();
  return (
    <div ref={ref as React.RefObject<HTMLDivElement>} className={cn("scene iris", className)}>
      {children}
    </div>
  );
}

export function Bleed({ text, className }: { text: string; className?: string }) {
  const ref = useScene();
  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className={cn("scene bleed pointer-events-none select-none", className)}
      data-depth="2"
      aria-hidden="true"
    >
      <div className="bleed-text">{text}</div>
    </div>
  );
}
