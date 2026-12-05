import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Code2, Globe, Palette, Shield, Smartphone, Zap } from "lucide-react";
import { aiServices } from "@/lib/ai-content";
import { serviceIcons } from "@/components/service-icons";
import { ServiceVignette } from "@/components/service-vignettes";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { SectionHeader } from "@/components/section-header";
import { CtaSection } from "@/components/cta-section";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Services",
  description:
    "AI integrations, AI agents and workflow automation, knowledge assistants (RAG), chat and voice assistants, and AI-native web and mobile apps from AP13.",
};

const foundations = [
  {
    icon: Globe,
    title: "Web development",
    description: "Next.js and React web apps that host your AI features: fast, accessible and production-grade.",
  },
  {
    icon: Smartphone,
    title: "Mobile apps",
    description: "React Native apps for iOS and Android with on-device and cloud AI built in.",
  },
  {
    icon: Palette,
    title: "AI UX design",
    description: "Interfaces for streaming answers, approvals and agent activity that people trust and understand.",
  },
  {
    icon: Code2,
    title: "APIs & data",
    description: "Clean APIs, databases and data pipelines, the groundwork every reliable AI system needs.",
  },
  {
    icon: Zap,
    title: "Performance & cost",
    description: "Caching, model routing and prompt tuning that cut latency and monthly model spend.",
  },
  {
    icon: Shield,
    title: "AI security review",
    description: "Audits for prompt injection, data leakage, access control and unsafe tool use.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={
          <>
            AI integrations and automation, <span className="text-gradient">built for production.</span>
          </>
        }
        description="From a first audit to agents running in production: I connect models to your tools and data, automate the work in between, and make sure it stays accurate, safe and affordable."
      >
        <nav aria-label="Services on this page" className="flex flex-wrap gap-2">
          {aiServices.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="chip h-9 px-3.5 font-sans text-sm transition-colors hover:border-[var(--c-500)] hover:text-foreground">
              {s.title}
            </a>
          ))}
        </nav>
      </PageHero>

      <section className="section">
        <div className="shell space-y-6">
          {aiServices.map((service, index) => {
            const Icon = serviceIcons[service.id] ?? service.icon;
            return (
              <Reveal key={service.id} id={service.id} as="article" className="card scroll-mt-28 grid gap-x-10 gap-y-8 p-3 lg:grid-cols-[1.05fr_0.95fr]">
                <div className="flex flex-col p-4 sm:p-6 lg:p-8">
                  <div className="flex items-center gap-4">
                    <span className="icon-tile size-12 rounded-[0.875rem]">
                      <Icon className="size-6" />
                    </span>
                    <span className="label">
                      0{index + 1} / 0{aiServices.length}
                    </span>
                  </div>
                  <h2 className="mt-6 text-[1.75rem] md:text-[2rem]">{service.title}</h2>
                  <p className="lead mt-4">{service.summary}</p>
                  <div className="mt-6 rounded-xl border border-line bg-well p-4 sm:p-5">
                    <p className="label">In plain terms</p>
                    <p className="mt-2 leading-relaxed">{service.plain}</p>
                  </div>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {service.stack.split(" · ").map((t) => (
                      <span key={t} className="chip">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <div className={cn("flex flex-col gap-3", index % 2 === 1 && "lg:order-first")}>
                  <ServiceVignette id={service.id} />
                  <div className="flex-1 rounded-[0.875rem] border border-line bg-card p-5 sm:p-6">
                    <h3 className="label">What&apos;s included</h3>
                    <ul className="check-list mt-4 space-y-3">
                      {service.deliverables.map((detail) => (
                        <li key={detail}>
                          <span className="check">
                            <Check />
                          </span>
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

      <section className="section border-t border-line bg-card">
        <div className="shell">
          <SectionHeader
            kicker="Foundations"
            title="The foundations around the AI."
            description="AI is only as good as the product and data around it. These come with every build, or as standalone work."
          />
          <Reveal group className="grid gap-px overflow-hidden rounded-[1.25rem] border border-line bg-[var(--line)] shadow-e2 sm:grid-cols-2 lg:grid-cols-3">
            {foundations.map((f) => {
              const Icon = f.icon;
              return (
                <div key={f.title} className="bg-card p-7">
                  <span className="icon-tile">
                    <Icon className="size-5" />
                  </span>
                  <h3 className="h-card mt-5">{f.title}</h3>
                  <p className="copy mt-2.5">{f.description}</p>
                </div>
              );
            })}
          </Reveal>

          <Reveal className="mt-10 flex flex-col items-start justify-between gap-5 rounded-[1.25rem] border border-line bg-well p-6 sm:flex-row sm:items-center sm:p-8">
            <div>
              <h3 className="h-card">Not sure which one you need?</h3>
              <p className="copy mt-2 max-w-xl">Most projects start with the 2-week pilot: one workflow, your data, a measured result.</p>
            </div>
            <Button asChild variant="outline" size="lg" className="w-full flex-shrink-0 sm:w-auto">
              <Link href="/#pilot">
                See the pilot <ArrowRight />
              </Link>
            </Button>
          </Reveal>
        </div>
      </section>

      <CtaSection
        title="Not sure where AI fits yet?"
        description="Book a free 30-minute call. We map your workflows and I tell you honestly what is worth automating first."
        secondaryLabel="See use cases"
        secondaryHref="/#use-cases"
      />
    </>
  );
}
