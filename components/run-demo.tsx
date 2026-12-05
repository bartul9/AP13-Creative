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
        "relative border border-ink bg-card text-ink shadow-[8px_8px_0_var(--ink)]",
        className,
      )}
    >
      {/* header bar */}
      <div className="flex items-center justify-between bg-ink px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.08em] text-paper">
        <span>ap13-agent · run log</span>
        <span className="flex items-center gap-2">
          <span
            className={cn(
              "size-2",
              status === "running" ? "animate-pulse bg-marker" : status === "awaiting" ? "bg-[#ffb020]" : "bg-marker",
            )}
          />
          {status === "running" ? "running" : status === "awaiting" ? "needs you" : "done"}
        </span>
      </div>

      {/* input tabs */}
      <div role="tablist" aria-label="Pick an input" className="grid grid-cols-3 border-b border-ink">
        {runs.map((r, i) => (
          <button
            key={r.tab}
            role="tab"
            aria-selected={i === run}
            onClick={() => select(i)}
            className={cn(
              "min-h-11 border-r border-ink px-2 py-2.5 text-[13px] font-semibold transition-colors last:border-r-0",
              i === run ? "bg-marker" : "hover:bg-paper-2",
            )}
          >
            {r.tab}
          </button>
        ))}
      </div>

      {/* log */}
      <div aria-live="polite" className="min-h-[19.5rem] px-4 py-4 font-mono text-[12.5px] leading-relaxed sm:px-5">
        <p className="text-ink-2">
          <span className="text-signal">▸ trigger</span> {current.trigger}
        </p>
        <ol className="mt-3 space-y-0">
          {current.steps.slice(0, step).map((s, i) => (
            <li
              key={`${run}-${i}`}
              className="log-line grid grid-cols-[1.25rem_7.5rem_1fr_auto] items-baseline gap-2 border-t border-rule py-2 max-sm:grid-cols-[1.25rem_1fr_auto]"
            >
              <span className="text-ink-2">{String(i + 1).padStart(2, "0")}</span>
              <span className="font-semibold text-signal max-sm:col-span-1">{s.tool}</span>
              <span className="max-sm:col-span-3 max-sm:col-start-2 max-sm:row-start-2">{s.text}</span>
              <span className="text-right text-ink-2 max-sm:col-start-3 max-sm:row-start-1">{s.ms}ms</span>
            </li>
          ))}
          {status === "running" && (
            <li className="border-t border-rule py-2 text-ink-2">
              <span className="caret">thinking</span>
            </li>
          )}
        </ol>

        {status !== "running" && (
          <div className="log-line mt-3 border-t-2 border-ink pt-4">
            <p className="font-sans text-[15px] font-semibold">{current.draft}</p>
            {status === "awaiting" ? (
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-2">
                  Approve?
                </span>
                <button
                  onClick={() => setStatus("approved")}
                  className="btn-hard inline-flex min-h-10 items-center gap-1.5 px-4 font-sans text-[13px] font-semibold transition-[transform,box-shadow] duration-150"
                >
                  <Check className="size-4" /> Approve
                </button>
                <button
                  onClick={() => select(run)}
                  className="inline-flex min-h-10 items-center gap-1.5 border border-ink px-4 font-sans text-[13px] font-semibold hover:bg-paper-2"
                >
                  <PenLine className="size-4" /> Edit
                </button>
              </div>
            ) : (
              <div className="mt-3 flex flex-wrap items-center gap-4">
                <span className="stamp">
                  <Check className="size-4" /> Approved · {current.done}
                </span>
                <button
                  onClick={() => select((run + 1) % runs.length)}
                  className="inline-flex items-center gap-1.5 font-sans text-[13px] font-semibold underline underline-offset-4"
                >
                  <RotateCcw className="size-3.5" /> Try another
                </button>
              </div>
            )}
            {status === "approved" && (
              <p className="mt-4 font-sans text-[14px] text-ink-2">
                That&apos;s the whole idea: the agent does the work, a person signs it off.
              </p>
            )}
          </div>
        )}
      </div>

      <div className="flex items-center justify-between border-t border-rule px-4 py-2 font-mono text-[10.5px] uppercase tracking-[0.08em] text-ink-2 sm:px-5">
        <span>Simulated run · illustrative data</span>
        <span>{(elapsed / 1000).toFixed(2)}s</span>
      </div>
    </div>
  );
}
