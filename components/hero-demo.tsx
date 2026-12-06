"use client";

import { useEffect, useRef, useState } from "react";
import { Check, FileText, Mail, Sparkles, UserPlus } from "lucide-react";
import { cn } from "@/lib/utils";

type Scene = {
  checks: string[];
  icon: typeof Mail;
  source: string;
  from: string;
  text: string;
  draft: string;
  action: string;
  done: string;
};

const scenes: Scene[] = [
  {
    checks: ["CRM", "Billing"],
    icon: Mail,
    source: "Inbox",
    from: "Anna, Brightline GmbH",
    text: "Invoice #4821 looks wrong, we were charged twice?",
    draft: "Found the duplicate line. Drafted an apology with a €89 refund and credit note.",
    action: "Approve & send",
    done: "Sent. Refund queued.",
  },
  {
    checks: ["CRM", "Calendar"],
    icon: UserPlus,
    source: "Website form",
    from: "Marko, 40-person SaaS",
    text: "We need help automating our customer onboarding.",
    draft: "Good fit. Drafted a personal reply with three meeting slots this week.",
    action: "Approve & send",
    done: "Answered in 9 seconds.",
  },
  {
    checks: ["Policy docs", "Contracts"],
    icon: FileText,
    source: "Upload",
    from: "supplier_contract.pdf",
    text: "14 pages, sent by procurement for review.",
    draft: "Three clauses differ from your policy. Summary and flags are ready.",
    action: "Approve & log",
    done: "Logged. Legal notified.",
  },
];

type Phase = "in" | "thinking" | "ready" | "done";

/** Hero widget: one thing arrives, AI prepares the work, a person approves. Cycles on its own. */
export function HeroDemo() {
  const [i, setI] = useState(0);
  const [phase, setPhase] = useState<Phase>("in");
  const reduced = useRef(false);

  useEffect(() => {
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced.current) setPhase("ready");
  }, []);

  useEffect(() => {
    if (reduced.current) return;
    const next: Record<Phase, [Phase, number]> = {
      in: ["thinking", 900],
      thinking: ["ready", 1500],
      ready: ["done", 3200],
      done: ["in", 2200],
    };
    const [to, ms] = next[phase];
    const id = window.setTimeout(() => {
      if (to === "in") setI((v) => (v + 1) % scenes.length);
      setPhase(to);
    }, ms);
    return () => window.clearTimeout(id);
  }, [phase]);

  const s = scenes[i];
  const Icon = s.icon;
  const stage = { in: 0, thinking: 1, ready: 2, done: 3 }[phase];
  const ready = phase === "ready" || phase === "done";

  const Node = ({ n, label }: { n: number; label: string }) => (
    <div className="flex items-center gap-3">
      <span
        className={cn(
          "relative z-10 flex size-7 flex-shrink-0 items-center justify-center rounded-full border text-xs font-semibold transition-all duration-500",
          stage > n
            ? "border-transparent bg-primary text-[var(--n-950,#06121a)]"
            : stage === n
              ? "border-primary bg-card text-primary shadow-[0_0_0_5px_rgba(34,211,234,0.14)]"
              : "border-line bg-card text-faint",
        )}
      >
        {stage > n ? <Check className="size-3.5" strokeWidth={3} /> : n + 1}
      </span>
      <span className={cn("text-[0.8125rem] font-medium transition-colors", stage >= n ? "text-foreground" : "text-faint")}>{label}</span>
    </div>
  );

  return (
    <div className="hero-demo relative overflow-hidden rounded-[1.75rem] border border-line bg-card/95 shadow-e4 backdrop-blur" aria-live="polite">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/70 to-transparent" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 size-64 rounded-full bg-[radial-gradient(closest-side,rgba(34,211,234,0.16),transparent)]" />

      {/* header */}
      <div className="relative flex items-center justify-between border-b border-line px-6 py-4">
        <div className="flex items-center gap-3">
          <span className="flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--c-400,#3fe0f0)] to-[var(--blue,#3f7bff)] text-white shadow-e2">
            <Sparkles className="size-4" />
          </span>
          <div>
            <p className="text-sm font-semibold leading-tight">Your AI assistant</p>
            <p className="text-xs text-muted-foreground">Connected to your tools</p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--success-soft,#e6f7ed)] px-2.5 py-1 text-xs font-medium text-[var(--success-text,#0b7a3b)]">
          <span className="size-1.5 animate-pulse rounded-full bg-current" /> Live demo
        </span>
      </div>

      <div className="relative space-y-5 px-6 pb-6 pt-6">
        {/* rail */}
        <div aria-hidden="true" className="absolute bottom-[5.6rem] left-[2.3rem] top-[2.4rem] w-px bg-line">
          <div className="w-px bg-primary transition-all duration-700" style={{ height: `${Math.min(stage, 2) * 50}%` }} />
        </div>

        {/* 1. arrives */}
        <div>
          <Node n={0} label="Something arrives" />
          <div key={`in-${i}`} className="step-rise ml-10 mt-3 flex items-start gap-3 rounded-2xl border border-line bg-background/60 p-4">
            <span className="flex size-9 flex-shrink-0 items-center justify-center rounded-lg bg-secondary text-foreground">
              <Icon className="size-4" />
            </span>
            <div className="min-w-0">
              <p className="text-xs text-muted-foreground">
                {s.source} · <span className="font-medium text-foreground">{s.from}</span>
              </p>
              <p className="mt-1 text-[0.9375rem] leading-snug">{s.text}</p>
            </div>
          </div>
        </div>

        {/* 2. AI prepares */}
        <div>
          <Node n={1} label="AI does the work" />
          <div
            className={cn(
              "ml-10 mt-3 min-h-[7.5rem] rounded-2xl border p-4 transition-all duration-500",
              stage >= 1 ? "border-primary/40 bg-gradient-to-br from-[rgba(34,211,234,0.09)] to-[rgba(63,123,255,0.06)]" : "border-dashed border-line",
            )}
          >
            {stage === 0 && <p className="text-[0.8125rem] text-faint">Waiting for the next task…</p>}
            {phase === "thinking" && (
              <div className="space-y-2.5" aria-hidden="true">
                <p className="flex items-center gap-2 text-[0.8125rem] font-medium text-primary">
                  <Sparkles className="size-3.5 animate-pulse" /> Checking {s.checks.join(" and ")}
                </p>
                <div className="shimmer h-2.5 w-11/12 rounded-full" />
                <div className="shimmer h-2.5 w-2/3 rounded-full" />
              </div>
            )}
            {ready && (
              <div key={`d-${i}`} className="step-rise">
                <div className="flex flex-wrap gap-1.5">
                  {s.checks.map((c) => (
                    <span key={c} className="inline-flex items-center gap-1 rounded-full bg-card px-2 py-0.5 text-[0.6875rem] font-medium text-muted-foreground ring-1 ring-line">
                      <Check className="size-3 text-primary" strokeWidth={3} /> {c}
                    </span>
                  ))}
                </div>
                <p className="mt-2.5 text-[0.9375rem] leading-relaxed">{s.draft}</p>
              </div>
            )}
          </div>
        </div>

        {/* 3. you approve */}
        <div>
          <Node n={2} label="You approve" />
          <div className="ml-10 mt-3 flex min-h-11 items-center justify-between gap-3">
            <p className="text-[0.8125rem] text-muted-foreground max-sm:hidden">Nothing goes out without you.</p>
            {phase === "done" ? (
              <span className="step-rise inline-flex h-10 flex-shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[var(--success-soft,#e6f7ed)] px-4 text-sm font-semibold text-[var(--success-text,#0b7a3b)]">
                <Check className="size-4" strokeWidth={2.5} /> {s.done}
              </span>
            ) : (
              <button
                type="button"
                disabled={phase !== "ready"}
                onClick={() => setPhase("done")}
                className={cn(
                  "inline-flex h-10 flex-shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-4 text-sm font-semibold transition-all duration-300",
                  phase === "ready" ? "bg-foreground text-background shadow-e2 hover:-translate-y-px" : "bg-secondary text-faint",
                )}
              >
                <Check className="size-4" strokeWidth={2.5} /> {s.action}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* footer */}
      <div className="flex items-center justify-between border-t border-line px-6 py-3.5">
        <span className="text-xs text-faint">Example run with sample data</span>
        <div className="flex gap-1.5" aria-hidden="true">
          {scenes.map((_, d) => (
            <span key={d} className={cn("h-1.5 rounded-full transition-all duration-300", d === i ? "w-5 bg-primary" : "w-1.5 bg-[var(--n-200,#dbe2e8)]")} />
          ))}
        </div>
      </div>
    </div>
  );
}
