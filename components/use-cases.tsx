"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { prefillContact } from "@/lib/contact";
import { ArrowUpRight, ChevronDown, UserCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import { UseCaseScreen } from "@/components/use-case-screen";

export type UseCase = {
  area: string;
  title: string;
  problem: string;
  build: string[];
  outcome: string;
  stack: string[];
};

function Detail({ item, approver }: { item: UseCase; approver?: string }) {
  return (
    <div className="log-line">
      <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2 xl:grid-cols-1 2xl:grid-cols-2">
        <div>
          <p className="label">The problem</p>
          <p className="copy mt-2">{item.problem}</p>
        </div>
        <div>
          <p className="label">What I build</p>
          <ul className="check-list mt-2 space-y-2 text-[0.9375rem] text-muted-foreground">
            {item.build.map((b) => (
              <li key={b}>
                <span className="mt-[0.6rem] size-1.5 flex-shrink-0 rounded-full bg-[var(--c-500)]" />
                {b}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="card-inset mt-6 p-4 sm:p-5">
        <p className="label">What changes</p>
        <p className="mt-2 text-[1.0625rem] font-medium leading-relaxed">{item.outcome}</p>
      </div>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
        <div className="flex flex-wrap items-center gap-2">
          {approver && (
            <span className="badge h-7">
              <UserCheck className="size-3.5" /> Approves: {approver}
            </span>
          )}
          {item.stack.map((s) => (
            <span key={s} className="chip">
              {s}
            </span>
          ))}
        </div>
        <a href="#contact" onClick={() => prefillContact(item.title)} className="link-arrow">
          Discuss this use case
          <ArrowUpRight />
        </a>
      </div>
    </div>
  );
}

/** Master–detail on desktop; an accordion on small screens. */
export function UseCases({ items, approvers = {} }: { items: UseCase[]; approvers?: Record<string, string> }) {
  const [active, setActive] = useState(0);
  const item = items[active];
  const rowRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [pill, setPill] = useState<{ top: number; height: number } | null>(null);

  // the highlight glides to the chosen tab (desktop list)
  useLayoutEffect(() => {
    const place = () => {
      const el = rowRefs.current[active];
      if (el && el.offsetParent) setPill({ top: el.offsetTop, height: el.offsetHeight });
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [active]);

  return (
    <div className="card grid overflow-hidden lg:grid-cols-[22rem_1fr]">
      <div className="relative divide-y divide-line lg:divide-y-0 lg:space-y-1 lg:border-r lg:border-line lg:bg-well lg:p-3">
        {pill && (
          <span
            aria-hidden="true"
            className="uc-pill pointer-events-none absolute inset-x-3 hidden rounded-xl bg-card shadow-e2 ring-1 ring-[var(--card-ring)] lg:block"
            style={{ top: pill.top, height: pill.height }}
          />
        )}
        {items.map((u, i) => {
          const on = i === active;
          return (
            <div key={u.title}>
              <button
                ref={(el) => {
                  rowRefs.current[i] = el;
                }}
                type="button"
                aria-expanded={on}
                aria-controls="use-case-panel"
                onClick={() => setActive(i)}
                className={cn(
                  "ctl-row flex w-full items-center gap-4 px-5 py-4 text-left transition-[background,box-shadow] duration-200 lg:rounded-xl lg:px-4 lg:py-3.5",
                  "relative", !on && "lg:hover:bg-card/50",
                )}
              >
                <span className={cn("ctl-num font-mono text-xs tabular-nums transition-colors duration-200", on ? "text-primary" : "text-faint")}>0{i + 1}</span>
                <span className="min-w-0 flex-1">
                  <span className="label block !text-[0.6875rem]">{u.area}</span>
                  <span className="mt-1 block font-display text-[1.0625rem] font-semibold leading-snug tracking-tight">{u.title}</span>
                </span>
                <ChevronDown className={cn("ctl-chevron-x size-4 flex-shrink-0 text-faint transition-transform duration-200 lg:-rotate-90", on && "rotate-180 text-primary lg:-rotate-90")} />
              </button>
              {on && (
                <div className="px-5 pb-6 pt-1 lg:hidden">
                  <Detail item={u} approver={approvers[u.title]} />
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div id="use-case-panel" className="hidden p-8 lg:block lg:min-h-[30rem] xl:p-10">
        <p className="kicker">{item.area}</p>
        <h3 className="mb-7 mt-4 text-[1.75rem]">{item.title}</h3>
        <div className="grid gap-8 xl:grid-cols-[1fr_19rem] xl:gap-10">
          <Detail key={item.title} item={item} approver={approvers[item.title]} />
          <div className="hidden xl:block">
            <p className="label mb-3">What you see</p>
            <UseCaseScreen key={item.title} title={item.title} />
          </div>
        </div>
      </div>
    </div>
  );
}
