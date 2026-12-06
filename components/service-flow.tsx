"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, UserCheck } from "lucide-react";
import { aiServices } from "@/lib/ai-content";
import { cn } from "@/lib/utils";

const CYCLE = 4200; // ms per step while nobody is choosing

/** The services read as one workflow: plan, connect and learn, act, a person approves, then talk and ship. */
const ORDER = ["strategy", "integrations", "knowledge", "automation", "assistants", "products"] as const;
type NodeId = (typeof ORDER)[number] | "gate";

const VERB: Record<(typeof ORDER)[number], string> = {
  strategy: "Plan",
  integrations: "Connect",
  knowledge: "Learn",
  automation: "Act",
  assistants: "Talk",
  products: "Ship",
};

const EDGES: [NodeId, NodeId][] = [
  ["strategy", "integrations"],
  ["strategy", "knowledge"],
  ["integrations", "automation"],
  ["knowledge", "automation"],
  ["automation", "gate"],
  ["gate", "assistants"],
  ["gate", "products"],
];

/** edges that carry the signal into each step; the second hop of a chain starts later */
const INTO: Record<(typeof ORDER)[number], [number, number][]> = {
  strategy: [],
  integrations: [[0, 0]],
  knowledge: [[1, 0]],
  automation: [
    [2, 0],
    [3, 0],
  ],
  assistants: [
    [4, 0],
    [5, 0.9],
  ],
  products: [
    [4, 0],
    [6, 0.9],
  ],
};

const services = ORDER.map((id) => aiServices.find((s) => s.id === id)!);

export function ServiceFlow() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const [reduced, setReduced] = useState(false);
  const [paths, setPaths] = useState<string[]>([]);
  const [box, setBox] = useState({ w: 0, h: 0 });
  const wrap = useRef<HTMLDivElement>(null);
  const nodes = useRef<Partial<Record<NodeId, HTMLElement | null>>>({});

  // connectors are measured from the nodes, so they follow any layout
  const measure = useCallback(() => {
    const el = wrap.current;
    if (!el) return;
    const o = el.getBoundingClientRect();
    setBox({ w: o.width, h: o.height });
    setPaths(
      EDGES.map(([a, b]) => {
        const ra = nodes.current[a]?.getBoundingClientRect();
        const rb = nodes.current[b]?.getBoundingClientRect();
        if (!ra || !rb) return "";
        if (rb.left >= ra.right - 4) {
          const x1 = ra.right - o.left;
          const y1 = ra.top + ra.height / 2 - o.top;
          const x2 = rb.left - o.left;
          const y2 = rb.top + rb.height / 2 - o.top;
          const dx = (x2 - x1) / 2;
          return `M${x1},${y1} C${x1 + dx},${y1} ${x2 - dx},${y2} ${x2},${y2}`;
        }
        const x1 = ra.left + ra.width / 2 - o.left;
        const y1 = ra.bottom - o.top;
        const x2 = rb.left + rb.width / 2 - o.left;
        const y2 = rb.top - o.top;
        const dy = (y2 - y1) / 2;
        return `M${x1},${y1} C${x1},${y1 + dy} ${x2},${y2 - dy} ${x2},${y2}`;
      }),
    );
  }, []);

  useLayoutEffect(() => {
    measure();
    const ro = new ResizeObserver(measure);
    if (wrap.current) ro.observe(wrap.current);
    return () => ro.disconnect();
  }, [measure]);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    const el = wrap.current;
    if (!el || !auto || reduced) return;
    let id = 0;
    let visible = false;
    const run = () => {
      window.clearInterval(id);
      if (visible && !document.hidden) id = window.setInterval(() => setActive((a) => (a + 1) % ORDER.length), CYCLE);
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
  }, [auto, reduced]);

  const pick = (i: number) => {
    setAuto(false);
    setActive(i);
  };

  const live = new Map(INTO[ORDER[active]]);
  const gateOn = active >= 4;
  const s = services[active];

  return (
    <div className="flow">
      <div ref={wrap} className="flow-canvas relative">
        <svg aria-hidden className="pointer-events-none absolute inset-0 overflow-visible" width={box.w} height={box.h}>
          <defs>
            <linearGradient id="flow-live" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" stopColor="#22d3ea" />
              <stop offset="1" stopColor="#3f7bff" />
            </linearGradient>
          </defs>
          {paths.map((d, i) => (
            <path key={`b${i}`} d={d} className={cn("flow-edge", live.has(i) && "is-live")} />
          ))}
          {!reduced &&
            paths.map((d, i) =>
              live.has(i) && d ? (
                <circle key={`d${i}-${active}`} r="4" className="flow-dot" opacity="0">
                  <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.1;0.85;1" dur="1s" begin={`${live.get(i)}s`} fill="freeze" />
                  <animateMotion dur="1s" begin={`${live.get(i)}s`} fill="freeze" path={d} calcMode="spline" keySplines="0.4 0 0.2 1" keyTimes="0;1" />
                </circle>
              ) : null,
            )}
        </svg>

        <div className="flow-grid relative">
          {services.map((m, i) => {
            const Icon = m.icon;
            const id = ORDER[i];
            const on = i === active;
            const done = i < active;
            return (
              <button
                key={m.id}
                ref={(el) => {
                  nodes.current[id] = el;
                }}
                type="button"
                onClick={() => pick(i)}
                onMouseEnter={() => pick(i)}
                aria-pressed={on}
                className={cn("flow-node", `flow-${id}`, on && "is-on", done && "is-done")}
              >
                <span className="flow-ico">
                  <Icon className="size-[1.125rem]" strokeWidth={1.75} />
                </span>
                <span className="min-w-0 text-left">
                  <span className="flow-kicker">
                    {String(i + 1).padStart(2, "0")} · {VERB[id]}
                  </span>
                  <span className="flow-title">{m.title}</span>
                  <span className="flow-line">{m.line}</span>
                </span>
                <span aria-hidden className="flow-check">
                  <Check className="size-2.5" strokeWidth={3.5} />
                </span>
              </button>
            );
          })}
          <div
            ref={(el) => {
              nodes.current.gate = el;
            }}
            className={cn("flow-gate", gateOn && "is-on")}
          >
            <span className="flow-gate-ring">
              <UserCheck className="size-5" strokeWidth={1.75} />
            </span>
            <span className="flow-gate-label">You approve</span>
          </div>
        </div>
      </div>

      <div key={s.id} className="flow-detail">
        <div>
          <p className="flow-kicker">
            Step {active + 1} · {VERB[ORDER[active]]}
          </p>
          <h3 className="mt-2 text-2xl font-semibold tracking-tight md:text-[1.75rem]">{s.title}</h3>
          <p className="mt-3 max-w-xl text-[1.0625rem] leading-relaxed text-muted-foreground">{s.plain}</p>
          {s.id === "strategy" ? (
            <a href="#pilot" className="link-arrow mt-4 inline-flex">
              See the 2-week pilot <ArrowUpRight className="size-4" />
            </a>
          ) : null}
        </div>
        <ul className="grid content-start gap-x-8 gap-y-3 sm:grid-cols-2">
          {s.deliverables.map((d, i) => (
            <li key={d} className="flow-deliv" style={{ "--i": i } as React.CSSProperties}>
              <span className="flow-tick">
                <Check className="size-3" strokeWidth={3} />
              </span>
              {d}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
