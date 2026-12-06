"use client";

import { useEffect, useId, useState } from "react";
import { ESTIMATE_EVENT, type EstimateInput } from "@/lib/agent/actions";
import type { CSSProperties } from "react";
import { prefillContact } from "@/lib/contact";
import { ArrowRight } from "lucide-react";
import { useCountUp } from "@/hooks/use-count-up";

const eur = new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });

function Slider({
  label,
  value,
  min,
  max,
  step = 1,
  unit,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit: string;
  onChange: (v: number) => void;
}) {
  const id = useId();
  return (
    <div className="py-4">
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="font-medium">
          {label}
        </label>
        <output htmlFor={id} className="font-display text-xl font-semibold tabular-nums tracking-tight">
          {value}
          <span className="ml-1.5 font-sans text-sm font-medium text-faint">{unit}</span>
        </output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="range mt-1"
        style={{ "--fill": `${((value - min) / (max - min)) * 100}%` } as CSSProperties}
      />
      <div aria-hidden="true" className="flex justify-between font-mono text-xs text-faint">
        <span>{min}</span>
        <span>{max}</span>
      </div>
    </div>
  );
}

export function CostCalculator() {
  const [people, setPeople] = useState(4);
  const [hours, setHours] = useState(6);
  const [rate, setRate] = useState(40);
  // the site's agent can fill in the visitor's numbers
  useEffect(() => {
    const on = (e: Event) => {
      const v = (e as CustomEvent<EstimateInput>).detail;
      setPeople(Math.min(50, Math.max(1, Math.round(v.people))));
      setHours(Math.min(20, Math.max(1, Math.round(v.hours))));
      setRate(Math.min(150, Math.max(15, Math.round(v.rate / 5) * 5)));
    };
    window.addEventListener(ESTIMATE_EVENT, on);
    return () => window.removeEventListener(ESTIMATE_EVENT, on);
  }, []);
  const weekly = people * hours;
  const yearly = weekly * rate * 48;
  const [figRef, shown] = useCountUp<HTMLParagraphElement>(yearly);
  const estimate = `${people} people × ${hours} h/week × €${rate}/h ≈ ${eur.format(yearly)} per year`;

  return (
    <div className="card grid overflow-hidden lg:grid-cols-[1fr_1.05fr]">
      <div className="flex flex-col justify-center divide-y divide-line px-6 py-4 sm:px-8 sm:py-5">
        <Slider label="People doing this task" value={people} min={1} max={50} unit="people" onChange={setPeople} />
        <Slider label="Hours each, per week" value={hours} min={1} max={20} unit="h" onChange={setHours} />
        <Slider label="Loaded hourly cost" value={rate} min={15} max={150} step={5} unit="€/h" onChange={setRate} />
      </div>
      <div className="theme-dark relative flex flex-col justify-between gap-8 overflow-hidden p-7 sm:p-10">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(32rem_20rem_at_100%_0%,rgba(34,211,234,0.2),transparent_70%)]" />
        <div aria-hidden="true" className="dot-grid pointer-events-none absolute inset-0 [mask-image:linear-gradient(180deg,#000,transparent_70%)]" />
        <div className="relative">
          <p className="label">Spent on this task, per year</p>
          <p className="mt-3 font-display text-foreground text-[clamp(3rem,6vw,4.75rem)] font-semibold leading-none tracking-[-0.04em] tabular-nums" ref={figRef}>
            <span aria-hidden="true">{eur.format(shown)}</span>
            <span className="sr-only" aria-live="polite">{eur.format(yearly)}</span>
          </p>
          <dl className="mt-7 grid grid-cols-2 gap-4 border-t border-line pt-5">
            <div>
              <dt className="text-sm text-muted-foreground">Hours per week</dt>
              <dd className="mt-1 font-display text-2xl font-semibold tabular-nums">{weekly} h</dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">Hours per year</dt>
              <dd className="mt-1 font-display text-2xl font-semibold tabular-nums">{(weekly * 48).toLocaleString("en-IE")} h</dd>
            </div>
          </dl>
          <p className="mt-6 max-w-md text-[0.9375rem] leading-relaxed text-muted-foreground">
            Your numbers, simple multiplication over 48 working weeks. How much
            of it AI can take over is exactly what the pilot measures.
          </p>
        </div>
        <a
          href="#contact"
          onClick={() => prefillContact("Cost estimate", estimate)}
          className="relative inline-flex h-[3.25rem] w-full items-center justify-center gap-2 rounded-[0.875rem] px-6 font-semibold text-[var(--btn-fg)] shadow-[var(--btn-shadow)] transition-transform duration-200 [background:var(--btn-bg)] hover:-translate-y-px sm:w-fit"
        >
          Send me this estimate <ArrowRight className="size-4" />
        </a>
      </div>
    </div>
  );
}
