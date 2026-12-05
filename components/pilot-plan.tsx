"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { useInView } from "@/components/reveal";

type Row = { label: string; value: string; bar?: number };
export type PilotStep = { days: string; title: string; text: string };

/** day ranges on the 14-day ruler and what each step produces (illustrative) */
const detail: { from: number; to: number; output: string; file: string; rows: Row[] }[] = [
  {
    from: 0,
    to: 3,
    output: "A shortlist ranked by effort and impact, and one workflow picked.",
    file: "audit/shortlist",
    rows: [
      { label: "Support inbox triage", value: "High impact", bar: 0.92 },
      { label: "Invoice data entry", value: "High impact", bar: 0.81 },
      { label: "Lead research", value: "Medium", bar: 0.64 },
      { label: "Weekly reporting", value: "Medium", bar: 0.52 },
    ],
  },
  {
    from: 3,
    to: 10,
    output: "A working prototype on your real data, demoed twice a week.",
    file: "prototype/eval",
    rows: [
      { label: "Test set", value: "Your real examples" },
      { label: "Correct category", value: "Measured", bar: 0.9 },
      { label: "Draft accepted as-is", value: "Measured", bar: 0.74 },
      { label: "Needs a human", value: "Flagged", bar: 0.2 },
    ],
  },
  {
    from: 10,
    to: 14,
    output: "A measured result against the target, and a fixed-price plan.",
    file: "verdict/report",
    rows: [
      { label: "Result vs. target", value: "In numbers", bar: 1 },
      { label: "What it would cost to run", value: "Estimated" },
      { label: "Production plan", value: "Fixed price" },
      { label: "Code, prompts, test set", value: "Yours to keep" },
    ],
  },
];

/**
 * The 2-week pilot as an interactive timeline: pick a phase on the 14-day
 * ruler, the beam fills to that day and the panel shows what you get.
 */
export function PilotPlan({ steps }: { steps: PilotStep[] }) {
  const [active, setActive] = useState(0);
  const ref = useInView<HTMLDivElement>();
  const d = detail[active];

  return (
    <div ref={ref} className="card overflow-hidden">
      {/* ruler */}
      <div className="border-b border-line px-5 pb-5 pt-6 sm:px-8">
        <div aria-hidden="true" className="hidden justify-between font-mono text-xs text-faint sm:flex">
          {Array.from({ length: 15 }).map((_, i) => (
            <span key={i} className={cn("flex w-0 flex-col gap-1.5", i === 0 ? "items-start" : i === 14 ? "items-end" : "items-center")}>
              <span className={cn("whitespace-nowrap", i > 0 && i < 14 && i % 7 !== 0 && "max-md:invisible")}>{i === 0 ? "Day 0" : i}</span>
              <span className={cn("w-px", i % 7 === 0 ? "h-3 bg-[var(--c-600)]" : "h-1.5 bg-[var(--n-300)]")} />
            </span>
          ))}
        </div>
        <div aria-hidden="true" className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-secondary">
          <div
            className="h-full origin-left rounded-full bg-gradient-to-r from-[var(--c-500)] to-[var(--blue)] transition-transform duration-700 ease-out-expo"
            style={{ transform: `scaleX(${d.to / 14})` }}
          />
        </div>
        <div role="group" aria-label="Pilot phases" className="mt-4 grid gap-2 sm:grid-cols-[3fr_7fr_4fr]">
          {steps.map((s, i) => (
            <button
              key={s.title}
              type="button"
              aria-pressed={i === active}
              onClick={() => setActive(i)}
              className={cn(
                "ctl-row ctl-phase flex min-h-14 items-center justify-between gap-3 rounded-xl border px-4 py-2.5 text-left transition-[background,border-color,box-shadow] duration-200",
                i === active
                  ? "border-[var(--c-500)] bg-accent shadow-[0_0_0_3px_rgba(34,211,234,0.16)]"
                  : "border-line bg-card",
              )}
            >
              <span>
                <span className="block font-mono text-xs font-medium uppercase tracking-[0.08em] text-primary">{s.days}</span>
                <span className="mt-0.5 block font-display text-lg font-semibold tracking-tight">{s.title}</span>
              </span>
              <span className="ctl-num font-mono text-xs text-faint transition-colors duration-200">0{i + 1}</span>
            </button>
          ))}
        </div>
      </div>

      {/* detail */}
      <div className="grid lg:grid-cols-[1fr_1.05fr]">
        <div key={active} className="log-line p-6 sm:p-8 lg:flex lg:flex-col lg:justify-center">
          <p className="label">
            Phase {active + 1} of {steps.length}
          </p>
          <h3 className="mt-3 text-[1.75rem]">{steps[active].title}</h3>
          <p className="copy mt-3 max-w-md text-[1.0625rem]">{steps[active].text}</p>
          <div className="card-inset mt-6 p-4">
            <p className="label">You get</p>
            <p className="mt-1.5 font-medium">{d.output}</p>
          </div>
        </div>
        <div className="border-t border-line p-4 sm:p-6 lg:border-l lg:border-t-0">
          <div className="theme-dark console h-full text-foreground">
            <div className="flex h-11 items-center justify-between border-b border-line px-4 font-mono text-xs text-muted-foreground">
              <span>
                pilot<span className="text-primary">/{d.file}</span>
              </span>
              <span>{steps[active].days}</span>
            </div>
            <ul key={active} className="space-y-4 p-5">
              {d.rows.map((r, i) => (
                <li key={r.label} className="log-line" style={{ animationDelay: `${i * 70}ms` }}>
                  <div className="flex items-center justify-between gap-4 text-[0.9375rem]">
                    <span>{r.label}</span>
                    <span className="font-mono text-xs text-primary">{r.value}</span>
                  </div>
                  {r.bar !== undefined && (
                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
                      <div
                        className="bar-in h-full origin-left rounded-full bg-gradient-to-r from-primary to-blue"
                        style={{ ["--w" as string]: r.bar, animationDelay: `${150 + i * 90}ms` }}
                      />
                    </div>
                  )}
                </li>
              ))}
            </ul>
            <p className="border-t border-line px-5 py-3 font-mono text-xs text-faint">Illustrative · your pilot uses your data</p>
          </div>
        </div>
      </div>
    </div>
  );
}
