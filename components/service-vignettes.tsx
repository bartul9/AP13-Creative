/**
 * Small, decorative UI vignettes that show what each service looks like in
 * use. Pure markup + CSS, hidden from assistive tech, illustrative content.
 */
import type { ReactNode } from "react";
import { Check, FileText, Search, Sparkles, User } from "lucide-react";
import { cn } from "@/lib/utils";

function Stage({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div aria-hidden="true" className={cn("well flex h-52 items-center justify-center p-5", className)}>
      <div className="relative w-full">{children}</div>
    </div>
  );
}

const mini = "rounded-lg border border-line bg-card shadow-e1";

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
        {rows.map((r) => (
          <div key={r} className="flex h-9 items-center gap-2.5 px-3 text-[0.8125rem]">
            <span className="flex size-4 items-center justify-center rounded-full bg-accent text-primary">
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
  const rows: [string, string, number][] = [
    ["Support inbox triage", "High", 0.92],
    ["Invoice data entry", "High", 0.8],
    ["Lead research", "Medium", 0.6],
    ["Weekly reporting", "Medium", 0.48],
  ];
  return (
    <Stage>
      <div className={cn(mini, "mx-auto max-w-sm space-y-2.5 p-3.5")}>
        {rows.map(([label, v, w], i) => (
          <div key={label}>
            <div className="flex items-center justify-between text-[0.8125rem]">
              <span>{label}</span>
              <span className={cn("font-mono text-[0.6875rem] font-medium uppercase tracking-[0.06em] text-primary", i === 0 && "v-pop inline-block")}>{v}</span>
            </div>
            <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-[var(--n-100)]">
              <div className="bar-fill h-full rounded-full bg-gradient-to-r from-[var(--c-500)] to-[var(--blue)]" style={{ ["--w" as string]: w, ["--i" as string]: i }} />
            </div>
          </div>
        ))}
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

export function ServiceVignette({ id }: { id: string }) {
  const V = map[id] ?? Fallback;
  return <V />;
}

