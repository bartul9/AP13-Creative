"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { BadgeCheck, Check, FlaskConical, PackageCheck, ScanSearch, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { useInView } from "@/components/reveal";

type Row = { label: string; value: string; bar?: number };
export type PilotStep = { days: string; title: string; text: string };

/** day ranges on the 14-day ruler and what each step produces (illustrative) */
const detail: { from: number; to: number; icon: LucideIcon; output: string; file: string; does: string[]; rows: Row[] }[] = [
  {
    from: 0,
    to: 3,
    icon: ScanSearch,
    does: ["Map the workflow with your team", "Rank the options by effort and impact", "Agree one success target, in numbers"],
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
    icon: FlaskConical,
    does: ["Build it on your real data", "Demo it to you twice a week", "Test it on your real examples"],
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
    icon: BadgeCheck,
    does: ["Measure the result against the target", "Estimate what it would cost to run", "Write a fixed-price plan for production"],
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

/** how long each phase stays up while the timeline plays itself */
const PHASE_MS = 5200;

/** shown under the timeline; all restated from the pilot copy and packages */
const promises = ["Fixed price, agreed before I start", "Your real data, not a demo", "You keep everything, even if you stop"];

/**
 * The 2-week pilot as an interactive timeline: pick a phase on the 14-day
 * ruler, the beam fills to that day and the panel shows what happens and
 * what you get. While it is on screen it plays through the phases on a loop
 * (the active phase shows a progress bar) until someone picks one.
 */
export function PilotPlan({ steps }: { steps: PilotStep[] }) {
  const [active, setActive] = useState(0);
  const [seen, setSeen] = useState(false);
  const [auto, setAuto] = useState(false);
  const [visible, setVisible] = useState(false);
  const touched = useRef(false);
  const ref = useInView<HTMLDivElement>();
  const d = detail[active];

  // starts as soon as the card is on screen, like the other sections; pauses off screen
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        setVisible(e.isIntersecting);
        if (e.isIntersecting) {
          setSeen(true);
          if (!touched.current) setAuto(true);
        }
      },
      { threshold: 0.2 },
    );
    io.observe(node);
    return () => io.disconnect();
  }, [ref]);

  useEffect(() => {
    if (!auto || !visible) return;
    const id = window.setTimeout(() => setActive((a) => (a + 1) % steps.length), PHASE_MS);
    return () => window.clearTimeout(id);
  }, [auto, visible, active, steps.length]);

  const pick = (i: number) => {
    touched.current = true;
    setAuto(false);
    setActive(i);
  };
  const playing = auto && visible;
  const DIcon = d.icon;

  return (
    <div ref={ref} className="card pp overflow-hidden">
      {/* ruler */}
      <div className="border-b border-line px-5 pb-5 pt-6 sm:px-8">
        <div aria-hidden="true" className="relative hidden justify-between font-mono text-xs text-faint sm:flex">
          <span
            className="pp-band"
            style={{ left: `${(d.from / 14) * 100}%`, width: `${((d.to - d.from) / 14) * 100}%` } as CSSProperties}
          />
          {Array.from({ length: 15 }).map((_, i) => (
            <span key={i} className={cn("relative flex w-0 flex-col gap-1.5", i === 0 ? "items-start" : i === 14 ? "items-end" : "items-center")}>
              <span
                className={cn(
                  "whitespace-nowrap transition-colors duration-500",
                  i > 0 && i < 14 && i % 7 !== 0 && "max-md:invisible",
                  i > d.from && i <= d.to && "text-primary",
                )}
              >
                {i === 0 ? "Day 0" : i}
              </span>
              <span className={cn("w-px", i % 7 === 0 ? "h-3 bg-[var(--c-600)]" : "h-1.5 bg-[var(--n-300)]")} />
            </span>
          ))}
        </div>
        <div aria-hidden="true" className="relative mt-1.5 h-1.5 rounded-full bg-secondary">
          <div
            className="h-full origin-left rounded-full bg-gradient-to-r from-[var(--c-500)] to-[var(--blue)] transition-transform duration-700 ease-out-expo"
            style={{ transform: `scaleX(${seen ? d.to / 14 : 0})` }}
          />
          <span className="pp-head" style={{ left: `${seen ? (d.to / 14) * 100 : 0}%` }} />
        </div>
        <div role="group" aria-label="Pilot phases" className="mt-4 grid gap-2 sm:grid-cols-[3fr_7fr_4fr]">
          {steps.map((s, i) => {
            const PIcon = detail[i].icon;
            return (
              <button
                key={s.title}
                type="button"
                aria-pressed={i === active}
                onClick={() => pick(i)}
                className={cn(
                  "ctl-row ctl-phase pp-phase relative flex min-h-16 items-center justify-between gap-3 overflow-hidden rounded-xl border px-3.5 py-2.5 text-left transition-[background,border-color,box-shadow] duration-200",
                  i === active
                    ? "is-on border-[var(--c-500)] bg-accent shadow-[0_0_0_3px_rgba(34,211,234,0.16)]"
                    : "border-line bg-card",
                )}
              >
                <span className="flex items-center gap-3">
                  <span className="pp-ico">
                    <PIcon />
                  </span>
                  <span>
                    <span className="block font-mono text-xs font-medium uppercase tracking-[0.08em] text-primary">{s.days}</span>
                    <span className="mt-0.5 block font-display text-lg font-semibold tracking-tight">{s.title}</span>
                  </span>
                </span>
                <span className="ctl-num font-mono text-xs text-faint transition-colors duration-200">0{i + 1}</span>
                {i === active && playing ? (
                  <span key={`p${active}`} aria-hidden="true" className="pp-prog" style={{ animationDuration: `${PHASE_MS}ms` }} />
                ) : null}
              </button>
            );
          })}
        </div>
      </div>

      {/* detail */}
      <div className="grid lg:grid-cols-[1fr_1.05fr]">
        <div key={active} className="log-line p-6 sm:p-8 lg:flex lg:flex-col lg:justify-center">
          <p className="label flex items-center gap-2">
            <span className="pp-ico pp-ico-sm">
              <DIcon />
            </span>
            Phase {active + 1} of {steps.length}
          </p>
          <h3 className="mt-3 text-[1.75rem]">{steps[active].title}</h3>
          <p className="copy mt-2 max-w-md text-[1.0625rem]">{steps[active].text}</p>
          <ul className="pp-does mt-5">
            {d.does.map((x, i) => (
              <li key={x} style={{ animationDelay: `${120 + i * 80}ms` }}>
                <Check strokeWidth={3} />
                {x}
              </li>
            ))}
          </ul>
          <div className="pp-get mt-6">
            <PackageCheck className="pp-get-ico" />
            <span>
              <span className="label">You get</span>
              <span className="mt-1 block font-medium">{d.output}</span>
            </span>
          </div>
        </div>
        <div className="border-t border-line p-4 max-sm:hidden sm:p-6 lg:border-l lg:border-t-0">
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

      {/* what holds for every pilot */}
      <ul className="pp-promises">
        {promises.map((x) => (
          <li key={x}>
            <span className="pp-tick">
              <Check strokeWidth={3} />
            </span>
            {x}
          </li>
        ))}
      </ul>
    </div>
  );
}
