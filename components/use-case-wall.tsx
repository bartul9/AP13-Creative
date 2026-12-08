"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowRight,
  Check,
  FileText,
  Mail,
  MessageSquare,
  MousePointer2,
  Plus,
  Sparkles,
  TrendingUp,
  TriangleAlert,
  UserPlus,
  type LucideIcon,
} from "lucide-react";
import { prefillContact } from "@/lib/contact";
import { cn } from "@/lib/utils";

/**
 * Use cases as live tiles: each one plays its own short loop (comes in,
 * AI prepares, a person approves) while it is on screen. Sample data only.
 */

const STEP_MS = 1150;
const HOLD = 3;
/** first beat lands this soon after the tile enters view, so it is already moving while you scroll */
const KICK_MS = 220;

/**
 * Plays the tile's loop while any part of it is on screen.
 *
 * It used to wait for 35 % of the tile to be visible and then a full step
 * (1.15 s) before the first beat, so a tile you were scrolling past stayed
 * blank and only came alive once you stopped on it. Now it starts the moment
 * the tile edges into view and the first beat lands after KICK_MS; it only
 * pauses once the tile has fully left the screen.
 */
function useLoop(steps: number, index: number, paused = false) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [p, setP] = useState(0);
  const [visible, setVisible] = useState(false);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStill(true);
      return;
    }
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), {
      threshold: 0,
      rootMargin: "0px 0px -6% 0px",
    });
    io.observe(node);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || still || paused) return;
    let id = 0;
    // resume straight into the next beat (or the first one), then keep the rhythm
    const kick = window.setTimeout(
      () => {
        setP((v) => (v === 0 ? 1 : v));
        id = window.setInterval(() => setP((v) => (v + 1) % (steps + HOLD + 1)), STEP_MS);
      },
      KICK_MS + index * 90,
    );
    return () => {
      window.clearTimeout(kick);
      window.clearInterval(id);
    };
  }, [visible, still, paused, steps, index]);

  return { ref, phase: still ? steps : Math.min(p, steps), resetting: !still && p === 0 && visible };
}

type Tile = {
  key: string;
  icon: LucideIcon;
  area: string;
  title: string;
  text: string;
  metric: string;
  steps: number;
  /** shown on "How it runs": what it plugs into, what the AI does, what stays with a person */
  how: [string, string, string];
  size: "lg" | "md" | "sm";
  scene: (phase: number) => ReactNode;
};

const on = (phase: number, k: number) => (phase >= k ? "" : undefined);

const tiles: Tile[] = [
  {
    key: "support",
    icon: Mail,
    area: "Customer support",
    title: "Every email answered, you just approve",
    text: "It reads the email, finds the order and drafts the reply.",
    metric: "4 min saved per email",
    how: ["Your inbox and order system", "Finds the order and drafts the reply in your tone", "Approve, edit or send it back"],
    steps: 6,
    size: "lg",
    scene: (p) => (
      <div className="ub-support">
        <div className="ub-msg" data-on={on(p, 1)}>
          <span className="ub-av">PK</span>
          <span className="min-w-0">
            <span className="ub-meta">Petra K. · support@ · just now</span>
            <span className="ub-bubble">Where is my order #10482? Still no tracking number.</span>
          </span>
        </div>
        <div className="ub-agent" data-on={on(p, 2)}>
          <span className="ub-agent-tag">
            <Sparkles /> Agent
          </span>
          <span className="ub-chip" style={{ ["--k" as string]: 0 }}>
            Order #10482 found
          </span>
          <span className="ub-chip" style={{ ["--k" as string]: 1 }}>
            Shipped Tue · DPD
          </span>
          <span className="ub-chip" style={{ ["--k" as string]: 2 }}>
            Tone: friendly
          </span>
        </div>
        <div className="ub-draft" data-on={on(p, 3)}>
          <span className="ub-meta ub-meta-c">Draft reply</span>
          <span className="ub-type" data-on={on(p, 3)}>
            Hi Petra, your order left us on Tuesday with DPD. Tracking 0482 1193, arriving tomorrow.
          </span>
          <span className="ub-actions">
            <span className="ub-ghost">Edit</span>
            <span className={cn("ub-btn", p >= 5 && "is-sent")}>
              {p >= 5 ? (
                <>
                  <Check strokeWidth={3} /> Sent
                </>
              ) : (
                "Approve & send"
              )}
            </span>
            <MousePointer2 className="ub-cursor" data-on={on(p, 4)} />
          </span>
        </div>
      </div>
    ),
  },
  {
    key: "docs",
    icon: FileText,
    area: "Operations",
    title: "Invoices into your ERP, no retyping",
    text: "Fields are read and checked. Only unsure ones wait for you.",
    metric: "6 min saved per document",
    how: ["Your inbox and your ERP", "Reads every field and checks totals and VAT", "Only the fields it is unsure about"],
    steps: 5,
    size: "md",
    scene: (p) => (
      <div className="ub-docs">
        <div className="ub-paper" data-scan={p >= 1 && p < 4 ? "" : undefined}>
          <span className="ub-paper-h">INVOICE 2291</span>
          <span className="ub-line w-[70%]" />
          <span className="ub-line w-[45%]" />
          <span className="ub-row">
            <i />
            <b>€3,850</b>
          </span>
          <span className="ub-row">
            <i />
            <b>€962</b>
          </span>
          <span className="ub-row">
            <i />
            <b>€4,812</b>
          </span>
          <span className="ub-beam" />
        </div>
        <ul className="ub-fields">
          {[
            ["Supplier", "Kvarner d.o.o."],
            ["Total", "€4,812.50"],
            ["VAT", "25 % · checks out"],
          ].map(([k, v], i) => (
            <li key={k} data-on={on(p, i + 1)}>
              <span>{k}</span>
              <b>{v}</b>
              <Check className="ub-ok" strokeWidth={3} />
            </li>
          ))}
          <li data-on={on(p, 4)} className="is-warn">
            <span>Due date</span>
            <b>71 % sure</b>
            <TriangleAlert className="ub-ok" />
          </li>
          <li data-on={on(p, 5)} className="is-sum">
            3 of 4 posted · 1 waits for you
          </li>
        </ul>
      </div>
    ),
  },
  {
    key: "leads",
    icon: UserPlus,
    area: "Sales",
    title: "Hot leads first",
    text: "Researched, scored and a meeting proposed.",
    metric: "25 min saved per lead",
    how: ["Your CRM and web forms", "Researches the company and scores the fit", "Which leads get a meeting"],
    steps: 4,
    size: "sm",
    scene: (p) => (
      <div className="ub-leads">
        <div className="ub-lead">
          <span className="ub-av ub-av-b">NL</span>
          <span className="min-w-0 flex-1">
            <b className="block truncate">Northwind Logistics</b>
            <span className="ub-meta">Ivana M. · Head of Ops</span>
          </span>
          <span className="ub-hot" data-on={on(p, 3)}>
            Hot
          </span>
        </div>
        <div className="ub-score" data-on={on(p, 1)}>
          <span className="ub-meta">Fit score</span>
          <span className="ub-track">
            <i />
          </span>
          <b>82</b>
        </div>
        <div className="ub-tags">
          <span className="ub-chip" data-on={on(p, 2)}>
            120 people
          </span>
          <span className="ub-chip" data-on={on(p, 2)} style={{ ["--k" as string]: 1 }}>
            This quarter
          </span>
          <span className="ub-chip ub-chip-c" data-on={on(p, 4)}>
            Tue 10:00 proposed
          </span>
        </div>
      </div>
    ),
  },
  {
    key: "ask",
    icon: MessageSquare,
    area: "Internal",
    title: "Answers with the source",
    text: "Your team asks in Slack, it answers from your documents.",
    metric: "Nobody has to ask around",
    how: ["Slack and your documents", "Answers and links the page it came from", "What it is allowed to read"],
    steps: 4,
    size: "sm",
    scene: (p) => (
      <div className="ub-ask">
        <div className="ub-msg" data-on={on(p, 1)}>
          <span className="ub-av ub-av-v">T</span>
          <span className="min-w-0">
            <span className="ub-meta">Tea · #support</span>
            <span className="ub-bubble">Refund window for EU orders?</span>
          </span>
        </div>
        <div className="ub-dots" data-on={p === 2 ? "" : undefined}>
          <i />
          <i />
          <i />
        </div>
        <div className="ub-answer" data-on={on(p, 3)}>
          <span className="ub-type" data-on={on(p, 3)}>
            30 days from delivery. Opened items: 14 days.
          </span>
          <span className="ub-srcs" data-on={on(p, 4)}>
            <span className="ub-chip">refund-policy.pdf · p.2</span>
            <span className="ub-chip">eu-terms.md</span>
          </span>
        </div>
      </div>
    ),
  },
  {
    key: "reports",
    icon: TrendingUp,
    area: "Reporting",
    title: "Monday report, already written",
    text: "Five sources pulled together, with the one thing to watch.",
    metric: "2 h saved per week",
    how: ["Your CRM, billing and analytics", "Pulls the numbers and writes the summary", "What goes out on Monday"],
    steps: 4,
    size: "sm",
    scene: (p) => (
      <div className="ub-report">
        <div className="ub-chart" data-on={on(p, 1)}>
          {[42, 55, 48, 61, 58, 66, 78].map((h, i) => (
            <i key={i} style={{ ["--h" as string]: `${h}%`, ["--b" as string]: i }} />
          ))}
          <span className="ub-delta" data-on={on(p, 2)}>
            <TrendingUp /> +8.4 %
          </span>
        </div>
        <span className="ub-type ub-sum" data-on={on(p, 3)}>
          Revenue up 8.4 %, led by the Pro plan.
        </span>
        <span className="ub-flag" data-on={on(p, 4)}>
          <TriangleAlert /> Churn up in DACH
        </span>
      </div>
    ),
  },
];

const howLabels = ["Connects to", "AI does", "You decide"];

function UseCaseTile({ t, i }: { t: Tile; i: number }) {
  const [open, setOpen] = useState(false);
  const { ref, phase, resetting } = useLoop(t.steps, i, open);
  const Icon = t.icon;
  const id = `ub-how-${t.key}`;
  return (
    <article
      ref={ref}
      className={cn("ub-tile theme-dark", `ub-${t.size}`)}
      data-open={open ? "" : undefined}
      style={{ ["--ti" as string]: i }}
    >
      <div aria-hidden="true" className="ub-glow" />
      <header className="ub-head">
        <span className="ub-kicker">
          <Icon className="size-3.5" /> {t.area}
        </span>
        <span className="ub-metric">{t.metric}</span>
      </header>
      <div className="ub-stagewrap">
        <div aria-hidden="true" className={cn("ub-stage", resetting && "is-resetting")}>
          {t.scene(phase)}
        </div>
        <div id={id} className="ub-how" role="region" aria-label={`How it runs: ${t.title}`}>
          <ol>
            {t.how.map((h, k) => (
              <li key={howLabels[k]} style={{ ["--k" as string]: k }}>
                <span className="ub-how-n">0{k + 1}</span>
                <span className="min-w-0">
                  <span className="ub-how-k">{howLabels[k]}</span>
                  <span className="ub-how-v">{h}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <div className="ub-copy">
        <h3 className="text-[1.1875rem] font-semibold leading-snug tracking-[-0.02em]">{t.title}</h3>
        <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-muted-foreground">{t.text}</p>
        <div className="ub-foot">
          <a href="#contact" onClick={() => prefillContact(t.title)} className="ub-cta">
            Start with this <ArrowRight className="size-3.5" />
          </a>
          <button
            type="button"
            className="ub-how-btn"
            aria-expanded={open}
            aria-controls={id}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "Back to demo" : "How it runs"} <Plus />
          </button>
        </div>
      </div>
    </article>
  );
}

export function UseCaseWall() {
  return (
    <div className="ub-grid">
      {tiles.map((t, i) => (
        <UseCaseTile key={t.key} t={t} i={i} />
      ))}
    </div>
  );
}
