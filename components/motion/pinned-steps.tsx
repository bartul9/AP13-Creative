"use client";

/**
 * Pinned scrub scene for the three-step approach: the section is 320vh tall,
 * its inner stage stays pinned while scroll progress (--pin) drives a progress
 * rail and swaps the active step. Each step's visual is born with a clip-path
 * wipe. Falls back to a plain stacked layout on small screens, touch devices
 * and reduced motion (handled in CSS).
 */

import { useState } from "react";
import { cn } from "@/lib/utils";
import { useScene } from "@/components/motion/scene";

export type Step = {
  step: string;
  time: string;
  text: string;
  result: string;
  visual: { label: string; value: string; bar?: number }[];
};

export function PinnedSteps({ steps }: { steps: Step[] }) {
  const [active, setActive] = useState(0);
  const ref = useScene((_, v) => {
    const i = Math.min(steps.length - 1, Math.floor(v.pin * steps.length * 0.999));
    setActive((cur) => (cur === i ? cur : i));
  });

  return (
    <div ref={ref as React.RefObject<HTMLDivElement>} className="scene pinned-steps relative">
      <div className="pinned-stage">
        <div className="section-shell grid w-full items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          {/* rail + copy (depth-4) */}
          <div className="relative" data-depth="4">
            <div className="pinned-rail" aria-hidden="true">
              <span className="pinned-rail-fill" />
            </div>
            <div className="space-y-3 pl-10">
              {steps.map((s, i) => (
                <div
                  key={s.step}
                  className={cn("pinned-item", i === active && "is-active", i < active && "is-past")}
                >
                  <div className="flex items-center gap-3">
                    <span className="pinned-dot" aria-hidden="true">{i + 1}</span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-foreground/60">
                      {s.time}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-3xl font-semibold text-foreground md:text-4xl">
                    {s.step}
                  </h3>
                  <div className="pinned-body">
                    <div className="overflow-hidden">
                      <p className="mt-3 max-w-md text-base leading-relaxed text-foreground/75">
                        {s.text}
                      </p>
                      <p className="mt-4 text-sm">
                        <span className="label-caps mr-2">Result</span>
                        <span className="text-foreground/80">{s.result}</span>
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* visual stage (depth-3) with depth-1 glow behind */}
          <div className="relative hidden lg:block" data-depth="3">
            <div className="pointer-events-none absolute -inset-10 rounded-full bg-primary/10 blur-[90px]" aria-hidden="true" />
            <div className="relative h-[23rem]">
              {steps.map((s, i) => (
                <div
                  key={s.step}
                  className={cn("pinned-visual theme-dark glass", i === active && "is-active", i < active && "is-past")}
                  aria-hidden={i !== active}
                >
                  <div className="flex items-center justify-between border-b border-border/70 px-6 py-4">
                    <span className="font-mono text-xs text-foreground/80">
                      step-{i + 1}/{s.step.toLowerCase()}
                    </span>
                    <span className="label-caps">{s.time}</span>
                  </div>
                  <ul className="space-y-4 p-6">
                    {s.visual.map((v, vi) => (
                      <li key={v.label} style={{ transitionDelay: `${180 + vi * 90}ms` }} className="pinned-row">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-foreground/75">{v.label}</span>
                          <span className="font-mono text-xs text-primary">{v.value}</span>
                        </div>
                        {v.bar !== undefined && (
                          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-border/60">
                            <div
                              className="pinned-bar h-full rounded-full bg-gradient-to-r from-primary to-blue"
                              style={{ ["--w" as string]: v.bar }}
                            />
                          </div>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
