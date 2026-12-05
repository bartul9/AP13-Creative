import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { ProjectsGrid, type Project } from "@/components/projects-grid";
import { CtaSection } from "@/components/cta-section";
import { SectionHead } from "@/components/section-head";
import { CaseDiagram } from "@/components/case-diagram";
import { caseFile } from "@/lib/ai-content";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected product work from AP13 across web, mobile, SaaS, commerce, and AI.",
};

const projects: Project[] = [
  {
    title: "E-Commerce Platform",
    category: "Web",
    description:
      "A modern commerce platform with live inventory, payment flows, and an analytics dashboard.",
    image: "/modern-ecommerce-platform-dark-theme.jpg",
    tags: ["Next.js", "Stripe", "PostgreSQL"],
  },
  {
    title: "SaaS Analytics Dashboard",
    category: "Web",
    description:
      "Real-time analytics, reporting tools, and collaboration workflows for operational teams.",
    image: "/saas-analytics-dashboard-dark-ui.jpg",
    tags: ["React", "Charts", "WebSocket"],
  },
  {
    title: "AI Chatbot Platform",
    category: "AI",
    description:
      "An intelligent chatbot platform with natural-language workflows and multi-channel support.",
    image: "/ai-chatbot-interface-futuristic.jpg",
    tags: ["OpenAI", "Node.js", "MongoDB"],
  },
  {
    title: "Real Estate Portal",
    category: "Web",
    description:
      "A listing platform with search, property detail pages, virtual-tour support, and lead capture.",
    image: "/real-estate-property-portal-modern.jpg",
    tags: ["Next.js", "Maps API", "3D Tours"],
  },
];

export default function ProjectsPage() {
  return (
    <div className="overflow-hidden">
      <PageHero
        eyebrow="Selected work"
        title={
          <>
            Work that runs in{" "}
            <span className="mark mark-load">production.</span>
          </>
        }
        description="The AI work I’m doing right now, and the kinds of web products I’ve built over six years."
      />

      <section className="theme-dark py-24">
        <div className="section-shell">
          <SectionHead no="01" label="Case file" note="Current project" />
          <div className="mt-10 grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div>
              <h2 className="text-[clamp(2.4rem,5.2vw,4.5rem)]">{caseFile.title}</h2>
              <dl className="mt-10 border-t border-strong">
                {caseFile.meta.map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[7rem_1fr] gap-4 border-b border-border py-3 text-[15px]">
                    <dt className="font-mono text-[12px] uppercase tracking-[0.08em] text-muted-foreground">{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-10 space-y-6">
                {caseFile.blocks.map((b) => (
                  <div key={b.label} className="grid gap-2 sm:grid-cols-[7rem_1fr] sm:gap-4">
                    <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-primary">{b.label}</p>
                    <p className="text-[16px] leading-relaxed">{b.text}</p>
                  </div>
                ))}
              </div>
            </div>
            <CaseDiagram />
          </div>
        </div>
      </section>

      <section className="section-shell py-24">
        <SectionHead no="02" label="Product work" note="Web, SaaS, commerce, AI" />
        <div className="mt-10">
          <ProjectsGrid projects={projects} />
        </div>
      </section>

      <div>
        <CtaSection
          eyebrow="Your project"
          title="Want your workflow to be the next case file?"
          description="Bring the goal, audience, and constraints. I'll tell you on the call what AI can realistically take over."
          secondaryLabel="See the 2-week pilot"
          secondaryHref="/#pilot"
        />
      </div>
    </div>
  );
}
