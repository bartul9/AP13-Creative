"use client";

import { useScene } from "@/components/motion/scene";

export function PilotRuler({ steps }: { steps: { days: string; title: string; text: string }[] }) {
  const ref = useScene();
  return (
    <div ref={ref as React.RefObject<HTMLDivElement>} className="scene">
      {/* 14-day ruler */}
      <div className="relative hidden h-12 md:block" aria-hidden="true">
        <div className="absolute inset-x-0 bottom-0 h-3 border border-strong">
          <div className="ruler-fill h-full bg-marker" />
        </div>
        <div className="absolute inset-x-0 bottom-3 flex justify-between">
          {Array.from({ length: 15 }).map((_, i) => (
            <span key={i} className="relative flex flex-col items-center">
              <span className="mb-1 font-mono text-[10px] text-muted-foreground">{i === 0 ? "" : i}</span>
              <span className={i % 7 === 0 ? "h-4 w-px bg-strong" : "h-2 w-px bg-strong"} />
            </span>
          ))}
        </div>
      </div>
      <div className="grid gap-px border border-strong bg-strong md:mt-0 md:grid-cols-[3fr_7fr_4fr] md:border-t-0">
        {steps.map((s) => (
          <div key={s.title} className="bg-background p-5 md:p-6">
            <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-primary">{s.days}</p>
            <h3 className="mt-2 text-2xl font-semibold">{s.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed">{s.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
