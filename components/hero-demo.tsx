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

type Phase = "in" | "thinking" | "typing" | "aim" | "press" | "done";

/** Hero widget: one thing arrives, AI drafts the work, a cursor approves it. Cycles on its own, pauses on hover. */
export function HeroDemo() {
  const [i, setI] = useState(0);
  const [phase, setPhase] = useState<Phase>("in");
  const [typed, setTyped] = useState(0);
  const [hover, setHover] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [cursor, setCursor] = useState<{ x: number; y: number } | null>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);

  const s = scenes[i];

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setReduced(true);
      setPhase("aim");
      setTyped(Infinity);
    }
  }, []);

  // the timeline: each phase hands over to the next; hovering the card holds it
  useEffect(() => {
    if (reduced || hover) return;
    if (phase === "typing") {
      if (typed >= s.draft.length) {
        setPhase("aim");
        return;
      }
      const id = window.setTimeout(() => setTyped((n) => n + 2), 22);
      return () => window.clearTimeout(id);
    }
    const next: Partial<Record<Phase, [Phase, number]>> = {
      in: ["thinking", 900],
      thinking: ["typing", 1300],
      aim: ["press", 1250],
      press: ["done", 260],
      done: ["in", 2400],
    };
    const step = next[phase];
    if (!step) return;
    const id = window.setTimeout(() => {
      if (step[0] === "in") {
        setI((v) => (v + 1) % scenes.length);
        setTyped(0);
      }
      setPhase(step[0]);
    }, step[1]);
    return () => window.clearTimeout(id);
  }, [phase, hover, reduced, typed, s.draft.length]);

  // the cursor glides from the corner to the approve button
  useEffect(() => {
    if (reduced) return;
    const box = boxRef.current;
    if (phase === "in" && box) setCursor({ x: box.clientWidth - 28, y: box.clientHeight + 24 });
    if (phase === "aim") {
      const raf = requestAnimationFrame(() => {
        const b = btnRef.current?.getBoundingClientRect();
        const c = boxRef.current?.getBoundingClientRect();
        if (b && c) setCursor({ x: b.left - c.left + b.width * 0.62, y: b.top - c.top + b.height * 0.6 });
      });
      return () => cancelAnimationFrame(raf);
    }
  }, [phase, reduced]);

  const Icon = s.icon;
  const stage = { in: 0, thinking: 1, typing: 1, aim: 2, press: 2, done: 3 }[phase];
  const drafting = phase === "typing" || phase === "aim" || phase === "press" || phase === "done";
  const canApprove = phase === "aim" || phase === "press";
  const showCursor = !reduced && (phase === "thinking" || phase === "typing" || phase === "aim" || phase === "press");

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
    <div
      ref={boxRef}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className="hero-demo relative overflow-hidden rounded-[1.75rem] border border-line bg-card/95 shadow-e4 backdrop-blur"
      aria-live="polite"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/70 to-transparent" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 size-64 rounded-full bg-[radial-gradient(closest-side,rgba(34,211,234,0.16),transparent)]" />

      {/* window bar */}
      <div className="relative flex items-center justify-between gap-4 border-b border-line bg-[var(--n-25)]/70 px-5 py-3">
        <div className="flex items-center gap-4">
          <span aria-hidden="true" className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-[var(--n-200)]" />
            <span className="size-2.5 rounded-full bg-[var(--n-200)]" />
            <span className="size-2.5 rounded-full bg-[var(--n-200)]" />
          </span>
          <span className="flex items-center gap-2 text-[0.8125rem] font-semibold">
            <span className="flex size-5 items-center justify-center rounded-md bg-gradient-to-br from-[var(--c-400)] to-[var(--blue)] text-white">
              <Sparkles className="size-3" />
            </span>
            AI assistant
            <span className="font-normal text-faint">· {s.source}</span>
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="hidden font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-faint sm:inline">Sample data</span>
          <span className="flex gap-1.5" aria-hidden="true">
            {scenes.map((_, d) => (
              <span key={d} className={cn("h-1.5 rounded-full transition-all duration-300", d === i ? "w-5 bg-primary" : "w-1.5 bg-[var(--n-200)]")} />
            ))}
          </span>
        </div>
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
            {drafting && (
              <div key={`d-${i}`} className="step-rise">
                <div className="flex flex-wrap gap-1.5">
                  {s.checks.map((c) => (
                    <span key={c} className="inline-flex items-center gap-1 rounded-full bg-card px-2 py-0.5 text-[0.6875rem] font-medium text-muted-foreground ring-1 ring-line">
                      <Check className="size-3 text-primary" strokeWidth={3} /> {c}
                    </span>
                  ))}
                </div>
                <p className="mt-2.5 text-[0.9375rem] leading-relaxed">
                  {s.draft.slice(0, typed)}
                  {phase === "typing" && <span aria-hidden="true" className="caret" />}
                  <span className="sr-only">{typed < s.draft.length ? s.draft : ""}</span>
                </p>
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
                ref={btnRef}
                type="button"
                disabled={!canApprove}
                onClick={() => setPhase("done")}
                className={cn(
                  "inline-flex h-10 flex-shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-4 text-sm font-semibold transition-all duration-300",
                  canApprove ? "bg-foreground text-background shadow-e2 hover:-translate-y-px" : "bg-secondary text-faint",
                  phase === "press" && "scale-[0.95]",
                )}
              >
                <Check className="size-4" strokeWidth={2.5} /> {s.action}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* the approving hand */}
      {cursor && (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className={cn("demo-cursor", showCursor ? "opacity-100" : "opacity-0", phase === "press" && "is-press")}
          style={{ ["--x" as string]: `${cursor.x}px`, ["--y" as string]: `${cursor.y}px` }}
        >
          <path d="M5 3.2v15.6l4.3-4.1 2.8 6.2 2.6-1.2-2.8-6.1h5.9L5 3.2z" fill="#0f1a26" stroke="#fff" strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
      )}
    </div>
  );
}
