import {
  Blocks,
  Globe2,
  GraduationCap,
  Layers,
  LayoutDashboard,
  Plug,
  Smartphone,
  Sparkles,
  Users,
  type LucideIcon,
} from "lucide-react";

export type MiniKind = "software" | "platform" | "website" | "webapp" | "mobile" | "integrations";

export type Solution = { id: MiniKind; icon: LucideIcon; title: string; line: string };

/** What the software page lists under "What we build". One line each. */
export const solutions: Solution[] = [
  {
    id: "software",
    icon: Blocks,
    title: "Custom software",
    line: "Internal tools, admin panels and back-office systems shaped around how your team works.",
  },
  {
    id: "platform",
    icon: Layers,
    title: "Platforms & SaaS",
    line: "Multi-user products with accounts, roles, billing and an admin side.",
  },
  {
    id: "website",
    icon: Globe2,
    title: "Websites",
    line: "Fast, search-friendly company sites your team can update on its own.",
  },
  {
    id: "webapp",
    icon: LayoutDashboard,
    title: "Web apps & dashboards",
    line: "Customer portals, booking flows and dashboards that run in the browser.",
  },
  {
    id: "mobile",
    icon: Smartphone,
    title: "Mobile apps",
    line: "iOS and Android apps, from first prototype to the App Store.",
  },
  {
    id: "integrations",
    icon: Plug,
    title: "Integrations & APIs",
    line: "Your CRM, ERP, payments and data connected, so systems talk to each other.",
  },
];

/** The three cards the home page shows; each links to /software. */
export const softwareTeaser: { id: MiniKind; title: string; line: string }[] = [
  { id: "platform", title: "Custom software & platforms", line: "Internal tools, SaaS products and admin systems." },
  { id: "website", title: "Websites & web apps", line: "Company sites, portals and dashboards." },
  { id: "mobile", title: "Mobile apps", line: "iOS and Android, through to the App Store." },
];

/** How Luka and AP13 are described (his rule): no years of experience. */
export const experienceFacts: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Globe2, title: "Europe and the US", text: "Multiple projects for clients on both sides" },
  { icon: GraduationCap, title: "Master of Technology", text: "Formal engineering behind every build" },
  { icon: Sparkles, title: "AI from the early days", text: "So AI fits in when it is worth it" },
  { icon: Users, title: "A small team", text: "Specialists, with a direct line to Luka" },
];

/** Platforms already shipped (client work under NDA: no names or numbers). */
export const builtPlatforms = [
  { tag: "Austria · Real estate", title: "Property platform", line: "Listing search, lead qualification and handoff to agents." },
  { tag: "Own product", title: "AI agent platform", line: "Build, run and monitor agents, with approval steps." },
  { tag: "USA · Veterinary", title: "Clinic platform", line: "Workflows across a platform clinics use every day." },
];

export const buildSteps = [
  { title: "Scope", text: "A clear plan and a fixed price before any code." },
  { title: "Design", text: "Clickable screens you approve first." },
  { title: "Build", text: "A working demo every week, not a big reveal." },
  { title: "Launch", text: "Live, documented and handed over to you." },
];

export const ownership = ["Your code, in your repository", "Your accounts and data", "Docs and a proper handover", "Support after launch, if you want it"];
