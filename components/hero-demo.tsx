"use client";

import { useEffect, useRef, useState } from "react";
import { Check, FileText, Mail, Sparkles, UserPlus } from "lucide-react";
import { cn } from "@/lib/utils";

type Scene = {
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
    icon: Mail,
    source: "Inbox",
    from: "Anna, Brightline GmbH",
    text: "Invoice #4821 looks wrong, we were charged twice?",
    draft: "Found the duplicate line. Drafted an apology with a €89 refund and credit note.",
    action: "Approve & send",
    done: "Sent. Refund queued.",
  },
  {
    icon: UserPlus,
    source: "Website form",
    from: "Marko, 40-person SaaS",
    text: "We need help automating our customer onboarding.",
    draft: "Good fit. Drafted a personal reply with three meeting slots this week.",
    action: "Approve & send",
    done: "Answered in 9 seconds.",
  },
  {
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
  const shown = phase !== "in";

  return (
    <div className="hero-demo relative rounded-[1.5rem] border border-line bg-card/90 p-5 shadow-e4 backdrop-blur sm:p-6" aria-live="polite">
      {/* incoming */}
      <div key={`in-${i}`} className="step-rise flex items-start gap-3.5">
        <span className="flex size-10 flex-shrink-0 items-center justify-center rounded-xl bg-secondary text-foreground">
          <Icon className="size-[1.125rem]" />
        </span>
        <div className="min-w-0">
          <p className="text-[0.8125rem] text-muted-foreground">
            {s.source} · <span className="font-medium text-foreground">{s.from}</span>
          </p>
          <p className="mt-1 text-[1rem] leading-snug">{s.text}</p>
        </div>
      </div>

      {/* AI */}
      <div className="ml-5 mt-3 h-5 border-l border-dashed border-primary/50" aria-hidden="true" />
      <div
        className={cn(
          "min-h-[7.25rem] rounded-2xl border p-4 transition-colors duration-500 sm:min-h-[6.5rem]",
          shown ? "border-primary/35 bg-[rgba(34,211,234,0.07)]" : "border-line bg-transparent",
        )}
      >
        <p className="flex items-center gap-2 text-[0.8125rem] font-medium text-primary">
          <Sparkles className={cn("size-4", phase === "thinking" && "animate-pulse")} />
          {phase === "in" ? "Waiting" : phase === "thinking" ? "Reading and checking your systems" : "Prepared for you"}
        </p>
        {phase === "thinking" && (
          <div className="mt-3 space-y-2" aria-hidden="true">
            <div className="shimmer h-2.5 w-11/12 rounded-full" />
            <div className="shimmer h-2.5 w-3/4 rounded-full" />
          </div>
        )}
        {(phase === "ready" || phase === "done") && (
          <p key={`d-${i}`} className="step-rise mt-2 text-[1rem] leading-relaxed">
            {s.draft}
          </p>
        )}
      </div>

      {/* person */}
      <div className="mt-4 flex min-h-11 items-center justify-end gap-3 sm:justify-between">
        <p className="text-[0.8125rem] text-muted-foreground max-sm:hidden">Nothing goes out without you.</p>
        {phase === "done" ? (
          <span className="step-rise inline-flex h-10 flex-shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[var(--success-soft,#e5f6ee)] px-4 text-sm font-semibold text-[var(--success)]">
            <Check className="size-4" strokeWidth={2.5} /> {s.done}
          </span>
        ) : (
          <button
            type="button"
            disabled={phase !== "ready"}
            onClick={() => setPhase("done")}
            className={cn(
              "inline-flex h-10 flex-shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-4 text-sm font-semibold transition-all duration-300",
              phase === "ready"
                ? "bg-foreground text-background shadow-e2 hover:-translate-y-px"
                : "bg-secondary text-muted-foreground",
            )}
          >
            <Check className="size-4" strokeWidth={2.5} /> {s.action}
          </button>
        )}
      </div>

      {/* progress dots */}
      <div className="mt-5 flex justify-center gap-1.5" aria-hidden="true">
        {scenes.map((_, d) => (
          <span key={d} className={cn("h-1.5 rounded-full transition-all duration-300", d === i ? "w-5 bg-primary" : "w-1.5 bg-[var(--n-200,#dbe2e8)]")} />
        ))}
      </div>
    </div>
  );
}
