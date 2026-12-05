"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

type Step = { tool: string; text: string; ms: number };
type Run = { tab: string; trigger: string; steps: Step[]; draft: string; done: string };

const runs: Run[] = [
  {
    tab: "Messy email",
    trigger: "inbox · “Invoice #4821 looks wrong, we were charged twice??”",
    steps: [
      { tool: "classify", text: "Billing dispute · priority high · EN", ms: 412 },
      { tool: "crm.lookup", text: "Customer found · Pro plan · 3 seats", ms: 236 },
      { tool: "billing.fetch", text: "Invoice #4821 · duplicate line item found", ms: 318 },
      { tool: "draft.reply", text: "Apology + corrected total + credit note", ms: 1240 },
    ],
    draft: "Reply ready: refund €89, credit note attached.",
    done: "Reply sent · refund queued",
  },
  {
    tab: "Inbound lead",
    trigger: "web form · “Need help automating our onboarding”",
    steps: [
      { tool: "enrich", text: "40 people · B2B SaaS · Vienna", ms: 690 },
      { tool: "score", text: "Fit 86/100 · budget signal: yes", ms: 204 },
      { tool: "calendar.slots", text: "3 slots this week proposed", ms: 151 },
      { tool: "crm.create", text: "Deal drafted · owner: you", ms: 277 },
    ],
    draft: "Personal reply + 3 meeting slots ready.",
    done: "Lead answered in 9 seconds",
  },
  {
    tab: "PDF contract",
    trigger: "upload · supplier_contract.pdf (14 pages)",
    steps: [
      { tool: "ocr.parse", text: "14 pages · 3 tables extracted", ms: 1830 },
      { tool: "rag.search", text: "3 clauses differ from your policy", ms: 402 },
      { tool: "extract", text: "Term 24 mo · auto-renew · 5% penalty", ms: 655 },
      { tool: "sheet.prepare", text: "Row staged for contracts register", ms: 120 },
    ],
    draft: "Summary + 3 flagged clauses ready.",
    done: "Logged · legal notified of 3 clauses",
  },
];

type Status = "running" | "awaiting" | "approved";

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
    const total = runs[run].steps.length;
    if (step >= total) {
      setStatus("awaiting");
      return;
    }
    const id = window.setTimeout(() => setStep((s) => s + 1), step === 0 ? 900 : 750);
    return () => window.clearTimeout(id);
  }, [run, step, status]);

  const select = (i: number) => {
    setRun(i);
    if (reduced.current) {
      setStep(runs[i].steps.length);
      setStatus("awaiting");
    } else {
      setStep(0);
      setStatus("running");
    }
  };

  const current = runs[run];
  const elapsed = current.steps.slice(0, step).reduce((a, s) => a + s.ms, 0);

  const total = current.steps.length;

  return (
    <div className={cn("theme-dark console text-foreground", className)}>
      {/* title bar */}
      <div className="flex h-11 items-center justify-between border-b border-line px-4 font-mono text-xs text-muted-foreground">
        <span className="flex items-center gap-3">
          <span className="flex gap-1.5" aria-hidden="true">
            <span className="size-2.5 rounded-full bg-white/15" />
            <span className="size-2.5 rounded-full bg-white/15" />
            <span className="size-2.5 rounded-full bg-white/15" />
          </span>
          <span>
            ap13-agent<span className="text-primary">/run</span>
          </span>
        </span>
        <span
          className={cn(
            "badge h-6 gap-1.5 px-2.5 font-sans",
            status === "running" ? "" : status === "awaiting" ? "badge-warn" : "badge-ok",
          )}
        >
          <span
            className={cn(
              "size-1.5 rounded-full bg-current",
              status === "running" && "animate-pulse",
            )}
          />
          {status === "running" ? "Running" : status === "awaiting" ? "Needs approval" : "Complete"}
        </span>
      </div>
      <div aria-hidden="true" className="h-px bg-white/5">
        <div
          className="run-progress h-px bg-gradient-to-r from-primary to-blue"
          style={{ transform: `scaleX(${step / total})` }}
        />
      </div>

      {/* input picker */}
      <div className="px-4 pt-4 sm:px-5">
        <p id="run-demo-label" className="mb-2.5 text-[0.8125rem] font-medium text-muted-foreground">
          1. Pick something that lands in your business
        </p>
        <div role="group" aria-labelledby="run-demo-label" className="grid grid-cols-3 gap-1 rounded-xl border border-line bg-black/25 p-1">
          {runs.map((r, i) => (
            <button
              key={r.tab}
              type="button"
              aria-pressed={i === run}
              onClick={() => select(i)}
              className={cn(
                "min-h-10 rounded-lg px-1.5 text-[0.8125rem] font-semibold transition-colors duration-150 sm:text-sm",
                i === run
                  ? "bg-white/10 text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_1px_2px_rgba(0,0,0,0.4)]"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {r.tab}
            </button>
          ))}
        </div>
      </div>

      {/* log */}
      <div aria-live="polite" className="min-h-[21.5rem] px-4 pb-4 pt-4 sm:min-h-[20rem] sm:px-5">
        <p className="rounded-lg border border-line bg-black/20 px-3 py-2.5 font-mono text-[0.8125rem] leading-relaxed text-foreground/90">
          <span className="text-[#b7a4ff]">trigger</span> <span className="text-faint">→</span> {current.trigger}
        </p>
        <ol className="mt-3 space-y-2 font-mono text-[0.8125rem] leading-snug">
          {current.steps.slice(0, step).map((s, i) => (
            <li key={`${run}-${i}`} className="log-line grid grid-cols-[1.25rem_1fr_auto] items-start gap-x-2.5">
              <span className="mt-px flex size-[1.125rem] items-center justify-center rounded-full bg-primary/15 text-primary">
                <Check className="size-3" strokeWidth={3} />
              </span>
              <span className="min-w-0">
                <span className="text-primary">{s.tool}</span>
                <span className="text-muted-foreground"> {s.text}</span>
              </span>
              <span className="pt-px text-xs tabular-nums text-faint">{s.ms}ms</span>
            </li>
          ))}
          {status === "running" && (
            <li className="grid grid-cols-[1.25rem_1fr] items-center gap-x-2.5 text-faint">
              <span className="mx-auto size-1.5 animate-pulse rounded-full bg-primary" />
              <span className="caret">working</span>
            </li>
          )}
        </ol>

        {status !== "running" && (
          <div className="log-line mt-4 rounded-xl border border-primary/25 bg-primary/[0.07] p-4">
            <p className="text-[0.8125rem] font-medium text-muted-foreground">
              {status === "awaiting" ? "2. The agent stops and asks you" : "Done. A person signed it off."}
            </p>
            <p className="mt-1 text-base font-semibold text-foreground">{current.draft}</p>
            {status === "awaiting" ? (
              <div className="mt-3.5 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setStatus("approved")}
                  className="inline-flex h-10 items-center gap-1.5 rounded-[0.625rem] px-4 text-sm font-semibold text-[var(--btn-fg)] shadow-[var(--btn-shadow)] transition-transform duration-150 [background:var(--btn-bg)] hover:-translate-y-px active:translate-y-0"
                >
                  <Check className="size-4" strokeWidth={2.5} /> Approve
                </button>
                <button
                  type="button"
                  onClick={() => select(run)}
                  className="inline-flex h-10 items-center gap-1.5 rounded-[0.625rem] border border-input px-4 text-sm font-semibold text-foreground transition-colors duration-150 hover:border-primary/60"
                >
                  <RotateCcw className="size-4" /> Run again
                </button>
              </div>
            ) : (
              <div className="mt-3.5 flex flex-wrap items-center gap-x-4 gap-y-2">
                <span className="stamp badge badge-ok h-8 px-3 text-[0.8125rem]">
                  <Check className="size-3.5" strokeWidth={3} /> Approved · {current.done}
                </span>
                <button
                  type="button"
                  onClick={() => select((run + 1) % runs.length)}
                  className="inline-flex min-h-8 items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                >
                  Try another input <ArrowRight className="size-3.5" />
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="flex h-10 items-center justify-between border-t border-line px-4 font-mono text-xs text-faint sm:px-5">
        <span>Simulated run · illustrative data</span>
        <span className="tabular-nums text-primary">{(elapsed / 1000).toFixed(2)}s</span>
      </div>
    </div>
  );
}
