import {
  Bot,
  BrainCircuit,
  Database,
  FileSearch,
  Gauge,
  Layers,
  MessagesSquare,
  Plug,
  Server,
  ShieldCheck,
  Sparkles,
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
  deliverables: string[];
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
    deliverables: [
      "LLM features inside existing products",
      "CRM, helpdesk and ERP connectors",
      "Structured output & function calling",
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
    deliverables: [
      "Document ingestion & chunking pipelines",
      "Vector + keyword hybrid search",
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
      "If AI is the product, we design and build the whole thing: interface, backend, models, and launch.",
    deliverables: [
      "Product & UX design for AI experiences",
      "Full-stack web and mobile builds",
      "Streaming UIs, generative interfaces",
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
    area: "Real estate",
    title: "Property search & lead agent",
    problem:
      "Buyers struggle to filter listings, and agents spend time on leads that are not ready.",
    build: [
      "Natural-language property search",
      "Conversational lead qualification",
      "Handoff to agents with a summary",
    ],
    outcome:
      "Visitors describe what they want in their own words and agents receive warmer, pre-qualified leads.",
    stack: ["Next.js", "AI SDK", "Agents"],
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

export const stackLayers: { icon: LucideIcon; name: string; detail: string }[] = [
  {
    icon: Layers,
    name: "Interface",
    detail: "Web, mobile, chat, Slack, WhatsApp, voice: wherever your users already are.",
  },
  {
    icon: Bot,
    name: "Agents & orchestration",
    detail: "Tool calling, multi-step workflows, MCP servers, queues and retries.",
  },
  {
    icon: BrainCircuit,
    name: "Models",
    detail: "OpenAI, Anthropic Claude, Google Gemini or open-source, picked per task on cost and quality.",
  },
  {
    icon: Database,
    name: "Data & retrieval",
    detail: "Your documents and databases, embedded and searchable with access control.",
  },
  {
    icon: Server,
    name: "Infrastructure & guardrails",
    detail: "EU hosting options, logging, evaluations, rate limits and spend caps.",
  },
];

export const trustPoints: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: ShieldCheck,
    title: "Privacy first",
    text: "GDPR-aware design, no training on your data, EU hosting when you need it.",
  },
  {
    icon: Gauge,
    title: "Measured quality",
    text: "Evaluation sets and dashboards, so accuracy is a number, not a feeling.",
  },
  {
    icon: Bot,
    title: "Human-in-the-loop",
    text: "People approve the actions that matter. Agents handle the rest.",
  },
  {
    icon: Plug,
    title: "No lock-in",
    text: "Model-agnostic architecture. Swap providers without rewriting your product.",
  },
];

export const faqs = [
  {
    q: "We have no AI experience. Where do we start?",
    a: "With a short audit. We map your processes, find the two or three tasks where AI saves the most time, and build a small working prototype so you can see the value before investing in a full build.",
  },
  {
    q: "Is our data safe? Will it be used to train models?",
    a: "We use business API tiers where providers do not train on your data, apply access control to every data source, and can host in the EU or use self-hosted open-source models when your compliance requires it.",
  },
  {
    q: "Which AI models do you use?",
    a: "Whichever fits the task. We work with OpenAI, Anthropic Claude, Google Gemini and open-source models, and design the system so the model can be swapped as prices and quality change.",
  },
  {
    q: "Can you integrate AI into our existing software?",
    a: "Yes, that is most of our work. We connect to your CRM, helpdesk, ERP, database or custom app through APIs and webhooks, so your team keeps using the tools it already knows.",
  },
  {
    q: "What does an AI project cost and how long does it take?",
    a: "An audit with a prototype usually takes one to two weeks. A production integration or agent typically takes four to eight weeks. After a short call we send a fixed-scope proposal with a clear price.",
  },
  {
    q: "What happens when the AI gets something wrong?",
    a: "We design for it: confidence thresholds, validation rules, human approval for important actions, and logs of every decision. We also measure accuracy against real examples before and after launch.",
  },
];

/* ============================================================
   Homepage ("The Run Log") content
   ============================================================ */

export const facts = [
  {
    label: "Experience",
    text: "6 years shipping production software for clients in Europe and the US.",
  },
  {
    label: "Now building",
    text: "AI search and lead-qualification agents for an Austrian real-estate platform.",
  },
  {
    label: "Ownership",
    text: "Your repo, your accounts, your prompts, from the first commit.",
  },
  {
    label: "Response",
    text: "A reply from me within one business day.",
  },
];

/** who signs off each use case, shown in the ledger */
export const approvers: Record<string, string> = {
  "Inbox & ticket triage": "Support lead, one click",
  "Lead qualification agent": "Sales rep, before outreach",
  "Document processing": "Ops, only low-confidence docs",
  "Company knowledge assistant": "Nobody: answers cite sources",
  "Property search & lead agent": "Agent, on handoff",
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

export const terms = [
  "Code lives in your GitHub from the first commit",
  "Prompts, datasets and evaluations handed over",
  "Runs on your model and cloud accounts",
  "Human approval on anything that matters",
  "No training on your data · EU hosting when needed",
  "Model-agnostic: swap providers without a rewrite",
];

export const workingRules = [
  { title: "Fixed, written scope", text: "You know what you get and what it costs before I start." },
  { title: "A demo every week", text: "Working software on your data, never just status updates." },
  { title: "Tested AI", text: "Every AI feature ships with a test set that measures accuracy." },
  { title: "A direct line", text: "You talk to me, the person writing the code. No account managers." },
];

export const caseFile = {
  title: "Property search you can talk to.",
  meta: [
    ["Client", "Austrian real-estate platform (under NDA)"],
    ["Role", "Front-end lead, AI features"],
    ["Status", "In progress"],
    ["Stack", "Next.js · TypeScript · AI SDK · agents"],
  ] as [string, string][],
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
    q: "Is our data safe? Will it be used to train models?",
    a: "I use business API tiers where providers don't train on your data, apply access control to every data source, and can host in the EU or use self-hosted open-source models when compliance requires it.",
  },
  {
    q: "Can you integrate AI into our existing software?",
    a: "Yes, that's most of my work. I connect to your CRM, helpdesk, ERP, database or custom app through APIs and webhooks, so your team keeps using the tools it already knows.",
  },
  {
    q: "What does it cost and how long does it take?",
    a: "The pilot takes two weeks at a fixed price. A production integration or agent typically takes four to eight weeks, quoted as a fixed price once the pilot has shown what works.",
  },
  {
    q: "What happens when the AI gets something wrong?",
    a: "I design for it: confidence thresholds, validation rules, human approval for important actions, and a log of every decision. Accuracy is measured on real examples before and after launch.",
  },
];
