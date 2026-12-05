"use client";

import { useEffect, useState } from "react";
import { Bot, Check, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

type Step = { tool: string; text: string };

const runs: { trigger: string; steps: Step[]; result: string }[] = [
  {
    trigger: "New email · “Invoice #4821 looks wrong”",
    steps: [
      { tool: "classify", text: "Intent: billing dispute · priority high" },
      { tool: "crm.lookup", text: "Customer found · plan Pro · 3 seats" },
      { tool: "billing.fetch", text: "Invoice #4821 · duplicate line item" },
      { tool: "draft.reply", text: "Reply drafted with corrected total" },
    ],
    result: "Sent to human for 1-click approval",
  },
  {
    trigger: "Inbound lead · website form",
    steps: [
      { tool: "enrich", text: "Company size 40 · SaaS · EU" },
      { tool: "score", text: "Fit score 86 / 100" },
      { tool: "calendar.slots", text: "3 meeting slots proposed" },
      { tool: "crm.create", text: "Deal created · owner assigned" },
    ],
    result: "Lead qualified in 9 seconds",
  },
  {
    trigger: "Upload · supplier_contract.pdf",
    steps: [
      { tool: "ocr.parse", text: "14 pages · tables extracted" },
      { tool: "rag.search", text: "Matched 3 clauses in policy base" },
      { tool: "extract", text: "Term, renewal date, penalties" },
      { tool: "sheet.append", text: "Row added to contracts register" },
    ],
    result: "Structured data ready for review",
  },
];

export function AgentConsole({ className }: { className?: string }) {
  const [run, setRun] = useState(0);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const total = runs[run].steps.length + 2;
    const id = window.setTimeout(
      () => {
        if (step + 1 >= total) {
          setStep(0);
          setRun((r) => (r + 1) % runs.length);
        } else {
          setStep((s) => s + 1);
        }
      },
      step + 1 >= total ? 2600 : 900,
    );
    return () => window.clearTimeout(id);
  }, [run, step]);

  const current = runs[run];
  const done = step > current.steps.length;

  return (
    <div
      className={cn(
        "theme-dark glass relative overflow-hidden rounded-2xl shadow-[0_40px_100px_-30px_rgba(11,22,32,0.55),0_0_0_1px_rgba(34,224,242,0.18)]",
        className,
      )}
      aria-label="Example of an AI agent automating a workflow"
      role="img"
    >
      <div className="flex items-center justify-between border-b border-border/70 px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <span className="flex size-7 items-center justify-center rounded-lg border border-primary/30 bg-primary/10 text-primary">
            <Bot className="h-4 w-4" />
          </span>
          <span className="font-mono text-xs text-foreground/80">
            ap13-agent<span className="text-foreground/55">/run-{1042 + run}</span>
          </span>
        </div>
        <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-foreground/62">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary/70" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary" />
          </span>
          Live
        </span>
      </div>

      <div className="space-y-3 p-5 font-mono text-[12.5px] leading-relaxed">
        <div className="rounded-lg border border-border/70 bg-background/50 px-3.5 py-2.5 text-foreground/80">
          <span className="text-violet">trigger</span>{" "}
          <span className="text-foreground/55">→</span> {current.trigger}
        </div>

        <ul className="space-y-2">
          {current.steps.map((s, i) => {
            const state = i < step ? "done" : i === step ? "active" : "idle";
            return (
              <li
                key={`${run}-${s.tool}`}
                className={cn(
                  "flex items-start gap-3 transition-all duration-500",
                  state === "idle" && "translate-y-1 opacity-0",
                )}
              >
                <span
                  className={cn(
                    "mt-0.5 flex size-4 flex-shrink-0 items-center justify-center rounded-full border",
                    state === "done"
                      ? "border-primary/60 bg-primary/15 text-primary"
                      : "border-border text-foreground/62",
                  )}
                >
                  {state === "done" ? (
                    <Check className="h-2.5 w-2.5" />
                  ) : (
                    <Loader2 className="h-2.5 w-2.5 animate-spin" />
                  )}
                </span>
                <span>
                  <span className="text-cyan">{s.tool}</span>
                  <span className="text-foreground/55">()</span>{" "}
                  <span className="text-foreground/75">{s.text}</span>
                </span>
              </li>
            );
          })}
        </ul>

        <div
          className={cn(
            "flex items-center justify-between rounded-lg border border-primary/40 bg-primary/[0.08] px-3.5 py-2.5 transition-all duration-500",
            done ? "opacity-100" : "translate-y-1 opacity-0",
          )}
        >
          <span className="text-primary">✓ {current.result}</span>
        </div>
      </div>

      <div className="grid grid-cols-3 border-t border-border/70 text-center font-mono text-[10px] uppercase tracking-[0.16em] text-foreground/60">
        <span className="border-r border-border/70 py-2.5">Tools</span>
        <span className="border-r border-border/70 py-2.5">Guardrails</span>
        <span className="py-2.5">Human-in-loop</span>
      </div>
    </div>
  );
}
