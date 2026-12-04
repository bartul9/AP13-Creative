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
import { Spotlight } from "@/components/spotlight";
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
            <span className="text-gradient">built for production.</span>
          </>
        }
        description="From a first audit to agents running in production: we connect models to your tools and data, automate the work in between, and make sure it stays accurate, safe and affordable."
      />

      {/* Core services */}
      <section className="section-shell py-24">
        <div className="space-y-6">
          {aiServices.map((service, index) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.id} delay={index * 60}>
                <div id={service.id} className="scroll-mt-28" />
                <Spotlight className="panel panel-hover grid gap-8 p-7 md:grid-cols-[0.9fr_1.1fr] md:p-9 lg:p-10">
                  <div>
                    <div className="mb-6 flex size-14 items-center justify-center rounded-2xl border border-primary/25 bg-primary/[0.06] text-primary">
                      <Icon className="h-6 w-6" />
                    </div>
                    <p className="label-caps mb-3">
                      0{index + 1} · AI service
                    </p>
                    <h2 className="text-3xl font-semibold text-foreground">
                      {service.title}
                    </h2>
                    <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.12em] text-primary/80">
                      {service.stack}
                    </p>
                    <p className="body-light mt-4 max-w-xl">
                      {service.summary}
                    </p>
                    <div className="mt-6 rounded-lg border border-border/70 bg-background/40 p-4">
                      <p className="label-caps mb-1.5 text-foreground/45">
                        In plain terms
                      </p>
                      <p className="text-sm leading-relaxed text-foreground/75">
                        {service.plain}
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-border pt-7 md:border-l md:border-t-0 md:pl-9 md:pt-0">
                    <h3 className="label-caps mb-5">What&apos;s included</h3>
                    <ul className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
                      {service.deliverables.map((detail) => (
                        <li
                          key={detail}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground/70"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary/70" />
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Spotlight>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Around the build */}
      <section className="border-t border-border/60 py-24">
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
                  <Spotlight className="panel panel-hover group h-full p-7">
                    <div className="mb-6 flex size-12 items-center justify-center rounded-xl border border-primary/25 bg-primary/[0.06] text-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-foreground/60">
                      {service.description}
                    </p>
                  </Spotlight>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <div className="border-t border-border/60">
        <CtaSection
          eyebrow="Next step"
          title="Not sure where AI fits yet?"
          description="Book a free 30-minute call. We'll map your workflows and tell you honestly what is worth automating first."
          primaryLabel="Book a free call"
          secondaryLabel="See use cases"
          secondaryHref="/#use-cases"
        />
      </div>
    </div>
  );
}
