import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { ProjectsGrid, type Project } from "@/components/projects-grid";
import { CaseFile } from "@/components/case-file";
import { SectionHeader } from "@/components/section-header";
import { CtaSection } from "@/components/cta-section";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Current AI work and the kinds of web, SaaS and commerce products AP13 designs, builds and launches.",
};

const projects: Project[] = [
  {
    title: "E-Commerce Platform",
    category: "Web",
    description: "A modern commerce platform with live inventory, payment flows, and an analytics dashboard.",
    image: "/modern-ecommerce-platform-dark-theme.jpg",
    tags: ["Next.js", "Stripe", "PostgreSQL"],
  },
  {
    title: "SaaS Analytics Dashboard",
    category: "Web",
    description: "Real-time analytics, reporting tools, and collaboration workflows for operational teams.",
    image: "/saas-analytics-dashboard-dark-ui.jpg",
    tags: ["React", "Charts", "WebSocket"],
  },
  {
    title: "AI Chatbot Platform",
    category: "AI",
    description: "An intelligent chatbot platform with natural-language workflows and multi-channel support.",
    image: "/ai-chatbot-interface-futuristic.jpg",
    tags: ["OpenAI", "Node.js", "MongoDB"],
  },
  {
    title: "Real Estate Portal",
    category: "Web",
    description: "A listing platform with search, property detail pages, virtual-tour support, and lead capture.",
    image: "/real-estate-property-portal-modern.jpg",
    tags: ["Next.js", "Maps API", "3D Tours"],
  },
];

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Work"
        title={
          <>
            Real systems, <span className="text-gradient">shipped to production.</span>
          </>
        }
        description="One current project in detail, then the kinds of products I design, build, launch and improve."
      />

      <section className="theme-dark section relative overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(55rem_30rem_at_90%_0%,rgba(34,211,234,0.14),transparent_70%)]" />
        <div aria-hidden="true" className="dot-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(70%_60%_at_80%_10%,#000,transparent)]" />
        <div className="shell relative">
          <CaseFile />
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionHeader
            kicker="Product engineering"
            title="The kinds of products I build."
            description="A representative view of the web, SaaS and AI product work behind AP13. Images are illustrative."
          />
          <ProjectsGrid projects={projects} />
        </div>
      </section>

      <CtaSection
        eyebrow="Your project"
        title="Want your workflow to be the next case file?"
        description="Start with a 2-week pilot: one workflow, your real data, a measured result."
        secondaryLabel="See the pilot"
        secondaryHref="/#pilot"
      />
    </>
  );
}
