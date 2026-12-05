import type { Metadata } from "next";
import { Check, Database, Shield, Zap } from "lucide-react";
import { aiServices } from "@/lib/ai-content";
import { serviceIcons } from "@/components/service-icons";
import { ServiceVignette } from "@/components/service-vignettes";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { SectionHeader } from "@/components/section-header";
import { CtaSection } from "@/components/cta-section";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Services",
  description:
    "AI integrations, AI agents and workflow automation, knowledge assistants (RAG), chat and voice assistants, and AI-native web and mobile apps from AP13.",
};

const existingSystems = [
  {
    icon: Shield,
    label: "Security",
    title: "AI security review",
    description: "An audit for prompt injection, data leakage, access control and unsafe tool use.",
  },
  {
    icon: Zap,
    label: "Performance",
    title: "Cost & speed tuning",
    description: "Caching, model routing and prompt tuning that cut latency and the monthly model bill.",
  },
  {
    icon: Database,
    label: "Data",
    title: "Data groundwork",
    description: "Clean APIs, databases and pipelines, the part every reliable AI system depends on.",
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
        description="Six services, from a first audit to agents running in production. Each one lists what's included and what a good first pilot looks like."
      >
        <nav aria-label="Services on this page" className="flex flex-wrap gap-2">
          {aiServices.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="chip jump-chip h-9 px-3.5 font-sans text-sm hover:border-[var(--c-500)] hover:text-foreground focus-visible:border-[var(--c-500)]">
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
              <Reveal key={service.id} id={service.id} as="article" className="card card-hover scroll-mt-28 grid gap-x-10 gap-y-8 p-3 lg:grid-cols-[1.05fr_0.95fr]">
                <div className="flex flex-col p-4 sm:p-6 lg:justify-center lg:p-8">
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
                  <div className="card-inset mt-6 p-4 sm:p-5">
                    <p className="label">{service.pilotLabel ?? "A good first pilot"}</p>
                    <p className="mt-2 leading-relaxed">{service.pilot}</p>
                  </div>
                </div>
                <div className={cn("flex flex-col gap-3", index % 2 === 1 && "lg:order-first")}>
                  <ServiceVignette id={service.id} />
                  <div className="card-inset flex flex-1 flex-col p-5 sm:p-6">
                    <h3 className="label">What&apos;s included</h3>
                    <ul className="check-list mb-6 mt-4 space-y-3">
                      {service.deliverables.map((detail) => (
                        <li key={detail}>
                          <span className="check">
                            <Check />
                          </span>
                          {detail}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto flex flex-wrap gap-2 border-t border-line pt-4">
                      {service.stack.split(" · ").map((t) => (
                        <span key={t} className="chip">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="section border-t border-line bg-card">
        <div className="shell">
          <SectionHeader kicker="Already running AI?" title="Three things I fix in existing systems." />
          <Reveal group className="grid gap-5 md:grid-cols-3">
            {existingSystems.map((f) => {
              const Icon = f.icon;
              return (
                <div key={f.title} className="card card-hover p-6 sm:p-7">
                  <div className="flex items-center justify-between">
                    <span className="icon-tile">
                      <Icon className="size-5" />
                    </span>
                    <span className="label">{f.label}</span>
                  </div>
                  <h3 className="h-card mt-6">{f.title}</h3>
                  <p className="copy mt-2.5">{f.description}</p>
                </div>
              );
            })}
          </Reveal>
        </div>
      </section>

      <CtaSection
        title="Not sure where AI fits yet?"
        description="Book a free 30-minute call. We map your workflows and pick the one to automate first."
        secondaryLabel="See the 2-week pilot"
        secondaryHref="/#pilot"
      />
    </>
  );
}
