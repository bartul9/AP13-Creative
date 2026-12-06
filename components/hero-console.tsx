"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type FormEvent } from "react";
import { ArrowUp, Check, FileText, Inbox, LifeBuoy, MousePointerClick, Sparkles, BookOpen, UserRound, type LucideIcon } from "lucide-react";
import { AgentCore } from "@/components/agent-core";
import { openAgent } from "@/components/agent-dock";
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
  /** the real work product, when the live agent did the task */
  draft?: string;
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

/** a visitor's own task: picks the closest kind of work from a few words */
const kinds: { re: RegExp; work: [string, string, string]; result: string }[] = [
  { re: /refund|invoice|charge|bill|pay/i, work: ["Reading your request", "Checking billing", "Drafting the reply"], result: "Reply drafted · ready to send" },
  { re: /order|pdf|po\b|purchase|stock/i, work: ["Reading the document", "Matching items in the ERP", "Building the order"], result: "Order ready · 12 lines" },
  { re: /lead|sales|prospect|client|customer/i, work: ["Researching the company", "Scoring the fit", "Drafting an intro"], result: "Lead scored 84 · intro drafted" },
  { re: /meet|call|schedul|calendar|book/i, work: ["Checking calendars", "Finding free slots", "Drafting the invite"], result: "Invite drafted · 2 slots" },
  { re: /report|summar|numbers|kpi|week/i, work: ["Pulling the data", "Comparing with last week", "Writing the summary"], result: "Summary ready · 3 insights" },
  { re: /ticket|support|email|reply|question|answer/i, work: ["Reading the message", "Finding the answer", "Drafting the reply"], result: "Answer drafted with source" },
];
const SUGGEST = ["Reply to a refund request", "Turn this PDF into an order", "Qualify a new lead"];

function makeTask(text: string): Task {
  const t = text.trim().replace(/\s+/g, " ").slice(0, 70);
  const k = kinds.find((x) => x.re.test(t));
  return {
    icon: UserRound,
    src: "You",
    from: "just now",
    text: t.charAt(0).toUpperCase() + t.slice(1),
    work: k ? k.work : ["Understanding the task", "Using your tools", "Preparing the result"],
    result: k ? k.result : "Draft ready for your OK",
    saved: 10,
  };
}

type Wires = { w: number; h: number; inp: string[]; out: string[] };

/**
 * The hero's live agent, straight on the page: work comes in on the left,
 * a signal carries it into the agent's core, the agent works through it,
 * and a second signal carries the result to the right, where it waits for
 * a person to approve. Visitors can hand it a task of their own and
 * approve the result. Pauses off screen and in hidden tabs; one still
 * frame under reduced motion.
 */
export function HeroConsole() {
  const [n, setN] = useState(3);
  const [still, setStill] = useState(false);
  const [custom, setCustom] = useState<Record<number, Task>>({});
  const [approved, setApproved] = useState<Record<number, boolean>>({});
  const [hold, setHold] = useState<number | null>(null); // a visitor's result waiting for their click
  const [draft, setDraft] = useState("");
  const [thinking, setThinking] = useState<string | null>(null); // a visitor's task the live agent is working on
  const [shownDraft, setShownDraft] = useState<Task | null>(null);
  const [wires, setWires] = useState<Wires>({ w: 0, h: 0, inp: [], out: [] });
  const ref = useRef<HTMLDivElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const inLane = useRef<HTMLDivElement>(null);
  const outLane = useRef<HTMLDivElement>(null);
  const orb = useRef<HTMLSpanElement>(null);

  const at = (k: number) => custom[k] ?? tasks[((k % tasks.length) + tasks.length) % tasks.length];

  const measure = useCallback(() => {
    const g = grid.current?.getBoundingClientRect();
    const a = inLane.current?.getBoundingClientRect();
    const b = outLane.current?.getBoundingClientRect();
    const o = orb.current?.getBoundingClientRect();
    if (!g || !a || !b || !o) return;
    const cy = o.top + o.height / 2 - g.top;
    const edge = o.width * 0.12; // the sphere fills ~76% of its box
    const curve = (x1: number, y1: number, x2: number, y2: number) => {
      const dx = (x2 - x1) * 0.55;
      return `M${x1},${y1} C${x1 + dx},${y1} ${x2 - dx},${y2} ${x2},${y2}`;
    };
    const slots = [0, 1, 2].map((s) => s * ROW + ITEM / 2);
    setWires({
      w: g.width,
      h: g.height,
      inp: slots.map((y) => curve(a.right - g.left, a.top - g.top + y, o.left - g.left + edge, cy)),
      out: slots.map((y) => curve(o.right - g.left - edge, cy, b.left - g.left, b.top - g.top + y)),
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
      if (visible && !document.hidden && hold === null && thinking === null) id = window.setInterval(() => setN((v) => v + 1), STEP);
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
  }, [hold, thinking]);

  // a visitor's task goes to the live agent; it really does the work and returns its steps,
  // the result and a draft. If the live agent is offline, the demo carries on with a sample.
  const place = (k: number, task: Task) => {
    setCustom((c) => ({ ...c, [k]: task }));
    setN(k + 1);
    setHold(k);
  };
  const submit = async (text: string, e?: FormEvent) => {
    e?.preventDefault();
    const t = text.trim();
    if (!t || hold !== null || thinking !== null) return;
    const k = n;
    setDraft("");
    setShownDraft(null);
    setThinking(t);
    try {
      const res = await fetch("/api/agent/task", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ task: t }),
      });
      if (!res.ok) throw new Error(String(res.status));
      const run = (await res.json()) as { source: string; steps: string[]; result: string; draft: string };
      const base = makeTask(t);
      place(k, {
        ...base,
        src: run.source || "You",
        from: "your task",
        work: [run.steps[0] ?? base.work[0], run.steps[1] ?? base.work[1], run.steps[2] ?? base.work[2]],
        result: run.result || base.result,
        draft: run.draft || undefined,
      });
    } catch {
      place(k, makeTask(t));
    } finally {
      setThinking(null);
    }
  };
  // if nobody clicks, carry on after a while
  useEffect(() => {
    if (hold === null) return;
    const t = window.setTimeout(() => setHold(null), 14000);
    return () => window.clearTimeout(t);
  }, [hold]);
  const approve = (k: number) => {
    setApproved((a) => ({ ...a, [k]: true }));
    const t = custom[k];
    if (t?.draft) setShownDraft(t);
    window.setTimeout(() => setHold(null), 1400);
  };

  const current = at(n - 1);
  const handled = 118 + n;
  let minutes = 1240;
  for (let k = 0; k < n; k++) minutes += at(k).saved;
  const hours = (minutes / 60).toFixed(1);

  // queue: k = n-1 is leaving into the agent, n..n+2 are waiting, n+3 is arriving
  const incoming = [n - 1, n, n + 1, n + 2, n + 3];
  // done: k = n-1 is the newest (waits for approval), older ones are approved
  const done = [n - 1, n - 2, n - 3, n - 4];
  const mine = hold !== null || thinking !== null;

  return (
    <div ref={ref} aria-label="A sample AI agent handling incoming work; each result waits for a person to approve" role="region" className="hf">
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
              {[0, 0.12, 0.24].map((b) => (
                <circle key={`a${b}`} r={b ? 3 : 4.5} className="hf-dot" opacity="0">
                  <animate attributeName="opacity" values={`0;${b ? 0.6 : 1};${b ? 0.6 : 1};0`} keyTimes="0;0.15;0.85;1" dur="0.9s" begin={`${b}s`} fill="freeze" />
                  <animateMotion dur="0.9s" begin={`${b}s`} fill="freeze" path={wires.inp[0]} calcMode="spline" keyTimes="0;1" keySplines="0.5 0 0.3 1" />
                </circle>
              ))}
              {[0, 0.12, 0.24].map((b) => (
                <circle key={`b${b}`} r={b ? 3 : 4.5} className="hf-dot" opacity="0">
                  <animate attributeName="opacity" values={`0;${b ? 0.6 : 1};${b ? 0.6 : 1};0`} keyTimes="0;0.15;0.85;1" dur="0.9s" begin={`${2.3 + b}s`} fill="freeze" />
                  <animateMotion dur="0.9s" begin={`${2.3 + b}s`} fill="freeze" path={wires.out[0]} calcMode="spline" keyTimes="0;1" keySplines="0.5 0 0.3 1" />
                </circle>
              ))}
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
                  className={cn("hf-item", slot < 0 && "is-leaving", slot > 2 && "is-arriving", slot === 0 && "is-next", slot === 2 && "slot-2", custom[k] && "is-mine")}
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
            <span ref={orb} className="hf-orb">
              <AgentCore pulse={n} busy={!still} />
            </span>
          </div>
          {thinking !== null ? (
            <div key="thinking" className="hf-trace">
              <p className="hf-status">
                <span className="hf-status-dot" /> Live AI · reading your task
              </p>
              <ol className="hf-work hf-work-live">
                <li>
                  <span className="hf-tick" aria-hidden="true">
                    <span className="hf-spin" />
                  </span>
                  <span className="hf-step">&ldquo;{thinking}&rdquo;</span>
                </li>
              </ol>
            </div>
          ) : (
          <div key={`t${n}`} className="hf-trace">
            <p className="hf-status">
              <span className="hf-status-dot" /> {custom[n - 1]?.draft ? "Live AI · working on your task" : custom[n - 1] ? "Working on your task" : "Working"}
            </p>
            <ol className="hf-work">
              {current.work.map((w, i) => (
                <li key={w} style={{ ["--i" as string]: i }}>
                  <span className="hf-tick" aria-hidden="true">
                    <span className="hf-spin" />
                    <Check strokeWidth={3.5} />
                  </span>
                  <span className="hf-step">{w}</span>
                  <span className="hf-ms">{(0.4 + ((w.length * 7) % 9) / 10).toFixed(1)}s</span>
                </li>
              ))}
            </ol>
          </div>
          )}
        </div>

        {/* ready for you */}
        <div className="hf-col">
          <p className="hf-label">Ready for your OK</p>
          <div ref={outLane} className="hf-lane">
            {done.map((k) => {
              const t = at(k);
              const slot = n - 1 - k;
              const yours = !!custom[k];
              const ok = approved[k];
              return (
                <div
                  key={k}
                  className={cn("hf-item hf-done", slot === 0 && "is-new", slot > 2 && "is-leaving", slot === 2 && "slot-2", yours && "is-mine", ok && "is-ok")}
                  style={{ translate: `0 ${Math.min(3, slot) * ROW}px` }}
                >
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[0.6875rem] text-faint">{yours ? "Your task" : t.src}</span>
                    <span className="block truncate text-[0.875rem] font-medium">{t.result}</span>
                  </span>
                  {slot === 0 && yours && !ok ? (
                    <button type="button" onClick={() => approve(k)} className="hf-approve hf-approve-live">
                      Approve
                    </button>
                  ) : slot === 0 && !ok ? (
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

      {/* hand it a task */}
      <form onSubmit={(e) => submit(draft, e)} className={cn("hf-ask", mine && "is-busy")}>
        <Sparkles className="hf-ask-ico" />
        <label htmlFor="hf-task" className="sr-only">
          Give the agent a task
        </label>
        <input
          id="hf-task"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          maxLength={160}
          autoComplete="off"
          placeholder={
            thinking !== null
              ? "The agent is on it…"
              : hold !== null
                ? approved[hold] ? "Approved. That's the whole loop." : "Your result is on the right. Approve it."
                : "Give the agent a real task, e.g. reply to a refund request"
          }
          disabled={mine}
        />
        <button type="submit" aria-label="Send task" disabled={mine || !draft.trim()} className="hf-ask-send">
          <ArrowUp className="size-4" />
        </button>
      </form>
      <div className="hf-suggest">
        {SUGGEST.map((s) => (
          <button key={s} type="button" disabled={mine} onClick={() => submit(s)} className="hf-chip">
            {s}
          </button>
        ))}
      </div>

      {shownDraft?.draft ? (
        <div className="hf-draft" role="status">
          <div className="hf-draft-head">
            <span className="hf-draft-tag">
              <Check strokeWidth={3} /> Approved by you
            </span>
            <span className="hf-draft-src">
              {shownDraft.src} · {shownDraft.result}
            </span>
            <button type="button" className="hf-draft-x" onClick={() => setShownDraft(null)} aria-label="Close the draft">
              ×
            </button>
          </div>
          <p className="hf-draft-body">{shownDraft.draft}</p>
          <div className="hf-draft-foot">
            <span>Written by real AI just now. Sample details are invented.</span>
            <button type="button" onClick={() => openAgent(`How would an agent like this work for our team? The task was: ${shownDraft.text}`)} className="hf-draft-cta">
              <Sparkles className="size-3.5" /> Ask how this works for your team
            </button>
          </div>
        </div>
      ) : null}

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
