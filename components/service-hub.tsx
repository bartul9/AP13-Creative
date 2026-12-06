"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { aiServices as services, type AiService } from "@/lib/ai-content";
import { ServiceVignette, serviceTint } from "@/components/service-vignettes";
import { cn } from "@/lib/utils";

const CYCLE = 5200; // ms per module while nobody is choosing

/**
 * Services as one system: six modules plugged into an agent core. The active
 * module's line lights up and the core's screen shows what it does. It walks
 * through the modules on its own until someone picks one; paused off screen,
 * still under reduced motion.
 */
export function ServiceHub() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !auto || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let id = 0;
    let visible = false;
    const run = () => {
      window.clearInterval(id);
      if (visible && !document.hidden) id = window.setInterval(() => setActive((a) => (a + 1) % services.length), CYCLE);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      run();
    });
    io.observe(el);
    document.addEventListener("visibilitychange", run);
    return () => {
      window.clearInterval(id);
      io.disconnect();
      document.removeEventListener("visibilitychange", run);
    };
  }, [auto, services.length]);

  const pick = (i: number) => {
    setAuto(false);
    setActive(i);
  };
  const s = services[active];
  const left = services.slice(0, 3);
  const right = services.slice(3);

  const module = (m: AiService, i: number, side: "l" | "r") => {
    const Icon = m.icon;
    const on = i === active;
    return (
      <button
        key={m.id}
        type="button"
        onClick={() => pick(i)}
        onMouseEnter={() => pick(i)}
        aria-pressed={on}
        aria-controls="hub-screen"
        style={serviceTint(m.id)}
        className={cn("hub-mod glass", side === "l" ? "hub-mod-l" : "hub-mod-r", on && "is-on")}
      >
        <span className="hub-ico">
          <Icon />
        </span>
        <span className="min-w-0 text-left">
          <span className="flex items-baseline gap-2">
            <span className="font-mono text-[0.625rem] tracking-[0.08em] text-faint">{String(i + 1).padStart(2, "0")}</span>
            <span className="block truncate text-[0.9375rem] font-semibold tracking-[-0.01em]">{m.title}</span>
          </span>
          <span className="mt-0.5 block text-[0.8125rem] leading-snug text-muted-foreground max-sm:hidden">{m.line}</span>
        </span>
        <span aria-hidden="true" className="hub-wire" />
      </button>
    );
  };

  return (
    <div ref={ref} className="theme-dark hero-console hub">
      <div className="hero-console-bar">
        <span className="flex items-center gap-2">
          <span className="status-dot" /> One system, six modules
        </span>
        <span className="max-sm:hidden">Pick a module</span>
      </div>

      <div className="grid gap-4 p-4 sm:p-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)_minmax(0,1fr)] lg:items-center lg:gap-10 lg:p-8">
        <div className="grid gap-3 max-lg:order-2 sm:max-lg:grid-cols-2">
          {left.map((m, k) => module(m, k, "l"))}
        </div>

        <div id="hub-screen" aria-live="polite" className="hub-screen max-lg:order-1" style={serviceTint(s.id)}>
          <div className="hub-core" aria-hidden="true">
            <span className="hc-ring" />
            <span className="hc-ring hc-ring-2" />
            <span className="hc-orb v-solid hub-orb">
              <s.icon />
            </span>
          </div>
          <div key={s.id} className="hub-swap">
            <ServiceVignette id={s.id} className="hub-visual h-52" />
            <div className="px-6 pb-6 sm:px-7 sm:pb-7">
              <h3 className="h-card">{s.title}</h3>
              <p className="copy mt-2 text-muted-foreground">{s.plain}</p>
              <ul className="mt-4 grid gap-2 text-[0.875rem] sm:grid-cols-2">
                {s.deliverables.slice(0, 4).map((d) => (
                  <li key={d} className="flex items-start gap-2">
                    <span className="hc-tick mt-0.5">
                      <Check strokeWidth={3.5} />
                    </span>
                    {d}
                  </li>
                ))}
              </ul>
              {s.id === "strategy" && (
                <a href="#pilot" className="link-arrow mt-5">
                  Not sure where to start? Start with the audit <ArrowUpRight />
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="grid gap-3 max-lg:order-3 sm:max-lg:grid-cols-2">
          {right.map((m, k) => module(m, k + 3, "r"))}
        </div>
      </div>
    </div>
  );
}
