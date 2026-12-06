"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  FileText,
  Hash,
  Mail,
  MessageSquare,
  Sparkles,
  TrendingUp,
  UserCheck,
  UserPlus,
  type LucideIcon,
} from "lucide-react";
import { prefillContact } from "@/lib/contact";
import { cn } from "@/lib/utils";

type Kind = "email" | "lead" | "doc" | "chat" | "report";

type Demo = {
  nav: string;
  area: string;
  title: string;
  icon: LucideIcon;
  count: number;
  kind: Kind;
  queue: [string, string][];
  preview: { name: string; meta: string; body: string; lines?: [string, string][]; bars?: number[] };
  log: [string, string, string];
  fields: [string, string, boolean?][];
  result: { label: string; text: string; chips?: string[] };
  action?: [string, string];
  done: string;
  saved: string;
  signer: string;
};

/** Sample data only: what each workflow looks like for the person using it. */
const demos: Demo[] = [
  {
    nav: "Support inbox",
    area: "Customer support",
    title: "Inbox & ticket triage",
    icon: Mail,
    count: 12,
    kind: "email",
    queue: [
      ["Where is my order #10482?", "Petra K. · just now"],
      ["Invoice copy for March", "Marko B. · 4 min"],
      ["Return label not working", "Ana P. · 9 min"],
    ],
    preview: {
      name: "Petra Kovač",
      meta: "To support@ · Where is my order #10482?",
      body: "Hi, I ordered on Friday and still have no tracking number. Can you check what's happening? Thanks, Petra",
    },
    log: ["Read the email and tagged intent", "Found order #10482 in your shop", "Drafted a reply with tracking"],
    fields: [
      ["Intent", "Order status"],
      ["Urgency", "Normal"],
      ["Order", "#10482 · shipped Tue"],
    ],
    result: {
      label: "Draft reply",
      text: "Hi Petra, your order left our warehouse on Tuesday with DPD. Tracking: 0482 1193. It should arrive tomorrow.",
    },
    action: ["Edit", "Approve & send"],
    done: "Reply sent to Petra",
    saved: "4 min saved",
    signer: "Support lead",
  },
  {
    nav: "New leads",
    area: "Sales",
    title: "Lead qualification",
    icon: UserPlus,
    count: 5,
    kind: "lead",
    queue: [
      ["Northwind Logistics", "Website form · just now"],
      ["Adria Foods", "Website form · 1 h"],
      ["Jadran Marine", "LinkedIn · 3 h"],
    ],
    preview: {
      name: "Northwind Logistics",
      meta: "Ivana Marić · Head of Operations",
      body: "We quote 40+ shipments a day by hand. Looking for a way to speed this up before peak season.",
    },
    log: ["Researched the company and contact", "Scored fit against your best customers", "Created the CRM record and found slots"],
    fields: [
      ["Fit score", "82 / 100"],
      ["Size", "120 people"],
      ["Timing", "This quarter"],
    ],
    result: {
      label: "Intro email",
      text: "Hi Ivana, thanks for reaching out. We helped two logistics teams cut quoting time in half. Would Tuesday 10:00 or Wednesday 14:00 work for a call?",
    },
    action: ["Skip", "Approve outreach"],
    done: "Intro sent, meeting proposed",
    saved: "25 min saved",
    signer: "Sales rep",
  },
  {
    nav: "Documents",
    area: "Operations",
    title: "Document processing",
    icon: FileText,
    count: 31,
    kind: "doc",
    queue: [
      ["invoice_2291.pdf", "Kvarner d.o.o. · just now"],
      ["delivery_note_77.jpg", "Scan · 12 min"],
      ["contract_renewal.pdf", "Email · 1 h"],
    ],
    preview: {
      name: "Kvarner d.o.o.",
      meta: "Invoice 2291",
      body: "",
      lines: [
        ["Consulting, November", "€3,850.00"],
        ["VAT 25 %", "€962.50"],
        ["Total", "€4,812.50"],
        ["Due", "15.01.2027"],
      ],
    },
    log: ["Read the PDF and found 12 fields", "Checked totals and VAT", "Flagged one low-confidence field"],
    fields: [
      ["Total", "€4,812.50"],
      ["VAT", "25 %"],
      ["Due date", "71 % sure · check", true],
    ],
    result: {
      label: "Ready for your ERP",
      text: "All fields extracted and totals check out. The due date is hard to read, so this one waits for you.",
      chips: ["Supplier matched", "PO 4471 matched"],
    },
    action: ["Fix field", "Confirm & post"],
    done: "Posted to your ERP",
    saved: "6 min saved",
    signer: "Ops, only unsure docs",
  },
  {
    nav: "Ask the team",
    area: "Internal tools",
    title: "Company knowledge",
    icon: MessageSquare,
    count: 8,
    kind: "chat",
    queue: [
      ["What's our refund window for EU orders?", "Tea · #support · just now"],
      ["Who approves travel over €500?", "Ivan · #ops · 20 min"],
      ["Where are the new logo files?", "Lana · #marketing · 1 h"],
    ],
    preview: {
      name: "Tea",
      meta: "#support",
      body: "What's our refund window for EU orders? A customer is asking about an opened item.",
    },
    log: ["Searched 1,240 documents", "Found two sources that agree", "Checked Tea is allowed to see them"],
    fields: [
      ["Source", "refund-policy.pdf · p.2"],
      ["Source", "eu-terms.md"],
      ["Access", "Support team"],
    ],
    result: {
      label: "Answer in Slack",
      text: "30 days from delivery. Opened items: 14 days, if the packaging is kept.",
      chips: ["refund-policy.pdf · p.2", "eu-terms.md"],
    },
    done: "Answered with sources",
    saved: "Nobody had to ask around",
    signer: "Nobody: answers cite sources",
  },
  {
    nav: "Reports",
    area: "Reporting",
    title: "Weekly reports",
    icon: TrendingUp,
    count: 3,
    kind: "report",
    queue: [
      ["Weekly sales summary", "Every Monday · 07:00"],
      ["Monthly churn review", "1st of month"],
      ["Stock levels", "Daily · 06:00"],
    ],
    preview: {
      name: "Weekly sales",
      meta: "Shop · CRM · Stripe · Ads · Sheets",
      body: "",
      bars: [42, 55, 48, 61, 58, 66, 74],
    },
    log: ["Pulled data from 5 sources", "Compared with last week", "Wrote the summary and flagged one thing"],
    fields: [
      ["Revenue", "+8.4 % week on week"],
      ["Top product", "Pro plan"],
      ["Churn", "Up in DACH", true],
    ],
    result: {
      label: "Monday summary",
      text: "Revenue is up 8.4 % on last week, led by the Pro plan. Churn rose in DACH: 3 accounts cancelled after the price change.",
    },
    action: ["Preview", "Send to team"],
    done: "Sent to #leadership",
    saved: "2 h saved",
    signer: "Manager",
  },
];

const STEPS = ["Comes in", "AI prepares", "You approve"];
const PHASE = 3400; // ms per step while the demo plays itself

export function UseCaseApp() {
  const [{ d, step, approved }, setS] = useState({ d: 0, step: 0, approved: false });
  const [auto, setAuto] = useState(true);
  const ref = useRef<HTMLDivElement>(null);

  // plays itself while on screen until someone clicks
  useEffect(() => {
    const el = ref.current;
    if (!el || !auto || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let id = 0;
    let visible = false;
    const tick = () =>
      setS((s) =>
        s.step < 2
          ? { ...s, step: s.step + 1 }
          : !s.approved
            ? { ...s, approved: true }
            : { d: (s.d + 1) % demos.length, step: 0, approved: false },
      );
    const run = () => {
      window.clearInterval(id);
      if (visible && !document.hidden) id = window.setInterval(tick, PHASE);
    };
    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        run();
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    document.addEventListener("visibilitychange", run);
    return () => {
      window.clearInterval(id);
      io.disconnect();
      document.removeEventListener("visibilitychange", run);
    };
  }, [auto]);

  const go = (nd: number, ns = 0) => {
    setAuto(false);
    setS({ d: nd, step: ns, approved: false });
  };
  const demo = demos[d];
  const isAuto = !demo.action;
  const stepLabel = (i: number) => (i === 2 && isAuto ? "Answered" : STEPS[i]);
  const approve = () => {
    setAuto(false);
    setS((s) => ({ ...s, approved: true }));
  };
  const next = () => (step < 2 ? go(d, step + 1) : go((d + 1) % demos.length));

  return (
    <div ref={ref} className="ucapp">
      {/* window bar */}
      <div className="ucapp-bar">
        <span className="flex gap-1.5" aria-hidden>
          <i className="ucapp-dot" />
          <i className="ucapp-dot" />
          <i className="ucapp-dot" />
        </span>
        <span className="truncate font-mono text-[0.6875rem] text-faint">
          ops.yourcompany.ai / <span className="text-foreground">{demo.nav.toLowerCase().replace(/ /g, "-")}</span>
        </span>
        <span className="ucapp-live">
          <i /> Agent online
        </span>
      </div>

      <div className="ucapp-body">
        {/* sidebar */}
        <nav aria-label="Use cases" className="ucapp-side">
          <p className="ucapp-side-label">Workflows</p>
          <div className="ucapp-nav">
            {demos.map((x, i) => {
              const Icon = x.icon;
              return (
                <button key={x.title} type="button" onClick={() => go(i)} aria-current={i === d} className={cn("ucapp-nav-item", i === d && "is-on")}>
                  <Icon className="size-4 flex-shrink-0" strokeWidth={1.75} />
                  <span className="truncate">{x.nav}</span>
                  <span className="ucapp-count">{x.count}</span>
                </button>
              );
            })}
          </div>
          <div className="ucapp-me max-lg:hidden">
            <span className="ucapp-avatar">You</span>
            <span className="min-w-0">
              <span className="block text-[0.8125rem] font-medium">Your team</span>
              <span className="block truncate text-xs text-faint">Approves what matters</span>
            </span>
          </div>
        </nav>

        {/* main */}
        <div className="ucapp-main">
          <div className="ucapp-head">
            <div className="min-w-0">
              <p className="ucapp-kicker">{demo.area}</p>
              <h3 className="mt-1 text-xl font-semibold tracking-tight md:text-2xl">{demo.title}</h3>
            </div>
            <span className="ucapp-signer">
              <UserCheck className="size-3.5" />
              Signs off: {demo.signer}
            </span>
          </div>

          <div key={`${d}-${step}`} className="ucapp-stage">
            {step === 0 ? <StepIn demo={demo} /> : null}
            {step === 1 ? <StepPrepare demo={demo} /> : null}
            {step === 2 ? <StepApprove demo={demo} approved={approved} onApprove={approve} /> : null}
          </div>

          <div className="ucapp-foot">
            <ol className="ucapp-steps" aria-label="Steps">
              {STEPS.map((_, i) => (
                <li key={i} className="contents">
                  {i > 0 ? <span aria-hidden className={cn("ucapp-step-line", i <= step && "is-done")} /> : null}
                  <button type="button" onClick={() => go(d, i)} aria-current={i === step ? "step" : undefined} className={cn("ucapp-step", i === step && "is-on", i < step && "is-done")}>
                    <span className="ucapp-step-n">{i < step ? <Check className="size-3" strokeWidth={3} /> : i + 1}</span>
                    <span className="max-sm:hidden">{stepLabel(i)}</span>
                  </button>
                </li>
              ))}
            </ol>
            <span className="flex items-center gap-2">
              <button type="button" onClick={() => (step > 0 ? go(d, step - 1) : go((d + demos.length - 1) % demos.length))} className="ucapp-btn" aria-label="Back">
                <ArrowLeft className="size-4" />
              </button>
              <button type="button" onClick={next} className="ucapp-btn ucapp-btn-primary">
                {step < 2 ? (
                  <>
                    Next: {stepLabel(step + 1)} <ArrowRight className="size-4" />
                  </>
                ) : (
                  <>
                    Next use case <ArrowRight className="size-4" />
                  </>
                )}
              </button>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function StepIn({ demo }: { demo: Demo }) {
  return (
    <div className="ucapp-split">
      <ul className="ucapp-queue">
        {demo.queue.map(([t, m], i) => (
          <li key={t} className={cn("ucapp-q", i === 0 && "is-new")} style={{ "--i": i } as React.CSSProperties}>
            <span className="ucapp-q-dot" />
            <span className="min-w-0">
              <span className="block truncate text-[0.875rem] font-medium">{t}</span>
              <span className="block truncate text-xs text-faint">{m}</span>
            </span>
            {i === 0 ? <span className="ucapp-new">New</span> : null}
          </li>
        ))}
        <li aria-hidden className="ucapp-q-label">Earlier</li>
        {[0, 1].map((k) => (
          <li key={k} aria-hidden className="ucapp-q ucapp-q-ghost">
            <span className="ucapp-q-dot" />
            <span className="flex-1 space-y-1.5">
              <i className="ucapp-skel w-3/4" />
              <i className="ucapp-skel w-1/3" />
            </span>
            <Check className="size-3.5 text-faint" />
          </li>
        ))}
      </ul>
      <div className="ucapp-pane">
        <Preview demo={demo} step={0} />
        <p className="ucapp-picked">
          <Sparkles className="size-3.5" /> The agent picked this up in 0.4 s
        </p>
      </div>
    </div>
  );
}

function StepPrepare({ demo }: { demo: Demo }) {
  return (
    <div className="ucapp-split ucapp-split-even">
      <div className="ucapp-pane">
        <Preview demo={demo} step={1} />
      </div>
      <div className="ucapp-agent">
        <p className="ucapp-agent-head">
          <span className="ucapp-agent-ico">
            <Sparkles className="size-3.5" />
          </span>
          AI agent
        </p>
        <ul className="mt-3 space-y-2.5">
          {demo.log.map((l, i) => (
            <li key={l} className="ucapp-log" style={{ "--i": i } as React.CSSProperties}>
              <span className="ucapp-log-tick">
                <Check className="size-2.5" strokeWidth={3.5} />
              </span>
              {l}
            </li>
          ))}
        </ul>
        <dl className="ucapp-fields">
          {demo.fields.map(([k, v, warn], i) => (
            <div key={`${k}${i}`} className="ucapp-field" style={{ "--i": i + 3 } as React.CSSProperties}>
              <dt>{k}</dt>
              <dd className={cn(warn && "is-warn")}>{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

function StepApprove({ demo, approved, onApprove }: { demo: Demo; approved: boolean; onApprove: () => void }) {
  const auto = !demo.action;
  const done = approved || auto;
  return (
    <div className="ucapp-split ucapp-split-even">
      <div className={cn("ucapp-result", done && "is-done")}>
        {demo.kind === "email" || demo.kind === "lead" || demo.kind === "chat" ? (
          <div className="ucapp-quote">
            <span className="ucapp-avatar ucapp-avatar-xs">{demo.preview.name[0]}</span>
            <p className="min-w-0">
              <span className="font-medium text-foreground">{demo.preview.name}</span>
              <span className="mt-0.5 line-clamp-2 block">{demo.preview.body}</span>
            </p>
          </div>
        ) : null}
        <p className="ucapp-kicker">{demo.result.label}</p>
        <p className="mt-2.5 text-[0.9375rem] leading-relaxed">{demo.result.text}</p>
        {demo.result.chips ? (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {demo.result.chips.map((c) => (
              <span key={c} className="ucapp-chip">
                {c}
              </span>
            ))}
          </div>
        ) : null}
        <dl className="ucapp-checked">
          <p className="ucapp-side-label !px-0">Checked by the agent</p>
          {demo.fields.map(([k, v, warn], i) => (
            <div key={`${k}${i}`}>
              <dt>{k}</dt>
              <dd className={cn(warn && "is-warn")}>{v}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-5 flex items-center justify-end gap-2">
          {demo.action && !approved ? (
            <>
              <span className="ucapp-btn ucapp-btn-ghost">{demo.action[0]}</span>
              <button type="button" onClick={onApprove} className="ucapp-approve">
                <Check className="size-3.5" strokeWidth={2.75} /> {demo.action[1]}
              </button>
            </>
          ) : (
            <span className="ucapp-sent">
              <Check className="size-3.5" strokeWidth={3} /> {auto ? "Posted automatically" : "Approved"}
            </span>
          )}
        </div>
      </div>

      <div className="ucapp-outcome">
        {done ? (
          <div className="ucapp-done">
            <span className="ucapp-done-ring">
              <Check className="size-6" strokeWidth={2.5} />
            </span>
            <p className="mt-4 text-lg font-semibold tracking-tight">{demo.done}</p>
            <p className="mt-1 font-mono text-xs uppercase tracking-[0.08em] text-primary">{demo.saved}</p>
            <a href="#contact" onClick={() => prefillContact(demo.title)} className="link-arrow mt-5 inline-flex text-sm">
              I want this for my team <ArrowUpRight className="size-4" />
            </a>
          </div>
        ) : (
          <div className="ucapp-wait">
            <span className="ucapp-wait-ring">
              <UserCheck className="size-5" strokeWidth={1.75} />
            </span>
            <p className="mt-4 text-[0.9375rem] font-medium">Nothing goes out until you click.</p>
            <p className="mt-1 text-sm text-faint">Try it: approve the draft.</p>
          </div>
        )}
      </div>
    </div>
  );
}

function Preview({ demo, step }: { demo: Demo; step: number }) {
  const p = demo.preview;
  const lit = step > 0;
  if (demo.kind === "doc") {
    return (
      <div className="ucapp-doc">
        <div className="flex items-start justify-between">
          <div>
            <p className="font-mono text-[0.625rem] uppercase tracking-[0.12em] text-faint">{p.meta}</p>
            <p className="mt-1 text-[0.9375rem] font-semibold">{p.name}</p>
          </div>
          <FileText className="size-5 text-faint" strokeWidth={1.5} />
        </div>
        <div className="mt-4 space-y-1.5" aria-hidden>
          <i className="ucapp-skel w-3/4" />
          <i className="ucapp-skel w-1/2" />
        </div>
        <dl className="mt-4 space-y-1 text-[0.8125rem]">
          {p.lines!.map(([k, v], i) => (
            <div key={k} className={cn("ucapp-doc-line", lit && (i === 3 ? "is-warn" : i >= 1 ? "is-lit" : ""))} style={{ "--i": i } as React.CSSProperties}>
              <dt className="text-muted-foreground">{k}</dt>
              <dd className="font-medium tabular-nums">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    );
  }
  if (demo.kind === "report") {
    const max = Math.max(...p.bars!);
    return (
      <div className="ucapp-report">
        <div className="flex items-baseline justify-between">
          <p className="text-[0.9375rem] font-semibold">{p.name}</p>
          <p className="font-mono text-[0.625rem] uppercase tracking-[0.1em] text-faint">7 days</p>
        </div>
        <div className="ucapp-chart" aria-hidden>
          {p.bars!.map((b, i) => (
            <i key={i} className={cn(i === p.bars!.length - 1 && lit && "is-lit")} style={{ height: `${(b / max) * 100}%`, "--i": i } as React.CSSProperties} />
          ))}
        </div>
        <p className="mt-3 truncate text-xs text-faint">{p.meta}</p>
      </div>
    );
  }
  if (demo.kind === "chat") {
    return (
      <div className="ucapp-msg">
        <p className="flex items-center gap-1 font-mono text-[0.6875rem] text-faint">
          <Hash className="size-3" />
          {p.meta.replace("#", "")}
        </p>
        <div className="mt-3 flex gap-3">
          <span className="ucapp-avatar ucapp-avatar-sm">{p.name[0]}</span>
          <div className="min-w-0">
            <p className="text-[0.8125rem] font-semibold">
              {p.name} <span className="ml-1 font-normal text-faint">09:41</span>
            </p>
            <p className="mt-1 text-[0.9375rem] leading-relaxed">{p.body}</p>
          </div>
        </div>
        {lit ? <p className="ucapp-typing">AP13 Assistant is looking it up…</p> : null}
        <div className="ucapp-reply" aria-hidden>
          <span>Message #{p.meta.replace("#", "")}</span>
          <i />
        </div>
      </div>
    );
  }
  // email and lead
  return (
    <div className="ucapp-msg">
      <div className="flex items-center gap-3">
        <span className="ucapp-avatar ucapp-avatar-sm">{p.name[0]}</span>
        <div className="min-w-0">
          <p className="truncate text-[0.875rem] font-semibold">{p.name}</p>
          <p className="truncate text-xs text-faint">{p.meta}</p>
        </div>
        {demo.kind === "lead" && lit ? <span className="ucapp-score">82</span> : null}
      </div>
      <p className="mt-4 text-[0.9375rem] leading-relaxed text-muted-foreground">{p.body}</p>
      <div className="ucapp-reply" aria-hidden>
        <span>{demo.kind === "lead" ? "Write to Ivana…" : "Reply…"}</span>
        <i />
      </div>
    </div>
  );
}
