/**
 * Small, decorative UI vignettes that show what each service looks like in
 * use. Pure markup + CSS, hidden from assistive tech, illustrative content.
 */
import type { ReactNode } from "react";
import { Check, FileText, Search, Sparkles, User } from "lucide-react";
import { cn } from "@/lib/utils";

function Stage({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("stage-inner relative w-full", className)}>{children}</div>;
}

const mini = "glass rounded-lg";

function Integrations() {
  const left = ["Inbox", "CRM", "ERP"];
  const right = ["Summary", "Routed", "Filled form"];
  return (
    <Stage>
      <div className="mx-auto grid max-w-md grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-0">
        <div className="space-y-2.5">
          {left.map((l) => (
            <div key={l} className={cn(mini, "flex h-9 items-center gap-2 px-3 text-[0.8125rem] font-medium")}>
              <span className="size-1.5 flex-shrink-0 rounded-full bg-[var(--success)]" />
              <span className="truncate">{l}</span>
            </div>
          ))}
        </div>
        <div className="relative flex w-16 items-center justify-center sm:w-48">
          <svg viewBox="0 0 192 120" preserveAspectRatio="none" className="absolute inset-0 h-full w-full text-[var(--c-500)]" fill="none">
            {["M0 18 C50 18 50 60 76 60", "M0 60 H76", "M0 102 C50 102 50 60 76 60", "M116 60 C142 60 142 18 192 18", "M116 60 H192", "M116 60 C142 60 142 102 192 102"].map((d) => (
              <path key={d} d={d} stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke" className="dash-flow" opacity="0.7" />
            ))}
          </svg>
          <div className="v-pop relative my-9 flex size-11 items-center justify-center rounded-xl bg-[var(--n-900)] text-[var(--c-300)] shadow-glow">
            <Sparkles className="size-5" />
          </div>
        </div>
        <div className="space-y-2.5">
          {right.map((l) => (
            <div key={l} className={cn(mini, "flex h-9 items-center gap-2 px-2.5 text-[0.8125rem] font-medium sm:px-3")}>
              <Check className="hidden size-3.5 flex-shrink-0 text-primary sm:block" strokeWidth={3} />
              <span className="truncate">{l}</span>
            </div>
          ))}
        </div>
      </div>
    </Stage>
  );
}

function Automation() {
  const rows = ["Read new order email", "Match customer in CRM", "Draft ERP entry"];
  return (
    <Stage>
      <div className={cn(mini, "mx-auto max-w-xs divide-y divide-line overflow-hidden")}>
        {rows.map((r, k) => (
          <div key={r} className="flex h-9 items-center gap-2.5 px-3 text-[0.8125rem]">
            <span className="v-tick flex size-4 items-center justify-center rounded-full bg-accent text-primary" style={{ ["--k" as string]: k }}>
              <Check className="size-2.5" strokeWidth={3.5} />
            </span>
            {r}
          </div>
        ))}
        <div className="flex h-11 items-center justify-between gap-2 bg-warn-soft px-3 text-[0.8125rem] font-semibold text-warn">
          Post to ERP?
          <span className="v-pop inline-block rounded-md bg-[var(--n-900)] px-2.5 py-1 text-xs font-semibold text-white">Approve</span>
        </div>
      </div>
    </Stage>
  );
}

function Knowledge() {
  return (
    <Stage>
      <div className="mx-auto max-w-xs space-y-2.5">
        <div className={cn(mini, "flex h-9 items-center gap-2 px-3 text-[0.8125rem] text-muted-foreground")}>
          <Search className="size-3.5 flex-shrink-0" />
          <span className="truncate">Refund window for EU orders?</span>
        </div>
        <div className={cn(mini, "p-3 text-[0.8125rem] leading-relaxed")}>
          30 days from delivery, 14 for opened items.
          <div className="v-pop mt-2.5 flex flex-wrap gap-1.5">
            {["policy.pdf · p.4", "faq.md"].map((c, i) => (
              <span key={c} className="inline-flex items-center gap-1 rounded-md bg-accent px-1.5 py-0.5 font-mono text-[0.6875rem] font-medium text-accent-foreground">
                <FileText className="size-3" />[{i + 1}] {c}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Stage>
  );
}

function Assistants() {
  return (
    <Stage>
      <div className="mx-auto max-w-xs space-y-2.5 text-[0.8125rem]">
        <div className={cn(mini, "mr-10 rounded-bl-sm px-3 py-2")}>Can I move my booking to Friday?</div>
        <div className="v-pop ml-10 rounded-lg rounded-br-sm bg-[var(--n-900)] px-3 py-2 text-white shadow-e2">
          Yes. 10:00 or 14:30 are free. Which one?
        </div>
        <div className="flex items-center gap-2.5 pl-1 text-primary">
          <span className="eq flex h-5 items-center gap-[3px]">
            {[10, 18, 12, 20, 8, 16, 11].map((h, i) => (
              <span key={i} style={{ height: h, ["--i" as string]: i }} />
            ))}
          </span>
          <span className="font-mono text-[0.6875rem] font-medium uppercase tracking-[0.08em] text-faint">Voice · chat · WhatsApp</span>
        </div>
      </div>
    </Stage>
  );
}

function Products() {
  return (
    <Stage>
      <div className={cn(mini, "mx-auto max-w-xs overflow-hidden")}>
        <div className="flex h-7 items-center gap-1.5 border-b border-line bg-secondary px-2.5">
          <span className="size-1.5 rounded-full bg-[var(--n-300)]" />
          <span className="size-1.5 rounded-full bg-[var(--n-300)]" />
          <span className="size-1.5 rounded-full bg-[var(--n-300)]" />
        </div>
        <div className="grid grid-cols-[4.5rem_1fr]">
          <div className="space-y-1.5 border-r border-line p-2.5">
            <div className="h-2 rounded bg-[var(--n-100)]" />
            <div className="h-2 w-4/5 rounded bg-[var(--c-200)]" />
            <div className="h-2 w-3/5 rounded bg-[var(--n-100)]" />
            <div className="h-2 w-4/5 rounded bg-[var(--n-100)]" />
          </div>
          <div className="space-y-2 p-2.5">
            <div className="v-pop flex w-fit items-center gap-1.5 text-[0.75rem] font-semibold text-primary">
              <Sparkles className="size-3.5" /> Generating
            </div>
            <div className="h-2 rounded bg-[var(--n-100)]" />
            <div className="h-2 w-11/12 rounded bg-[var(--n-100)]" />
            <div className="h-2 w-2/3 rounded bg-gradient-to-r from-[var(--c-300)] to-transparent" />
          </div>
        </div>
      </div>
    </Stage>
  );
}

function Strategy() {
  // effort vs impact matrix: where each candidate task lands
  const quads: [string, boolean][] = [
    ["Quick wins", true],
    ["Big bets", false],
    ["Nice to have", false],
    ["Skip", false],
  ];
  const dots: [number, number, boolean][] = [
    [22, 26, true],
    [36, 38, true],
    [70, 22, false],
    [28, 72, false],
    [78, 70, false],
  ];
  return (
    <Stage>
      <div className={cn(mini, "relative mx-auto max-w-sm p-3")}>
        <div className="relative grid h-28 grid-cols-2 grid-rows-2 gap-1.5">
          {quads.map(([label, on]) => (
            <div
              key={label}
              className={cn(
                "rounded-lg px-2 py-1.5 font-mono text-[0.625rem] font-medium uppercase tracking-[0.06em]",
                on ? "bg-[var(--c-50,#e6fbfd)] text-primary ring-1 ring-primary/40" : "bg-[var(--n-50,#f4f6f8)] text-faint",
              )}
            >
              {label}
            </div>
          ))}
          {dots.map(([x, y, hot], i) => (
            <span
              key={i}
              className={cn("absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full", hot ? "bg-primary shadow-[0_0_0_4px_rgba(34,211,234,0.18)]" : "bg-[var(--n-300,#c3ccd4)]", i === 0 && "v-pop")}
              style={{ left: `${x}%`, top: `${y}%` }}
            />
          ))}
        </div>
        <div className="mt-2 flex justify-between font-mono text-[0.625rem] uppercase tracking-[0.06em] text-faint">
          <span>Low effort</span>
          <span>High effort</span>
        </div>
      </div>
    </Stage>
  );
}

function Fallback() {
  return (
    <Stage>
      <div className="mx-auto flex size-12 items-center justify-center rounded-xl bg-[var(--n-900)] text-[var(--c-300)]">
        <User className="size-5" />
      </div>
    </Stage>
  );
}

const map: Record<string, () => ReactNode> = {
  integrations: Integrations,
  automation: Automation,
  knowledge: Knowledge,
  assistants: Assistants,
  products: Products,
  strategy: Strategy,
};

/** per-service HUD label and the two light colours its stage glows in */
const meta: Record<string, { label: string; a: string; b: string }> = {
  integrations: { label: "Integrations", a: "34 211 234", b: "63 123 255" },
  automation: { label: "Agents", a: "63 123 255", b: "34 211 234" },
  knowledge: { label: "Knowledge", a: "139 107 255", b: "34 211 234" },
  assistants: { label: "Assistants", a: "34 211 234", b: "139 107 255" },
  products: { label: "Products", a: "63 123 255", b: "139 107 255" },
  strategy: { label: "Strategy", a: "34 211 234", b: "18 161 80" },
};

export function ServiceVignette({ id, index, className }: { id: string; index: number; className?: string }) {
  const V = map[id] ?? Fallback;
  const m = meta[id] ?? { label: id, a: "34 211 234", b: "63 123 255" };
  return (
    <div
      aria-hidden="true"
      className={cn("well stage flex h-56 items-center justify-center px-5 pb-5 pt-11", className)}
      style={{ ["--sa" as string]: m.a, ["--sb" as string]: m.b, ["--si" as string]: index }}
    >
      <span className="stage-aura" />
      <span className="stage-scan" />
      <span className="stage-corners" />
      <span className="stage-hud">
        <span>
          <b>{String(index + 1).padStart(2, "0")}</b>
          {m.label}
        </span>
        <span className="stage-live">
          <i />
          Running
        </span>
      </span>
      <V />
      <span className="stage-shine" />
    </div>
  );
}
