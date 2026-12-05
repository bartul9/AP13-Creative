import type { Metadata } from "next";
import {
  Code2,
  Globe,
  Palette,
  Shield,
  Smartphone,
  Zap,
} from "lucide-react";
import { aiServices } from "@/lib/ai-content";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { CtaSection } from "@/components/cta-section";

export const metadata: Metadata = {
  title: "Services",
  description:
    "AI integrations, AI agents and workflow automation, knowledge assistants (RAG), chat and voice assistants, and AI-native web and mobile apps from AP13.",
};

const foundations = [
  {
    icon: Globe,
    title: "Web Development",
    description:
      "Next.js and React web apps that host your AI features: fast, accessible and production-grade.",
  },
  {
    icon: Smartphone,
    title: "Mobile Apps",
    description:
      "React Native apps for iOS and Android with on-device and cloud AI built in.",
  },
  {
    icon: Palette,
    title: "AI UX Design",
    description:
      "Interfaces for streaming answers, approvals and agent activity that people trust and understand.",
  },
  {
    icon: Code2,
    title: "APIs & Data",
    description:
      "Clean APIs, databases and data pipelines, the groundwork every reliable AI system needs.",
  },
  {
    icon: Zap,
    title: "Performance & Cost",
    description:
      "Caching, model routing and prompt tuning that cut latency and monthly model spend.",
  },
  {
    icon: Shield,
    title: "AI Security Review",
    description:
      "Audits for prompt injection, data leakage, access control and unsafe tool use.",
  },
];

export default function ServicesPage() {
  return (
    <div className="overflow-hidden">
      <PageHero
        eyebrow="AI services"
        title={
          <>
            AI integrations and automation,{" "}
            <span className="mark mark-load">built for production.</span>
          </>
        }
        description="From a first audit to agents running in production: I connect models to your tools and data, automate the work in between, and make sure it stays accurate, safe and affordable."
      />

      {/* Core services */}
      <section className="section-shell pb-24">
        <div className="border-b border-strong">
          {aiServices.map((service, index) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.id}>
                <div
                  id={service.id}
                  className="grid scroll-mt-24 gap-8 border-t border-strong py-10 md:grid-cols-[4rem_1fr_1fr] md:gap-10 md:py-14"
                >
                  <div className="flex items-center gap-3 md:block">
                    <p className="font-mono text-sm text-muted-foreground">0{index + 1}</p>
                    <Icon className="size-6 md:mt-4" strokeWidth={1.75} />
                  </div>
                  <div>
                    <h2 className="text-[clamp(2rem,3.6vw,3.25rem)]">{service.title}</h2>
                    <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.08em] text-primary">
                      {service.stack}
                    </p>
                    <p className="mt-5 max-w-xl text-[17px] leading-relaxed">{service.summary}</p>
                    <p className="mt-5 max-w-xl border-l-4 border-marker pl-4 text-[15px] leading-relaxed text-muted-foreground">
                      <span className="font-semibold text-foreground">In plain terms: </span>
                      {service.plain}
                    </p>
                  </div>
                  <div className="md:pt-2">
                    <h3 className="label-caps mb-4">What&apos;s included</h3>
                    <ul className="border-t border-border">
                      {service.deliverables.map((detail) => (
                        <li key={detail} className="flex items-start gap-3 border-b border-border py-3 text-[15px]">
                          <span className="text-primary">→</span>
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Around the build */}
      <section className="theme-dark py-24">
        <div className="section-shell">
          <div className="mb-14 grid gap-6 md:grid-cols-[1fr_1fr] md:items-end">
            <Reveal>
              <p className="eyebrow mb-4">Foundations</p>
              <h2 className="text-balance text-4xl text-foreground md:text-5xl">
                The foundations around the AI.
              </h2>
            </Reveal>
            <Reveal delay={100}>
              <p className="body-light max-w-xl md:justify-self-end">
                AI is only as good as the product and data around it. These
                come with every build, or as standalone work.
              </p>
            </Reveal>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {foundations.map((service, index) => {
              const Icon = service.icon;
              return (
                <Reveal key={service.title} delay={index * 90} variant="scale">
                  <div className="h-full border-t border-strong pt-6">
                    <div className="mb-5 text-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {service.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <div>
        <CtaSection
          eyebrow="Next step"
          title="Not sure where AI fits yet?"
          description="Book a free 30-minute call. I'll look at your workflows and tell you honestly what is worth automating first."
                    secondaryLabel="See the 2-week pilot"
          secondaryHref="/#pilot"
        />
      </div>
    </div>
  );
}
