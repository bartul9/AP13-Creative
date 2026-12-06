import {
  BrainCircuit,
  FileSearch,
  Gauge,
  MessagesSquare,
  Plug,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Wallet,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import type { UseCase } from "@/components/use-cases";

export type AiService = {
  id: string;
  icon: LucideIcon;
  title: string;
  stack: string;
  summary: string;
  plain: string;
  /** what a good first pilot looks like (services page) */
  pilot: string;
  /** box label for `pilot`, defaults to "A good first pilot" */
  pilotLabel?: string;
  deliverables: string[];
  /** three or four short tags shown on the service card */
  tags: string[];
};

export const aiServices: AiService[] = [
  {
    id: "integrations",
    icon: Plug,
    title: "AI Integrations",
    stack: "OpenAI · Claude · Gemini · REST · Webhooks",
    summary:
      "Wire large language models into the software you already run: your CRM, helpdesk, ERP, web app, or internal tools.",
    plain:
      "Your existing tools get a brain. Emails get summarised, tickets get routed, forms fill themselves, and nobody has to switch apps.",
    pilot: "Every inbound support email summarised and routed inside the helpdesk you already use.",
    tags: ["CRM · Helpdesk · ERP", "Structured output", "Cost monitoring"],
    deliverables: [
      "AI features inside the products you already have",
      "CRM, helpdesk and ERP connectors",
      "Structured results your systems can rely on",
      "Cost, latency and quality monitoring",
    ],
  },
  {
    id: "automation",
    icon: Workflow,
    title: "AI Agents & Automation",
    stack: "Agents · Tool use · MCP · n8n · Queues",
    summary:
      "Agents that take multi-step actions across your systems, with guardrails and a human approving anything that matters.",
    plain:
      "Repetitive back-office work runs on its own. Your team reviews and approves instead of copying data between tabs.",
    pilot: "Order emails read, matched to the customer in your CRM and drafted into the ERP, with one click to approve.",
    tags: ["Tool-using agents", "n8n · Make · code", "Human approval"],
    deliverables: [
      "Custom agents with tool access",
      "Workflow automation (n8n, Make, code)",
      "Human-in-the-loop approval steps",
      "Audit logs and failure alerts",
    ],
  },
  {
    id: "knowledge",
    icon: FileSearch,
    title: "Knowledge Assistants (RAG)",
    stack: "Embeddings · pgvector · Hybrid search · Citations",
    summary:
      "Private assistants that answer from your documents, policies and data, and cite the source for every answer.",
    plain:
      "Ask a question in plain language and get the answer from your own files, with a link to where it came from.",
    pilot: "An assistant over your policies and product docs that answers staff questions in Slack, with the source linked.",
    tags: ["Synced documents", "Cited answers", "Access control"],
    deliverables: [
      "Your documents imported and kept in sync",
      "Search that finds the right passage, not just keywords",
      "Answer citations and access control",
      "Evaluation sets to measure accuracy",
    ],
  },
  {
    id: "assistants",
    icon: MessagesSquare,
    title: "Chat & Voice Assistants",
    stack: "Web chat · WhatsApp · Voice · Streaming",
    summary:
      "Customer-facing assistants for your website, app or phone line that know your business and hand off to humans cleanly.",
    plain:
      "Customers get instant, accurate answers day and night, and your team only steps in when it really needs a person.",
    pilot: "A website assistant that answers your most common questions and books appointments into your calendar.",
    tags: ["Web chat", "WhatsApp · email · voice", "Bookings & leads"],
    deliverables: [
      "Branded chat widgets and in-app copilots",
      "WhatsApp, email and voice channels",
      "Booking, ordering and lead capture",
      "Escalation to your team with full context",
    ],
  },
  {
    id: "products",
    icon: Sparkles,
    title: "AI-Native Web & Mobile Apps",
    stack: "Next.js · React Native · Vercel AI SDK · Supabase",
    summary:
      "New products designed around AI from day one, from first prototype to App Store and production launch.",
    plain:
      "If AI is the product, I design and build the whole thing: interface, backend, models, and launch.",
    pilot: "A working prototype of the one AI feature your product depends on, running on real data.",
    tags: ["Product & UX", "Web + mobile", "Live answers"],
    deliverables: [
      "Product & UX design for AI experiences",
      "Full-stack web and mobile builds",
      "Interfaces that show answers as they are written",
      "Auth, billing and analytics",
    ],
  },
  {
    id: "strategy",
    icon: BrainCircuit,
    title: "AI Strategy & Audit",
    stack: "Process mapping · ROI · Prototypes · Roadmap",
    summary:
      "A focused audit of where AI saves real time or money in your company, backed by a working prototype, not a slide deck.",
    plain:
      "You learn exactly which tasks are worth automating first, what it costs, and you see it working before you commit.",
    pilotLabel: "What you leave with",
    pilot: "A ranked shortlist of workflows with effort, impact and a recommended first pilot.",
    tags: ["Process audit", "Ranked shortlist", "Working prototype", "Costed plan"],
    deliverables: [
      "Process and data audit",
      "Prioritised use-case shortlist",
      "Clickable or working prototype",
      "Build plan with costs and risks",
    ],
  },
];

export const useCases: UseCase[] = [
  {
    area: "Customer support",
    title: "Inbox & ticket triage",
    problem:
      "Support teams lose hours reading, tagging and routing repetitive emails and tickets before anyone writes a reply.",
    build: [
      "Classifier for intent, urgency and language",
      "Agent that pulls order or account context",
      "Draft replies queued for one-click approval",
    ],
    outcome:
      "Faster first responses and a team that spends its time on the conversations that actually need a human.",
    stack: ["Claude", "Helpdesk API", "n8n"],
  },
  {
    area: "Sales",
    title: "Lead qualification agent",
    problem:
      "Inbound leads wait in a form inbox while sales reps research companies by hand.",
    build: [
      "Enrichment from public company data",
      "Fit scoring against your ideal customer",
      "Automatic CRM records and meeting proposals",
    ],
    outcome:
      "Every lead is researched and scored within seconds, and good ones get a meeting slot while they are still interested.",
    stack: ["OpenAI", "CRM", "Calendar API"],
  },
  {
    area: "Operations",
    title: "Document processing",
    problem:
      "Invoices, contracts and forms arrive as PDFs and scans, and someone retypes them into spreadsheets or an ERP.",
    build: [
      "OCR and layout-aware extraction",
      "Validation rules and confidence thresholds",
      "Export to ERP, sheets or database",
    ],
    outcome:
      "Structured, validated data without manual retyping, and humans only review the documents the model is unsure about.",
    stack: ["Vision models", "Python", "PostgreSQL"],
  },
  {
    area: "Internal tools",
    title: "Company knowledge assistant",
    problem:
      "Answers live in wikis, drives and old chat threads, so the same questions get asked again and again.",
    build: [
      "Connectors for Drive, Notion, Confluence or files",
      "Permission-aware retrieval with citations",
      "Slack or Teams interface",
    ],
    outcome:
      "New and existing staff find answers in seconds, with a source link they can trust.",
    stack: ["RAG", "pgvector", "Slack"],
  },
  {
    area: "Reporting",
    title: "Automated reports & insights",
    problem:
      "Weekly reports are assembled by hand from five dashboards and rarely explain why numbers moved.",
    build: [
      "Scheduled data pulls from your sources",
      "AI-written summaries and anomaly notes",
      "Delivery by email, Slack or PDF",
    ],
    outcome:
      "Reports arrive on time, every time, with the context leadership actually asks for.",
    stack: ["SQL", "LLM", "Cron"],
  },
];

export type SafetyPoint = {
  icon: LucideIcon;
  label: string;
  title: string;
  text: string;
  footer: "chips-data" | "approval" | "accuracy" | "chips-cost";
};

export const safetyPoints: SafetyPoint[] = [
  {
    icon: ShieldCheck,
    label: "Data",
    title: "Your data stays yours",
    text: "Models that never train on your data, access by role, and EU or self-hosted options when compliance needs it.",
    footer: "chips-data",
  },
  {
    icon: UserCheck,
    label: "Approval",
    title: "A person approves what matters",
    text: "Anything important waits for a click. When the model is unsure, it asks instead of guessing.",
    footer: "approval",
  },
  {
    icon: Gauge,
    label: "Accuracy",
    title: "Accuracy is a number",
    text: "Each feature is tested on your real examples, before launch and after every change.",
    footer: "accuracy",
  },
  {
    icon: Wallet,
    label: "Cost",
    title: "Costs are capped",
    text: "Spend caps and alerts on your own account, and a log of every decision the system makes.",
    footer: "chips-cost",
  },
];

/* ============================================================
   Homepage content
   ============================================================ */

/** who signs off each use case */
export const approvers: Record<string, string> = {
  "Inbox & ticket triage": "Support lead, one click",
  "Lead qualification agent": "Sales rep, before outreach",
  "Document processing": "Ops, only low-confidence docs",
  "Company knowledge assistant": "Nobody: answers cite sources",
  "Automated reports & insights": "Manager, before sending",
};

export const pilotSteps = [
  {
    days: "Day 1–3",
    title: "Audit",
    text: "I map the workflow with your team and we agree a success target in numbers.",
  },
  {
    days: "Day 4–10",
    title: "Prototype",
    text: "Built on your real data. You see a demo twice a week, not a slide deck.",
  },
  {
    days: "Day 11–14",
    title: "Verdict",
    text: "Measured on real examples, plus a fixed-price plan for production.",
  },
];

export const workingRules = [
  { title: "Fixed, written scope", text: "You know what you get and what it costs before I start." },
  { title: "Demos, not status updates", text: "Working software on your data every week, twice a week during the pilot." },
  { title: "A direct line", text: "You talk to me, the person writing the code. No account managers." },
  { title: "An honest no", text: "If AI is the wrong tool for the task, I say so on the first call." },
];

export const caseFile = {
  title: "Property search you can talk to.",
  meta: [
    ["Client", "Austrian real-estate platform (under NDA)"],
    ["Role", "Front-end lead, AI features"],
    ["Status", "In progress"],
    ["Stack", "Next.js · TypeScript · AI SDK · agents"],
  ] as [string, string][],
  summary:
    "Buyers describe the home they want in their own words. One agent searches the listings, a second qualifies the lead, and a human agent gets a summary and owns the client from there.",
  blocks: [
    {
      label: "Problem",
      text: "Buyers couldn't express what they wanted through filters, and agents spent their days chasing leads that weren't ready to buy.",
    },
    {
      label: "Built",
      text: "Natural-language property search, a conversational agent that qualifies leads, and a handoff that gives the human agent a summary of every conversation.",
    },
    {
      label: "Kept safe",
      text: "The agents search and summarise; a person still owns every client conversation that leads to a viewing or an offer.",
    },
  ],
};

export const homeFaqs = [
  {
    q: "We have no AI experience. Where do we start?",
    a: "With the 2-week pilot. I map one workflow, build a working prototype on your data and measure it, so you see the value before committing to a full build.",
  },
  {
    q: "What does it cost and how long does it take?",
    a: "The pilot takes two weeks at a fixed price. A production integration or agent typically takes four to eight weeks, quoted as a fixed price once the pilot has shown what works.",
  },
  {
    q: "What will it cost to run after launch?",
    a: "Model usage is billed by the provider straight to your own account, at their prices, with a spend cap set. The pilot verdict includes an estimate of the monthly running cost, so you see it before you commit to a production build.",
  },
  {
    q: "You're one person. What if you're unavailable?",
    a: "Everything is built so it doesn't depend on me. The code is in your repository, the accounts and keys are yours, and every build ends with documentation and a handover to your team, so another developer can pick it up.",
  },
  {
    q: "We already run AI. Can you improve it?",
    a: "Yes. The usual three fixes are a security review (prompt injection, data leakage, access control, unsafe tool use), cost and speed tuning (caching, model routing, prompt tuning), and the data groundwork underneath: clean APIs, databases and pipelines.",
  },
  {
    q: "Which models and tools do you use?",
    a: "Whatever fits the job and your compliance needs: OpenAI, Anthropic Claude or Google Gemini through business tiers that don't train on your data, or self-hosted models when data must stay in the EU.",
  },
  {
    q: "What do you need from us?",
    a: "One person who knows the workflow, for the audit and the twice-weekly demos, and real examples of the task: emails, documents, tickets. You don't need AI experience in-house.",
  },
];
