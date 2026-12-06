"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Check, FileText, Inbox, LifeBuoy, MousePointerClick, Sparkles, BookOpen, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type Task = {
  icon: LucideIcon;
  src: string;
  from: string;
  text: string;
  work: [string, string, string];
  result: string;
  /** minutes of manual work it replaces */
  saved: number;
};

/** sample work only: what a week of an AP13 agent looks like */
const tasks: Task[] = [
  {
    icon: Inbox,
    src: "Email",
    from: "Anna · Brightline GmbH",
    text: "Invoice #4821 charged twice?",
    work: ["Reading the email", "Found the duplicate in billing", "Drafting a refund reply"],
    result: "Refund reply drafted · €89",
    saved: 12,
  },
  {
    icon: FileText,
    src: "Order PDF",
    from: "Kovač d.o.o.",
    text: "PO-2291 · 14 line items",
    work: ["Reading the PDF", "Matching products in the ERP", "Building the order"],
    result: "ERP order ready · 14 lines",
    saved: 25,
  },
  {
    icon: LifeBuoy,
    src: "Helpdesk",
    from: "Ticket #3317",
    text: "Where is my delivery?",
    work: ["Checking the order", "Tracking found · arrives Tue", "Writing the answer"],
    result: "Answer with tracking link",
    saved: 6,
  },
  {
    icon: MousePointerClick,
    src: "Web form",
    from: "Marko · 40-person SaaS",
    text: "Need help with onboarding",
    work: ["Researching the company", "Checking your calendar", "Proposing two slots"],
    result: "Lead qualified · call proposed",
    saved: 15,
  },
  {
    icon: Inbox,
    src: "Email",
    from: "Elektro Plus",
    text: "New price list attached",
    work: ["Reading the price list", "Comparing 312 prices", "Flagging what changed"],
    result: "9 price changes flagged",
    saved: 40,
  },
  {
    icon: BookOpen,
    src: "Slack",
    from: "Ivana · HR",
    text: "How many remote days do we get?",
    work: ["Searching your policies", "Found in handbook p.12", "Answering with the source"],
    result: "Answered with the source",
    saved: 8,
  },
];

const STEP = 5000; // ms per task
const ROW = 76; // px per queue slot
const ITEM = 64; // px item height
const at = (k: number) => tasks[((k % tasks.length) + tasks.length) % tasks.length];

type Wires = { w: number; h: number; inp: string[]; out: string[] };

/**
 * The hero's live agent, straight on the page: work comes in on the left,
 * a signal carries it into the agent, the agent works through it, and a
 * second signal carries the result to the right, where it waits for a
 * person to approve. Items slide between fixed slots (keyed, so they move
 * instead of jumping). Pauses off screen and in hidden tabs; one still
 * frame under reduced motion.
 */
export function HeroConsole() {
  const [n, setN] = useState(3);
  const [still, setStill] = useState(false);
  const [wires, setWires] = useState<Wires>({ w: 0, h: 0, inp: [], out: [] });
  const ref = useRef<HTMLDivElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const inLane = useRef<HTMLDivElement>(null);
  const outLane = useRef<HTMLDivElement>(null);
  const orb = useRef<HTMLSpanElement>(null);

  const measure = useCallback(() => {
    const g = grid.current?.getBoundingClientRect();
    const a = inLane.current?.getBoundingClientRect();
    const b = outLane.current?.getBoundingClientRect();
    const o = orb.current?.getBoundingClientRect();
    if (!g || !a || !b || !o) return;
    const cy = o.top + o.height / 2 - g.top;
    const curve = (x1: number, y1: number, x2: number, y2: number) => {
      const dx = (x2 - x1) * 0.55;
      return `M${x1},${y1} C${x1 + dx},${y1} ${x2 - dx},${y2} ${x2},${y2}`;
    };
    const slots = [0, 1, 2].map((s) => s * ROW + ITEM / 2);
    setWires({
      w: g.width,
      h: g.height,
      inp: slots.map((y) => curve(a.right - g.left, a.top - g.top + y, o.left - g.left - 6, cy)),
      out: slots.map((y) => curve(o.right - g.left + 6, cy, b.left - g.left, b.top - g.top + y)),
    });
  }, []);

  useLayoutEffect(() => {
    measure();
    const ro = new ResizeObserver(measure);
    if (grid.current) ro.observe(grid.current);
    return () => ro.disconnect();
  }, [measure]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStill(true);
      return;
    }
    let id = 0;
    let visible = true;
    const run = () => {
      window.clearInterval(id);
      if (visible && !document.hidden) id = window.setInterval(() => setN((v) => v + 1), STEP);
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
  }, []);

  const current = at(n);
  const handled = 118 + n;
  let minutes = 1240;
  for (let k = 0; k < n; k++) minutes += at(k).saved;
  const hours = (minutes / 60).toFixed(1);

  // queue: k = n-1 is leaving into the agent, n..n+2 are waiting, n+3 is arriving
  const incoming = [n - 1, n, n + 1, n + 2, n + 3];
  // done: k = n-1 is the newest (waits for approval), older ones are approved
  const done = [n - 1, n - 2, n - 3, n - 4];
  const CurIcon = at(n - 1).icon;

  return (
    <div ref={ref} aria-label="Sample of an AI agent handling incoming work, each result waiting for a person to approve" role="img" className="hf">
      <div ref={grid} className="hf-grid">
        <svg aria-hidden className="hf-wires" width={wires.w} height={wires.h}>
          <defs>
            <linearGradient id="hf-g" x1="0" x2="1">
              <stop offset="0" stopColor="#22d3ea" />
              <stop offset="1" stopColor="#3f7bff" />
            </linearGradient>
          </defs>
          {wires.inp.map((d, i) => (
            <path key={`i${i}`} d={d} className={cn("hf-wire", i === 0 && "is-live")} />
          ))}
          {wires.out.map((d, i) => (
            <path key={`o${i}`} d={d} className={cn("hf-wire", i === 0 && "is-live")} />
          ))}
          {!still && wires.inp[0] ? (
            <g key={n}>
              <circle r="4.5" className="hf-dot" opacity="0">
                <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.15;0.85;1" dur="0.9s" fill="freeze" />
                <animateMotion dur="0.9s" fill="freeze" path={wires.inp[0]} calcMode="spline" keyTimes="0;1" keySplines="0.5 0 0.3 1" />
              </circle>
              <circle r="4.5" className="hf-dot" opacity="0">
                <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.15;0.85;1" dur="0.9s" begin="2.3s" fill="freeze" />
                <animateMotion dur="0.9s" begin="2.3s" fill="freeze" path={wires.out[0]} calcMode="spline" keyTimes="0;1" keySplines="0.5 0 0.3 1" />
              </circle>
            </g>
          ) : null}
        </svg>

        {/* coming in */}
        <div className="hf-col">
          <p className="hf-label">Coming in</p>
          <div ref={inLane} className="hf-lane">
            {incoming.map((k) => {
              const t = at(k);
              const slot = k - n;
              const Icon = t.icon;
              return (
                <div
                  key={k}
                  className={cn("hf-item", slot < 0 && "is-leaving", slot > 2 && "is-arriving", slot === 0 && "is-next", slot === 2 && "slot-2")}
                  style={{ translate: slot < 0 ? "40px 0" : `0 ${Math.min(3, slot) * ROW}px` }}
                >
                  <span className="hf-icon">
                    <Icon />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-[0.6875rem] text-faint">
                      {t.src} · {t.from}
                    </span>
                    <span className="block truncate text-[0.875rem] font-medium">{t.text}</span>
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* the agent */}
        <div className="hf-core-col">
          <p className="hf-label text-center">AI agent</p>
          <div className="hf-core">
            <span className="hf-orbit" />
            <span className="hf-orbit hf-orbit-2" />
            <span key={`p${n}`} className="hf-ping" />
            <span key={`q${n}`} className="hf-ping hf-ping-2" />
            <span className="hf-think" />
            <span ref={orb} className="hf-orb">
              <Sparkles className="hf-orb-spark" />
              <span key={`c${n}`} className="hf-orb-task">
                <CurIcon />
              </span>
            </span>
          </div>
          <ul key={n} className="hf-work">
            {current.work.map((w, i) => (
              <li key={w} style={{ ["--i" as string]: i }}>
                <span className="hf-tick">
                  <Check strokeWidth={3.5} />
                </span>
                {w}
              </li>
            ))}
          </ul>
        </div>

        {/* ready for you */}
        <div className="hf-col">
          <p className="hf-label">Ready for your OK</p>
          <div ref={outLane} className="hf-lane">
            {done.map((k) => {
              const t = at(k);
              const slot = n - 1 - k;
              return (
                <div
                  key={k}
                  className={cn("hf-item hf-done", slot === 0 && "is-new", slot > 2 && "is-leaving", slot === 2 && "slot-2")}
                  style={{ translate: `0 ${Math.min(3, slot) * ROW}px` }}
                >
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[0.6875rem] text-faint">{t.src}</span>
                    <span className="block truncate text-[0.875rem] font-medium">{t.result}</span>
                  </span>
                  {slot === 0 ? (
                    <span className="hf-approve">Approve</span>
                  ) : (
                    <span className="hf-sent">
                      <Check strokeWidth={3} /> Sent
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <dl className="hf-stats">
        <div>
          <dt>Handled this week</dt>
          <dd key={handled} className="hf-num">
            {handled}
          </dd>
        </div>
        <div>
          <dt>Hours given back</dt>
          <dd key={hours} className="hf-num">
            {hours}
          </dd>
        </div>
        <div>
          <dt>Sent without your OK</dt>
          <dd className="hf-zero">0</dd>
        </div>
      </dl>
    </div>
  );
}
