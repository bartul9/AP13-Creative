import { Check, FileText, Mail, MessageSquare, TrendingUp, UserPlus } from "lucide-react";

type Screen = {
  queue: string;
  icon: typeof Mail;
  item: string;
  meta: string;
  rows: [string, string][];
  draft: string;
  action: string;
  secondary?: string;
};

/** Sample "what the person sees" screen for each use case (illustrative data). */
const screens: Record<string, Screen> = {
  "Inbox & ticket triage": {
    queue: "support/queue",
    icon: Mail,
    item: "Where is my order #10482?",
    meta: "Email · Petra K. · 2 min ago",
    rows: [
      ["Intent", "Order status"],
      ["Urgency", "Normal"],
      ["Order", "Shipped Tue, DPD"],
    ],
    draft: "Hi Petra, your order left our warehouse on Tuesday. Tracking: DPD 0482…",
    action: "Approve & send",
    secondary: "Edit",
  },
  "Lead qualification agent": {
    queue: "sales/leads",
    icon: UserPlus,
    item: "Northwind Logistics",
    meta: "Website form · 120 employees",
    rows: [
      ["Fit score", "82 / 100"],
      ["Budget", "Mentioned"],
      ["Timing", "This quarter"],
    ],
    draft: "Researched company and contact. Personal intro drafted with two case links.",
    action: "Approve outreach",
    secondary: "Skip",
  },
  "Document processing": {
    queue: "ops/documents",
    icon: FileText,
    item: "invoice_2291.pdf",
    meta: "Upload · supplier Kvarner d.o.o.",
    rows: [
      ["Amount", "€4,812.50"],
      ["VAT", "25 %"],
      ["Confidence", "71 % · check"],
    ],
    draft: "Fields extracted. Low confidence on the due date, so this one waits for you.",
    action: "Confirm & post",
    secondary: "Fix field",
  },
  "Company knowledge assistant": {
    queue: "assistant/ask",
    icon: MessageSquare,
    item: "What's our refund window for EU orders?",
    meta: "Slack · #support",
    rows: [
      ["Source 1", "refund-policy.pdf · p.2"],
      ["Source 2", "eu-terms.md"],
    ],
    draft: "30 days from delivery, 14 days for opened items. Both sources agree.",
    action: "Answered with sources",
  },
  "Automated reports & insights": {
    queue: "reports/weekly",
    icon: TrendingUp,
    item: "Weekly sales summary",
    meta: "Every Monday · 07:00",
    rows: [
      ["Revenue", "+8.4 % w/w"],
      ["Top product", "Pro plan"],
      ["Flag", "Churn up in DACH"],
    ],
    draft: "Summary and three charts ready. One anomaly flagged for a closer look.",
    action: "Send to team",
    secondary: "Preview",
  },
};

export function UseCaseScreen({ title }: { title: string }) {
  const s = screens[title];
  if (!s) return null;
  const Icon = s.icon;
  const approve = !!s.secondary;
  return (
    <div className="log-line overflow-hidden rounded-[var(--card-r-in)] border border-line bg-card shadow-e3">
      <div className="flex items-center justify-between border-b border-line bg-[var(--n-25)] px-4 py-2.5 font-mono text-[0.6875rem] text-faint">
        <span>
          {s.queue.split("/")[0]}/<span className="text-primary">{s.queue.split("/")[1]}</span>
        </span>
        <span className="uppercase tracking-[0.08em]">Sample</span>
      </div>
      <div className="p-4">
        <div className="flex items-start gap-3">
          <span className="flex size-8 flex-shrink-0 items-center justify-center rounded-lg bg-secondary">
            <Icon className="size-4" />
          </span>
          <div className="min-w-0">
            <p className="truncate text-[0.9375rem] font-semibold leading-snug">{s.item}</p>
            <p className="mt-0.5 text-xs text-faint">{s.meta}</p>
          </div>
        </div>
        <dl className="mt-4 divide-y divide-line border-y border-line text-[0.8125rem]">
          {s.rows.map(([k, v]) => (
            <div key={k} className="flex items-center justify-between gap-3 py-2">
              <dt className="text-muted-foreground">{k}</dt>
              <dd className="text-right font-medium">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 rounded-xl border border-[var(--c-200)] bg-accent px-3 py-2.5 text-[0.8125rem] leading-relaxed">{s.draft}</p>
        <div className="mt-4 flex items-center justify-end gap-2">
          {approve ? (
            <>
              <span className="inline-flex h-8 items-center rounded-full px-3 text-[0.8125rem] font-medium text-muted-foreground ring-1 ring-line">{s.secondary}</span>
              <span className="inline-flex h-8 items-center gap-1.5 rounded-full bg-foreground px-3.5 text-[0.8125rem] font-semibold text-background">
                <Check className="size-3.5" strokeWidth={2.5} /> {s.action}
              </span>
            </>
          ) : (
            <span className="badge badge-ok">
              <Check className="size-3" strokeWidth={3} /> {s.action}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
