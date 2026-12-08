import {
  Blocks,
  Globe2,
  Layers,
  LayoutDashboard,
  Plug,
  Smartphone,
  type LucideIcon,
} from "lucide-react";

export type MiniKind = "software" | "platform" | "website" | "webapp" | "mobile" | "integrations";

export type Solution = { id: MiniKind; icon: LucideIcon; title: string; line: string; tags: string[] };

/** What the software page lists under "What we build". One line each. */
export const solutions: Solution[] = [
  {
    id: "software",
    icon: Blocks,
    title: "Custom software",
    line: "Internal tools, admin panels and back-office systems shaped around how your team works.",
    tags: ["Admin panels", "Internal tools"],
  },
  {
    id: "platform",
    icon: Layers,
    title: "Platforms & SaaS",
    line: "Multi-user products, from sign-up and roles to billing and the admin side.",
    tags: ["Accounts", "Roles", "Billing", "Admin"],
  },
  {
    id: "website",
    icon: Globe2,
    title: "Websites",
    line: "Fast, search-friendly company sites your team can update on its own.",
    tags: ["Fast", "SEO", "Easy to edit"],
  },
  {
    id: "webapp",
    icon: LayoutDashboard,
    title: "Web apps & dashboards",
    line: "Customer portals, booking flows and dashboards that run in the browser.",
    tags: ["Portals", "Booking", "Dashboards"],
  },
  {
    id: "mobile",
    icon: Smartphone,
    title: "Mobile apps",
    line: "iOS and Android apps, from first prototype to the App Store.",
    tags: ["iOS", "Android"],
  },
  {
    id: "integrations",
    icon: Plug,
    title: "Integrations & APIs",
    line: "Your CRM, ERP, payments and data connected, so systems talk to each other.",
    tags: ["CRM", "ERP", "Payments"],
  },
];

export const buildSteps = [
  { title: "Scope", text: "A clear plan and a fixed price before any code." },
  { title: "Design", text: "Clickable screens you approve first." },
  { title: "Build", text: "A working demo every week, not a big reveal." },
  { title: "Launch", text: "Live, documented and handed over to you." },
];

export const ownership = ["Your code, in your repository", "Your accounts and data", "Docs and a proper handover", "Support after launch, if you want it"];
