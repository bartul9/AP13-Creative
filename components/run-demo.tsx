"use client";

import { useEffect, useRef, useState } from "react";
import { Check, PenLine, RotateCcw } from "lucide-react";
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

  return (
    <div
      className={cn(
        "theme-dark glass scanline relative overflow-hidden rounded-2xl shadow-[0_40px_100px_-30px_rgba(11,22,32,0.6),0_0_0_1px_rgba(34,224,242,0.22),0_0_60px_-20px_rgba(34,224,242,0.5)]",
        className,
      )}
    >
      {/* header bar */}
      <div className="flex items-center justify-between border-b border-border/70 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-foreground/80 sm:px-5">
        <span className="flex items-center gap-2.5">
          <span className="flex gap-1.5">
            <span className="size-2 rounded-full bg-[#ff5f57]/80" />
            <span className="size-2 rounded-full bg-[#febc2e]/80" />
            <span className="size-2 rounded-full bg-[#28c840]/80" />
          </span>
          <span className="ml-2">ap13-agent<span className="text-primary">/run</span></span>
        </span>
        <span className="flex items-center gap-2">
          <span
            className={cn(
              "size-2 rounded-full",
              status === "running"
                ? "animate-pulse bg-primary shadow-[0_0_10px_rgba(34,224,242,0.9)]"
                : status === "awaiting"
                  ? "bg-[#febc2e] shadow-[0_0_10px_rgba(254,188,46,0.9)]"
                  : "bg-[#28c840] shadow-[0_0_10px_rgba(40,200,64,0.9)]",
            )}
          />
          {status === "running" ? "executing" : status === "awaiting" ? "awaiting human" : "complete"}
        </span>
      </div>

      {/* input tabs */}
      <div role="tablist" aria-label="Pick an input" className="flex gap-1.5 px-4 pt-4 sm:px-5">
        {runs.map((r, i) => (
          <button
            key={r.tab}
            role="tab"
            aria-selected={i === run}
            onClick={() => select(i)}
            className={cn(
              "min-h-10 flex-1 rounded-lg border px-2 text-[12.5px] font-medium transition-all",
              i === run
                ? "border-primary/60 bg-primary/15 text-primary shadow-[0_0_18px_-6px_rgba(34,224,242,0.8)]"
                : "border-border/70 text-foreground/75 hover:border-primary/40 hover:text-foreground",
            )}
          >
            {r.tab}
          </button>
        ))}
      </div>

      {/* log */}
      <div aria-live="polite" className="min-h-[19rem] px-4 py-4 font-mono text-[12.5px] leading-relaxed sm:px-5">
        <p className="rounded-lg border border-border/60 bg-background/40 px-3 py-2.5 text-foreground/85">
          <span className="text-[#b39bff]">trigger</span> <span className="text-foreground/50">→</span> {current.trigger}
        </p>
        <ol className="mt-3 space-y-1.5">
          {current.steps.slice(0, step).map((s, i) => (
            <li
              key={`${run}-${i}`}
              className="log-line grid grid-cols-[1.1rem_1fr_auto] items-baseline gap-x-3 gap-y-0.5"
            >
              <span className="text-primary">✓</span>
              <span>
                <span className="text-primary">{s.tool}</span>
                <span className="text-foreground/80"> · {s.text}</span>
              </span>
              <span className="text-[11px] text-foreground/50">{s.ms}ms</span>
            </li>
          ))}
          {status === "running" && (
            <li className="flex items-center gap-3 text-foreground/60">
              <span className="text-primary">›</span>
              <span className="caret">reasoning</span>
            </li>
          )}
        </ol>

        {status !== "running" && (
          <div className="log-line mt-4 rounded-xl border border-primary/30 bg-primary/[0.07] p-4">
            <p className="font-sans text-[14.5px] font-medium text-foreground">{current.draft}</p>
            {status === "awaiting" ? (
              <div className="mt-3 flex flex-wrap items-center gap-2.5">
                <button
                  onClick={() => setStatus("approved")}
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-full px-4 font-sans text-[13px] font-semibold text-[var(--btn-fg)] shadow-[var(--btn-shadow)] transition-transform [background:var(--btn-bg)] hover:-translate-y-0.5"
                >
                  <Check className="size-4" /> Approve
                </button>
                <button
                  onClick={() => select(run)}
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-border px-4 font-sans text-[13px] font-medium text-foreground/85 hover:border-primary/50"
                >
                  <PenLine className="size-4" /> Edit
                </button>
                <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-foreground/55">
                  ← your call
                </span>
              </div>
            ) : (
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <span className="approved-stamp inline-flex items-center gap-1.5 rounded-full border border-[#28c840]/50 bg-[#28c840]/15 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#7dff9a]">
                  <Check className="size-3.5" /> Approved · {current.done}
                </span>
                <button
                  onClick={() => select((run + 1) % runs.length)}
                  className="inline-flex items-center gap-1.5 font-sans text-[13px] font-medium text-primary hover:underline"
                >
                  <RotateCcw className="size-3.5" /> Try another
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="flex items-center justify-between border-t border-border/70 px-4 py-2.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-foreground/55 sm:px-5">
        <span>Simulated run · illustrative data</span>
        <span className="text-primary">{(elapsed / 1000).toFixed(2)}s</span>
      </div>
    </div>
  );
}
