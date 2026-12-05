import {
  Award,
  Lightbulb,
  Rocket,
  Sparkle,
  TrendingUp,
  Users,
} from "lucide-react";
import { Reveal } from "@/components/reveal";

const milestones = [
  {
    year: "2020",
    title: "The Spark",
    description:
      "Started shipping freelance projects and sharpening the React and JavaScript craft through real-world launches.",
    icon: Sparkle,
  },
  {
    year: "2021",
    title: "First Paying Clients",
    description:
      "Delivered production sites and small apps for EU clients, building a stronger reference base.",
    icon: Rocket,
  },
  {
    year: "2022",
    title: "Stack Mastery",
    description:
      "Doubled down on Next.js, React Native, Supabase, and modern UI systems for MVP delivery.",
    icon: TrendingUp,
  },
  {
    year: "2023",
    title: "Product Mindset",
    description:
      "Balanced client work with product prototypes across messaging, event, and productivity workflows.",
    icon: Award,
  },
  {
    year: "2024",
    title: "AP13 Idea & Brand",
    description:
      "Defined the AP13 identity, mission, and early website — a home for the work under one brand.",
    icon: Lightbulb,
  },
  {
    year: "2025",
    title: "Studio Focus",
    description:
      "Focused AP13 on AI: agents, integrations and AI-powered products, shipped end to end.",
    icon: Users,
  },
];

export function JourneyTimeline() {
  return (
    <Reveal group as="ol" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {milestones.map((m) => {
        const Icon = m.icon;
        return (
          <li key={m.year} className="card p-6">
            <div className="flex items-center justify-between">
              <span className="font-display text-[1.75rem] font-semibold leading-none tracking-[-0.03em] text-primary">{m.year}</span>
              <Icon className="size-5 text-faint" aria-hidden="true" />
            </div>
            <h3 className="h-card mt-5">{m.title}</h3>
            <p className="copy mt-2.5">{m.description}</p>
          </li>
        );
      })}
    </Reveal>
  );
}
