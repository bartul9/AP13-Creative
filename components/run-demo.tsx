"use client";

import { useEffect, useRef, useState } from "react";
import { Check, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

type Step = { name: string; text: string; ms: number };
type Run = { tab: string; trigger: string; steps: Step[]; draft: string; done: string };

const runs: Run[] = [
  {
    tab: "Angry email",
    trigger: "“Invoice #4821 looks wrong, we were charged twice??”",
    steps: [
      { name: "Sort it", text: "Billing dispute, high priority, English", ms: 412 },
      { name: "Find the customer", text: "Pro plan, 3 seats, in your CRM", ms: 236 },
      { name: "Check the invoice", text: "Duplicate line item found", ms: 318 },
      { name: "Draft the reply", text: "Apology, corrected total, credit note", ms: 1240 },
    ],
    draft: "Refund €89 and send the credit note?",
    done: "Reply sent, refund queued",
  },
  {
    tab: "New lead",
    trigger: "“We need help automating our onboarding.”",
    steps: [
      { name: "Research the company", text: "40 people, B2B software, Vienna", ms: 690 },
      { name: "Score the fit", text: "86 of 100, mentions a budget", ms: 204 },
      { name: "Find meeting slots", text: "3 free slots this week", ms: 151 },
      { name: "Draft the reply", text: "Personal answer with the slots", ms: 277 },
    ],
    draft: "Send the reply and create the deal?",
    done: "Lead answered in 9 seconds",
  },
  {
    tab: "Contract PDF",
    trigger: "supplier_contract.pdf, 14 pages",
    steps: [
      { name: "Read the PDF", text: "14 pages, 3 tables", ms: 1830 },
      { name: "Compare to your policy", text: "3 clauses differ", ms: 402 },
      { name: "Pull out the terms", text: "24 months, auto-renews, 5% penalty", ms: 655 },
      { name: "Prepare the record", text: "Row ready for your contracts sheet", ms: 120 },
    ],
    draft: "Log it and send the 3 clauses to legal?",
    done: "Logged, legal notified",
  },
];

type Status = "running" | "awaiting" | "approved";

/**
 * The hero's one orchestrated motion: a request travels down a route,
 * each station lights up, and the run stops at the orange station for a person.
 */
export function RunDemo({ className }: { className?: string }) {
  const [run, setRun] = useState(0);
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState<Status>("running");
  const reduced = useRef(false);

  useEffect(() => {
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced.current) {
      setStep(runs[0].steps.length);
      setStatus("awaiting");
    }
  }, []);

  useEffect(() => {
    if (status !== "running") return;
    if (step >= runs[run].steps.length) {
      setStatus("awaiting");
      return;
    }
    const id = window.setTimeout(() => setStep((s) => s + 1), step === 0 ? 700 : 650);
    return () => window.clearTimeout(id);
  }, [run, step, status]);

  const select = (i: number) => {
    setRun(i);
    setStep(reduced.current ? runs[i].steps.length : 0);
    setStatus(reduced.current ? "awaiting" : "running");
  };

  const current = runs[run];
  const elapsed = current.steps.slice(0, step).reduce((a, s) => a + s.ms, 0);
  const atHuman = status !== "running";

  return (
    <div className={cn("panel", className)}>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule px-5 py-4">
        <p id="run-demo-label" className="text-[0.9375rem] font-semibold">
          Try it: pick what lands in your business
        </p>
        <div role="group" aria-labelledby="run-demo-label" className="flex flex-wrap gap-1.5">
          {runs.map((r, i) => (
            <button
              key={r.tab}
              type="button"
              aria-pressed={i === run}
              onClick={() => select(i)}
              className={cn(
                "min-h-9 rounded-full border px-3.5 text-sm font-semibold transition-colors duration-150",
                i === run ? "border-foreground bg-foreground text-background" : "border-input text-foreground hover:border-foreground",
              )}
            >
              {r.tab}
            </button>
          ))}
        </div>
      </div>

      <ol aria-live="polite" className="px-5 pb-2 pt-5">
        {/* trigger */}
        <Station state="done" first>
          <p className="text-[0.9375rem] font-semibold">Arrives</p>
          <p className="t-small mt-0.5">{current.trigger}</p>
        </Station>

        {current.steps.map((s, i) => {
          const state = i < step ? "done" : i === step && status === "running" ? "active" : "pending";
          return (
            <Station key={`${run}-${i}`} state={state} lineDone={i < step}>
              <div className="flex items-baseline justify-between gap-4">
                <p className={cn("text-[0.9375rem] font-semibold transition-colors duration-200", state === "pending" && "text-muted-foreground/70")}>
                  {s.name}
                </p>
                {state === "done" && <span className="t-data step-in text-muted-foreground">{s.ms} ms</span>}
              </div>
              {state === "done" ? (
                <p className="t-small step-in mt-0.5">{s.text}</p>
              ) : (
                <p className="t-small mt-0.5 text-muted-foreground/60">{state === "active" ? "Working…" : "Waiting"}</p>
              )}
            </Station>
          );
        })}

        {/* the person */}
        <Station state={status === "approved" ? "done" : atHuman ? "active" : "pending"} human lineDone={atHuman} last>
          <p className={cn("text-[0.9375rem] font-semibold", !atHuman && "text-muted-foreground/70")}>You decide</p>
          {!atHuman && <p className="t-small mt-0.5 text-muted-foreground/60">The agent stops here and asks</p>}
          {status === "awaiting" && (
            <div className="step-in mt-2.5 rounded border border-[var(--human)] bg-[var(--human-soft)] p-3.5">
              <p className="font-semibold">{current.draft}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setStatus("approved")}
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-foreground px-4 text-sm font-semibold text-background transition-colors hover:bg-[var(--human-ink)]"
                >
                  <Check className="size-4" strokeWidth={2.5} /> Approve
                </button>
                <button
                  type="button"
                  onClick={() => select(run)}
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-input px-4 text-sm font-semibold transition-colors hover:border-foreground"
                >
                  <RotateCcw className="size-4" /> Run again
                </button>
              </div>
            </div>
          )}
          {status === "approved" && (
            <p className="step-in mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.9375rem]">
              <span className="font-semibold text-[var(--ok)]">Approved. {current.done}.</span>
              <button type="button" onClick={() => select((run + 1) % runs.length)} className="link">
                Try another
              </button>
            </p>
          )}
        </Station>
      </ol>

      <p className="flex justify-between border-t border-rule px-5 py-3 text-sm text-muted-foreground">
        <span>Simulated run with example data</span>
        <span className="t-data">{(elapsed / 1000).toFixed(2)} s</span>
      </p>
    </div>
  );
}

function Station({
  children,
  state,
  human = false,
  first = false,
  last = false,
  lineDone = true,
}: {
  children: React.ReactNode;
  state: "done" | "active" | "pending";
  human?: boolean;
  first?: boolean;
  last?: boolean;
  lineDone?: boolean;
}) {
  const color = human ? "var(--human)" : "var(--line)";
  return (
    <li className="relative grid grid-cols-[1.5rem_1fr] gap-x-3.5 pb-4">
      {/* the line into this station */}
      {!first && (
        <span
          aria-hidden="true"
          className="absolute left-[calc(0.75rem-3px)] top-[-1rem] h-[1.6rem] w-[6px] transition-colors duration-300"
          style={{ background: lineDone ? (human ? "var(--line)" : color) : "var(--surface-2)" }}
        />
      )}
      {/* the line out of this station */}
      {!last && (
        <span
          aria-hidden="true"
          className="absolute bottom-0 left-[calc(0.75rem-3px)] top-[0.6rem] w-[6px] transition-colors duration-300"
          style={{ background: state === "done" ? "var(--line)" : "var(--surface-2)" }}
        />
      )}
      <span
        aria-hidden="true"
        className="relative z-10 mt-[0.1rem] size-6 rounded-full border-[5px] transition-colors duration-300"
        style={{
          borderColor: state === "pending" ? "var(--surface-2)" : color,
          background: state === "done" ? color : "var(--card)",
        }}
      />
      <div className="min-w-0">{children}</div>
    </li>
  );
}
