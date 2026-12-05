"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import type { UseCase } from "@/components/use-cases";

export function UseCaseLedger({
  items,
  approvers,
}: {
  items: UseCase[];
  approvers: Record<string, string>;
}) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="border-b border-strong">
      <div className="hidden grid-cols-[4rem_1.2fr_1.4fr_1fr_2.5rem] gap-6 border-b border-strong py-3 font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground md:grid">
        <span>No.</span>
        <span>Task</span>
        <span>What gets built</span>
        <span>Who approves</span>
        <span />
      </div>
      <div className="ledger">
        {items.map((item, i) => {
          const isOpen = open === i;
          return (
            <div key={item.title} className={cn("ledger-row", isOpen && "bg-card")}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group grid w-full grid-cols-[2.5rem_1fr_2.5rem] items-start gap-4 py-5 text-left md:grid-cols-[4rem_1.2fr_1.4fr_1fr_2.5rem] md:gap-6 md:py-6"
              >
                <span className="pt-1 font-mono text-sm text-muted-foreground">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>
                  <span className="block font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground">
                    {item.area}
                  </span>
                  <span className="mt-1 block font-display text-[1.45rem] font-semibold leading-tight tracking-[-0.02em] md:text-[1.6rem]">
                    {item.title}
                  </span>
                </span>
                <span className="hidden pt-1 text-[15px] leading-snug md:block">
                  {item.build[0]}, {item.build[1].charAt(0).toLowerCase() + item.build[1].slice(1)}.
                </span>
                <span className="hidden pt-1 text-[15px] leading-snug text-muted-foreground md:block">
                  {approvers[item.title]}
                </span>
                <span
                  className={cn(
                    "flex size-9 items-center justify-center border transition-transform duration-300",
                    isOpen ? "rotate-45 border-strong bg-marker text-ink" : "border-border group-hover:border-strong",
                  )}
                >
                  <Plus className="size-4" />
                </span>
              </button>

              <div
                className={cn(
                  "grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                )}
              >
                <div className="overflow-hidden">
                  <div className="grid gap-6 pb-8 pl-[3.5rem] pr-2 md:grid-cols-3 md:pl-[5.5rem]">
                    <div>
                      <p className="label-caps mb-2">The problem</p>
                      <p className="text-[15px] leading-relaxed">{item.problem}</p>
                    </div>
                    <div>
                      <p className="label-caps mb-2">What I build</p>
                      <ul className="space-y-1.5 text-[15px]">
                        {item.build.map((b) => (
                          <li key={b} className="flex gap-2">
                            <span className="text-primary">→</span>
                            {b}
                          </li>
                        ))}
                      </ul>
                      <p className="mt-3 text-[14px] text-muted-foreground md:hidden">
                        Approves: {approvers[item.title]}
                      </p>
                    </div>
                    <div>
                      <p className="label-caps mb-2">The outcome</p>
                      <p className="text-[15px] leading-relaxed">{item.outcome}</p>
                      <Link
                        href={`/contact?topic=${encodeURIComponent(item.title)}`}
                        className="mt-4 inline-flex items-center gap-1.5 text-[15px] font-semibold text-primary underline underline-offset-4"
                      >
                        Talk about this one <ArrowRight className="size-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
