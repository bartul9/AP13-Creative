"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const eur = new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });

function Slider({
  label,
  value,
  min,
  max,
  step = 1,
  suffix,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  suffix: string;
  onChange: (v: number) => void;
}) {
  const id = useId();
  return (
    <div className="border-t border-border/70 py-5 first:border-t-0">
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="text-[15px] font-medium">
          {label}
        </label>
        <output htmlFor={id} className="font-mono text-lg font-semibold text-primary">
          {value}
          <span className="ml-1 text-[12px] text-foreground/55">{suffix}</span>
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
        className="mt-3 h-11 w-full cursor-pointer accent-[#0a9fbd]"
      />
    </div>
  );
}

export function CostCalculator() {
  const [people, setPeople] = useState(4);
  const [hours, setHours] = useState(6);
  const [rate, setRate] = useState(40);
  const yearly = people * hours * rate * 48;
  const estimate = `${people} people × ${hours} h/week × €${rate}/h ≈ ${eur.format(yearly)} per year`;

  return (
    <div className="panel grid overflow-hidden rounded-3xl lg:grid-cols-2">
      <div className="px-6 py-3 sm:px-8">
        <Slider label="People doing this task" value={people} min={1} max={50} suffix="people" onChange={setPeople} />
        <Slider label="Hours each, per week" value={hours} min={1} max={20} suffix="h" onChange={setHours} />
        <Slider label="Loaded hourly cost" value={rate} min={15} max={150} step={5} suffix="€/h" onChange={setRate} />
      </div>
      <div className="theme-dark scanline relative flex flex-col justify-between gap-8 p-7 sm:p-9"><div className="pointer-events-none absolute inset-0 bg-[radial-gradient(30rem_20rem_at_100%_0%,rgba(34,224,242,0.18),transparent_70%)]" />
        <div>
          <p className="sys-bar relative">Spent on this task · per year</p>
          <p className="display-xl text-gradient relative mt-3 text-[clamp(3rem,6.5vw,5.25rem)] tabular-nums" aria-live="polite">
            {eur.format(yearly)}
          </p>
          <p className="relative mt-4 max-w-md text-[15px] leading-relaxed text-foreground/80">
            Your numbers, simple multiplication over 48 working weeks. How much of it AI can take over
            is exactly what the pilot measures.
          </p>
        </div>
        <Link
          href={`/contact?topic=${encodeURIComponent("Cost estimate")}&estimate=${encodeURIComponent(estimate)}`}
          className="relative inline-flex h-12 w-fit items-center gap-2 rounded-full px-6 text-[14px] font-semibold text-[var(--btn-fg)] shadow-[var(--btn-shadow)] transition-transform [background:var(--btn-bg)] hover:-translate-y-0.5"
        >
          Send me this estimate <ArrowRight className="size-4" />
        </Link>
      </div>
    </div>
  );
}
