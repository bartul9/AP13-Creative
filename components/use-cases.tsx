"use client";

import { useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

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
    <div className="step-in">
      <div className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
        <div>
          <h4 className="text-[0.9375rem] font-semibold">The problem</h4>
          <p className="t-body mt-1.5">{item.problem}</p>
        </div>
        <div>
          <h4 className="text-[0.9375rem] font-semibold">What I build</h4>
          <ul className="ticks t-body mt-1.5 space-y-1.5">
            {item.build.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </div>
      </div>
      <p className="mt-7 border-t border-rule pt-5 text-[1.125rem] font-medium leading-relaxed">{item.outcome}</p>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
        {approver && (
          <p className="flex items-center gap-2.5 text-[0.9375rem]">
            <span className="station station-human size-3.5 border-[3.5px]" aria-hidden="true" />
            <span>
              <span className="font-semibold text-human-ink">Signs off:</span> {approver}
            </span>
          </p>
        )}
        <Link href={`/contact?topic=${encodeURIComponent(item.title)}`} className="link">
          Talk about this one
        </Link>
      </div>
    </div>
  );
}

/** Master–detail on desktop; an accordion on small screens. */
export function UseCases({ items, approvers = {} }: { items: UseCase[]; approvers?: Record<string, string> }) {
  const [active, setActive] = useState(0);
  const item = items[active];

  return (
    <div className="grid border-b border-rule lg:grid-cols-12 lg:gap-x-16">
      <div className="lg:col-span-4">
        {items.map((u, i) => {
          const on = i === active;
          return (
            <div key={u.title}>
              <button
                type="button"
                aria-expanded={on}
                aria-controls="use-case-panel"
                onClick={() => setActive(i)}
                className="row flex w-full items-center gap-4 px-1 py-4 text-left"
              >
                <span className={cn("station size-4 border-[4px]", on && "station-fill")} aria-hidden="true" />
                <span className="min-w-0 flex-1">
                  <span className="t-small block">{u.area}</span>
                  <span className={cn("mt-0.5 block font-semibold leading-snug", on ? "text-foreground" : "text-foreground/80")}>{u.title}</span>
                </span>
              </button>
              {on && (
                <div className="px-1 pb-8 pt-2 lg:hidden">
                  <Detail item={u} approver={approvers[u.title]} />
                </div>
              )}
            </div>
          );
        })}
      </div>
      <div id="use-case-panel" className="hidden border-t border-rule py-8 lg:col-span-8 lg:block">
        <h3 className="t-h3 mb-6">{item.title}</h3>
        <Detail key={item.title} item={item} approver={approvers[item.title]} />
      </div>
    </div>
  );
}
