"use client";

import { useState } from "react";
import { ArrowUpRight, Plus } from "lucide-react";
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

export function UseCases({ items }: { items: UseCase[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="divide-y divide-border/70 border-y border-border/70">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.title}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? null : i)}
              className="group grid w-full grid-cols-[3rem_1fr_auto] items-center gap-4 py-6 text-left md:grid-cols-[4rem_12rem_1fr_auto] md:py-7"
            >
              <span className="font-mono text-sm text-foreground/35">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="label-caps hidden md:block">{item.area}</span>
              <span
                className={cn(
                  "font-display text-xl font-medium transition-colors md:text-2xl",
                  isOpen ? "text-primary" : "text-foreground group-hover:text-primary",
                )}
              >
                {item.title}
              </span>
              <span
                className={cn(
                  "flex size-9 items-center justify-center rounded-full border transition-all duration-300",
                  isOpen
                    ? "rotate-45 border-primary/60 bg-primary/10 text-primary"
                    : "border-border text-foreground/60",
                )}
              >
                <Plus className="h-4 w-4" />
              </span>
            </button>

            <div
              className={cn(
                "grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
              )}
            >
              <div className="overflow-hidden">
                <div className="grid gap-6 pb-8 md:grid-cols-3 md:pl-[18rem]">
                  <div>
                    <p className="label-caps mb-2 text-foreground/50">The problem</p>
                    <p className="text-sm leading-relaxed text-foreground/70">
                      {item.problem}
                    </p>
                  </div>
                  <div>
                    <p className="label-caps mb-2 text-foreground/50">What we build</p>
                    <ul className="space-y-1.5 text-sm text-foreground/70">
                      {item.build.map((b) => (
                        <li key={b} className="flex gap-2">
                          <span className="text-primary">›</span>
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="label-caps mb-2 text-foreground/50">The outcome</p>
                    <p className="text-sm leading-relaxed text-foreground/70">
                      {item.outcome}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {item.stack.map((s) => (
                        <span key={s} className="chip !px-2.5 !py-1 !text-[10px]">
                          {s}
                        </span>
                      ))}
                    </div>
                    <Link
                      href="/contact"
                      className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-primary"
                    >
                      Discuss this use case
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
