"use client";

import { useId, useState } from "react";
import type { CSSProperties } from "react";
import Link from "next/link";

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
    <div className="py-5">
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="font-medium">
          {label}
        </label>
        <output htmlFor={id} className="t-data text-base font-medium text-foreground">
          {value}
          <span className="ml-1 text-muted-foreground">{unit}</span>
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
      <div aria-hidden="true" className="t-data flex justify-between text-xs text-muted-foreground">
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
  const weekly = people * hours;
  const yearly = weekly * rate * 48;
  const estimate = `${people} people × ${hours} h/week × €${rate}/h ≈ ${eur.format(yearly)} per year`;

  return (
    <div className="grid gap-x-16 gap-y-10 lg:grid-cols-12">
      <div className="divide-y divide-rule border-y border-rule lg:col-span-6">
        <Slider label="People doing this task" value={people} min={1} max={50} unit="people" onChange={setPeople} />
        <Slider label="Hours each, per week" value={hours} min={1} max={20} unit="h" onChange={setHours} />
        <Slider label="Loaded hourly cost" value={rate} min={15} max={150} step={5} unit="€/h" onChange={setRate} />
      </div>
      <div className="flex flex-col lg:col-span-6">
        <p className="t-small">Spent on this task per year</p>
        <p className="mt-2 font-display text-[clamp(2.25rem,4vw,3rem)] font-bold leading-none tracking-[-0.02em] tabular-nums [font-stretch:112%]" aria-live="polite">
          {eur.format(yearly)}
        </p>
        <p className="t-body mt-5 max-w-md">
          That is {weekly} hours a week, {(weekly * 48).toLocaleString("en-IE")} a year, over 48 working weeks. How much of it AI can
          take over is exactly what the pilot measures.
        </p>
        <Link
          href={`/contact?topic=${encodeURIComponent("Cost estimate")}&estimate=${encodeURIComponent(estimate)}`}
          className="link mt-6 w-fit"
        >
          Send me this estimate
        </Link>
      </div>
    </div>
  );
}
