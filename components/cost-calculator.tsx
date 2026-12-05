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
    <div className="border-t border-border py-5 first:border-t-0">
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="text-[15px] font-medium">
          {label}
        </label>
        <output htmlFor={id} className="font-mono text-lg font-semibold">
          {value}
          <span className="ml-1 text-[12px] text-muted-foreground">{suffix}</span>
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
        className="mt-3 h-11 w-full cursor-pointer accent-[var(--primary)]"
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
    <div className="grid border border-strong lg:grid-cols-2">
      <div className="px-5 py-2 sm:px-7">
        <Slider label="People doing this task" value={people} min={1} max={50} suffix="people" onChange={setPeople} />
        <Slider label="Hours each, per week" value={hours} min={1} max={20} suffix="h" onChange={setHours} />
        <Slider label="Loaded hourly cost" value={rate} min={15} max={150} step={5} suffix="€/h" onChange={setRate} />
      </div>
      <div className="flex flex-col justify-between gap-8 border-t border-strong bg-strong p-6 text-background sm:p-8 lg:border-l lg:border-t-0">
        <div>
          <p className="font-mono text-[12px] uppercase tracking-[0.08em] opacity-70">Spent on this task, per year</p>
          <p className="display mt-3 text-[clamp(3rem,7vw,5.5rem)] tabular-nums" aria-live="polite">
            {eur.format(yearly)}
          </p>
          <p className="mt-4 max-w-md text-[15px] leading-relaxed opacity-80">
            Your numbers, simple multiplication over 48 working weeks. How much of it AI can take over
            is exactly what the pilot measures.
          </p>
        </div>
        <Link
          href={`/contact?topic=${encodeURIComponent("Cost estimate")}&estimate=${encodeURIComponent(estimate)}`}
          className="btn-hard inline-flex h-12 w-fit items-center gap-2 px-6 text-[15px] font-semibold text-ink transition-[transform,box-shadow] duration-150 !shadow-[4px_4px_0_var(--paper)] hover:!shadow-none"
        >
          Send me this estimate <ArrowRight className="size-4" />
        </Link>
      </div>
    </div>
  );
}
