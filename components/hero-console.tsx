"use client";

import { useEffect, useRef, useState } from "react";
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

const STEP = 3400; // ms per task
const ROW = 76; // px per queue slot
const at = (k: number) => tasks[((k % tasks.length) + tasks.length) % tasks.length];

/**
 * The hero's live console: work comes in on the left, the agent handles it in
 * the middle, and finished work waits on the right for a person to approve.
 * Items slide between fixed slots (keyed, so they move instead of jumping).
 * Pauses off screen and in hidden tabs; one still frame under reduced motion.
 */
export function HeroConsole() {
  const [n, setN] = useState(3);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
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

  return (
    <div ref={ref} aria-label="Sample of an AI agent handling incoming work, each result waiting for a person to approve" role="img" className="theme-dark hero-console">
      <div className="hero-console-bar">
        <span className="flex items-center gap-2">
          <span className="status-dot" /> Agent live
        </span>
        <span className="max-sm:hidden">Sample data · your tools, your rules</span>
      </div>

      <div className="grid gap-6 p-5 sm:p-7 md:grid-cols-[1fr_15rem_1fr] md:gap-5 lg:grid-cols-[1fr_17rem_1fr]">
        {/* coming in */}
        <div>
          <p className="hc-label">Coming in</p>
          <div className="hc-lane">
            {incoming.map((k) => {
              const t = at(k);
              const slot = k - n;
              const Icon = t.icon;
              return (
                <div
                  key={k}
                  className={cn("hc-item glass", slot < 0 && "is-leaving", slot > 2 && "is-arriving", slot === 0 && "is-next", slot === 2 && "slot-2")}
                  style={{ translate: slot < 0 ? "32px 0" : `0 ${Math.min(3, slot) * ROW}px` }}
                >
                  <span className="hc-icon">
                    <Icon />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-[0.6875rem] text-faint">
                      {t.src} · {t.from}
                    </span>
                    <span className="block truncate text-[0.8125rem] font-medium">{t.text}</span>
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* the agent */}
        <div className="hc-core-col">
          <p className="hc-label md:text-center">AI agent</p>
          <div className="hc-core-wrap">
            <span className="hc-beam hc-beam-in" />
            <span className="hc-beam hc-beam-out" />
            <div className="hc-core">
              <span className="hc-ring" />
              <span className="hc-ring hc-ring-2" />
              <span className="hc-orb v-solid">
                <Sparkles />
              </span>
            </div>
          </div>
          <ul key={n} className="hc-work">
            {current.work.map((w, i) => (
              <li key={w} style={{ ["--i" as string]: i }}>
                <span className="hc-tick">
                  <Check strokeWidth={3.5} />
                </span>
                {w}
              </li>
            ))}
          </ul>
        </div>

        {/* ready for you */}
        <div>
          <p className="hc-label">Ready for your OK</p>
          <div className="hc-lane">
            {done.map((k) => {
              const t = at(k);
              const slot = n - 1 - k;
              return (
                <div
                  key={k}
                  className={cn("hc-item hc-done glass", slot === 0 && "is-new", slot > 2 && "is-leaving", slot === 2 && "slot-2")}
                  style={{ translate: `0 ${Math.min(3, slot) * ROW}px` }}
                >
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[0.6875rem] text-faint">{t.src}</span>
                    <span className="block truncate text-[0.8125rem] font-medium">{t.result}</span>
                  </span>
                  {slot === 0 ? (
                    <span className="hc-approve v-solid">Approve</span>
                  ) : (
                    <span className="hc-approved">
                      <Check strokeWidth={3} /> Sent
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <dl className="hc-stats">
        <div>
          <dt>Handled this week</dt>
          <dd key={handled} className="hc-num">
            {handled}
          </dd>
        </div>
        <div>
          <dt>Hours given back</dt>
          <dd key={hours} className="hc-num">
            {hours}
          </dd>
        </div>
        <div>
          <dt>Sent without your OK</dt>
          <dd className="text-[var(--ok)]">0</dd>
        </div>
      </dl>
    </div>
  );
}
