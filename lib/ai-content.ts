import {
  BrainCircuit,
  FileSearch,
  Gauge,
  MessagesSquare,
  Plug,
  ShieldCheck,
  Globe2,
  GraduationCap,
  Users,
  Sparkles,
  UserCheck,
  Wallet,
  Workflow,
  type LucideIcon,
} from "lucide-react";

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
  /** one short line for the services hub */
  line: string;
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
    line: "AI inside the CRM, helpdesk and ERP you already run.",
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
    line: "Multi-step back-office work, with a person approving.",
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
    line: "Answers from your own documents, with the source.",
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
    line: "Answers for customers day and night, on any channel.",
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
    line: "Products where AI is the core, designed and shipped.",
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
    line: "What to automate first, and proof that it works.",
    deliverables: [
      "Process and data audit",
      "Prioritised use-case shortlist",
      "Clickable or working prototype",
      "Build plan with costs and risks",
    ],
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
    text: "Never used for training. EU or self-hosted when you need it.",
    footer: "chips-data",
  },
  {
    icon: UserCheck,
    label: "Approval",
    title: "A person approves what matters",
    text: "Important actions wait for a click. Unsure? It asks.",
    footer: "approval",
  },
  {
    icon: Gauge,
    label: "Accuracy",
    title: "Accuracy is a number",
    text: "Tested on your real examples, before launch and after every change.",
    footer: "accuracy",
  },
  {
    icon: Wallet,
    label: "Cost",
    title: "Costs are capped",
    text: "Spend caps, alerts and a log of every decision.",
    footer: "chips-cost",
  },
];

/* ============================================================
   Homepage content
   ============================================================ */

/** who signs off each use case */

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

/** How AP13 and Luka are described: no years of experience, Luka shown as CEO only. */
export const aboutFacts = [
  { icon: Globe2, title: "Europe and the US", text: "Projects on both sides of the Atlantic" },
  { icon: Sparkles, title: "Early AI adopter", text: "Building with AI since the early days" },
  { icon: GraduationCap, title: "Master of Technology", text: "Formal engineering behind every build" },
  { icon: Users, title: "A small team", text: "Specialists, with a direct line to me" },
];

/**
 * Selected work. Client work is under NDA: `short` shows at rest, `how` and
 * `parts` open on hover/tap. Everything here restates `text`; no client names,
 * numbers or results.
 */
export const portfolio = [
  {
    icon: "house",
    tags: ["Austria", "Real estate"],
    title: "Property search you can talk to",
    short: "Buyers search in their own words. Agents do the legwork.",
    text: "Buyers describe the home they want in their own words. Agents search the listings, qualify the lead and hand a summary to the human agent.",
    how: [
      "Buyers describe the home they want in their own words",
      "AI agents search the listings and qualify the lead",
      "A summary is handed to the human agent",
    ],
    parts: ["Search", "AI agents", "Handoff"],
  },
  {
    icon: "bot",
    tags: ["Product", "AI agents"],
    title: "A custom AI platform for AI agents",
    short: "One place to build, run and watch AI agents.",
    text: "One place to build, run and watch AI agents, with the tools they can use and the steps a person approves.",
    how: [
      "Build agents and choose the tools they can use",
      "Run them, with the steps a person approves",
      "Watch every agent and run in one place",
    ],
    parts: ["Build", "Run agents", "Monitor"],
  },
  {
    icon: "paw",
    tags: ["USA", "Veterinary"],
    title: "AI systems inside a veterinary platform",
    short: "AI across the platform clinics use every day.",
    text: "AI integrated across the platform, overhauling whole workflows and how clinics use it every day.",
    how: [
      "AI integrated across the platform, not a single add-on",
      "Whole workflows overhauled around it",
      "Part of how clinics work every day",
    ],
    parts: ["Workflows", "Platform AI", "Clinics"],
  },
] as const;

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
    q: "You're a small team. What if someone is unavailable?",
    a: "Everything is built so it doesn't depend on any one person. The code is in your repository, the accounts and keys are yours, and every build ends with documentation and a handover to your team, so another developer can pick it up.",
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
