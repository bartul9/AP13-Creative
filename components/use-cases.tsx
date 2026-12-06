"use client";

import { useEffect, useRef, useState } from "react";
import { prefillContact } from "@/lib/contact";
import { ArrowUpRight, UserCheck } from "lucide-react";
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

const CYCLE = 9000; // ms per case while nobody is choosing

/**
 * A case player: tabs across the top (with a progress line while it plays on
 * its own), then today vs. with AI, the three things I build, who signs off,
 * and the screen the team would see. Stops auto-playing once someone picks a
 * case; paused off screen; still under reduced motion.
 */
export function UseCases({ items, approvers = {} }: { items: UseCase[]; approvers?: Record<string, string> }) {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const [playing, setPlaying] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !auto || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let id = 0;
    let visible = false;
    const run = () => {
      window.clearInterval(id);
      const on = visible && !document.hidden;
      setPlaying(on);
      if (on) id = window.setInterval(() => setActive((a) => (a + 1) % items.length), CYCLE);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      run();
    }, { threshold: 0.35 });
    io.observe(el);
    document.addEventListener("visibilitychange", run);
    return () => {
      window.clearInterval(id);
      io.disconnect();
      document.removeEventListener("visibilitychange", run);
    };
  }, [auto, items.length]);

  const pick = (i: number) => {
    setAuto(false);
    setPlaying(false);
    setActive(i);
  };
  const item = items[active];
  const approver = approvers[item.title];

  return (
    <div ref={ref} className="theme-dark hero-console uc">
      <div role="tablist" aria-label="Use cases" className="uc-tabs">
        {items.map((u, i) => {
          const on = i === active;
          return (
            <button
              key={u.title}
              type="button"
              role="tab"
              aria-selected={on}
              aria-controls="uc-panel"
              onClick={() => pick(i)}
              className={cn("uc-tab", on && "is-on")}
            >
              <span className="font-mono text-[0.625rem] uppercase tracking-[0.1em] text-faint">
                {String(i + 1).padStart(2, "0")} · {u.area}
              </span>
              <span className="mt-1 block text-[0.9375rem] font-semibold leading-snug tracking-[-0.01em]">{u.title}</span>
              {on && <span key={`${active}-${playing}`} aria-hidden="true" className={cn("uc-progress", playing && auto && "is-playing")} style={{ ["--cycle" as string]: `${CYCLE}ms` }} />}
            </button>
          );
        })}
      </div>

      <div id="uc-panel" role="tabpanel" key={item.title} className="uc-body grid gap-10 p-6 sm:p-8 lg:grid-cols-[minmax(0,1fr)_21rem] lg:p-10 xl:grid-cols-[minmax(0,1fr)_23rem] xl:gap-14">
        <div className="min-w-0">
          <h3 className="uc-title">{item.title}</h3>

          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            <div className="uc-ba uc-before">
              <p className="uc-ba-label">
                <span className="size-1.5 rounded-full bg-[var(--warn)]" /> Today
              </p>
              <p className="mt-2.5">{item.problem}</p>
            </div>
            <div className="uc-ba uc-after">
              <p className="uc-ba-label">
                <span className="size-1.5 rounded-full bg-primary" /> With AI
              </p>
              <p className="mt-2.5">{item.outcome}</p>
            </div>
          </div>

          <p className="hc-label mt-8">What I build</p>
          <ol className="uc-steps">
            {item.build.map((b, i) => (
              <li key={b} style={{ ["--i" as string]: i }}>
                <span className="uc-step-num">{i + 1}</span>
                <span>{b}</span>
              </li>
            ))}
          </ol>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
            <div className="flex flex-wrap items-center gap-2">
              {approver && (
                <span className="badge h-7">
                  <UserCheck className="size-3.5" /> Signs off: {approver}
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

        <div className="relative max-lg:hidden">
          <div aria-hidden="true" className="uc-screen-glow" />
          <p className="hc-label">What your team sees</p>
          <UseCaseScreen title={item.title} />
        </div>
      </div>
    </div>
  );
}
