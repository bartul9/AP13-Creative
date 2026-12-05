"use client";

import { useScene } from "@/components/motion/scene";
import { Reveal } from "@/components/reveal";

/** 14-day pilot timeline; the progress beam fills as the section scrolls in. */
export function PilotRuler({ steps }: { steps: { days: string; title: string; text: string }[] }) {
  const ref = useScene();
  return (
    <div ref={ref as React.RefObject<HTMLDivElement>} className="scene">
      <div className="relative mb-6 hidden md:block" aria-hidden="true">
        <div className="flex justify-between font-mono text-[10px] text-foreground/50">
          {Array.from({ length: 15 }).map((_, i) => (
            <span key={i} className="flex w-4 flex-col items-center gap-1">
              <span>{i === 0 ? "D0" : i}</span>
              <span className={i % 7 === 0 ? "h-3 w-px bg-primary/70" : "h-1.5 w-px bg-foreground/25"} />
            </span>
          ))}
        </div>
        <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-primary/10">
          <div className="ruler-fill h-full rounded-full bg-gradient-to-r from-primary via-[#0aa5c2] to-blue shadow-[0_0_16px_rgba(34,224,242,0.8)]" />
        </div>
      </div>
      <Reveal stagger className="grid gap-4 md:grid-cols-[3fr_7fr_4fr]">
        {steps.map((s, i) => (
          <div key={s.title} className="panel relative overflow-hidden p-6">
            <div className="flex items-center justify-between">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary">{s.days}</p>
              <span className="font-mono text-[11px] text-foreground/45">0{i + 1}</span>
            </div>
            <h3 className="mt-3 text-2xl font-semibold">{s.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-foreground/80">{s.text}</p>
          </div>
        ))}
      </Reveal>
    </div>
  );
}
