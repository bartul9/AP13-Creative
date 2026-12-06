import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Hero } from "@/components/hero";
import { Reveal } from "@/components/reveal";
import { SectionHeader } from "@/components/section-header";
import { ServiceModules } from "@/components/service-modules";
import { PilotPlan } from "@/components/pilot-plan";
import { UseCaseWall } from "@/components/use-case-wall";
import { CaseFile } from "@/components/case-file";
import { SafetyPanel } from "@/components/safety-panel";
import { CostCalculator } from "@/components/cost-calculator";
import { LeadForm } from "@/components/lead-form";
import { LocalTime } from "@/components/local-time";
import { Words } from "@/components/words";
import { BOOKING_EXTERNAL, BOOKING_URL, PILOT_PRICE } from "@/lib/site";
import { cn } from "@/lib/utils";
import {
  homeFaqs as faqs,
  pilotSteps,
  aboutFacts,
} from "@/lib/ai-content";

const tiers = [
  {
    name: "Pilot",
    time: "2 weeks",
    price: PILOT_PRICE ? `From ${PILOT_PRICE}` : "Fixed price",
    note: PILOT_PRICE ? "Fixed price, agreed before I start" : "Quoted on the call, before I start",
    features: [
      "One workflow, mapped with your team",
      "Working prototype on your real data",
      "Measured against a target in numbers",
      "You keep everything, even if you stop",
    ],
    featured: true,
  },
  {
    name: "Production build",
    time: "4–8 weeks",
    price: "Fixed price",
    note: "Quoted after the pilot shows what works",
    features: [
      "Production integration or agent",
      "Evaluations, guardrails and monitoring",
      "Human approval where it matters",
      "Handover, docs and team training",
    ],
    featured: false,
  },
  {
    name: "AI partner",
    time: "Monthly",
    price: "Reserved hours",
    note: "For teams already running AI in production",
    features: [
      "New automations and model upgrades",
      "Quality reviews and cost optimisation",
      "Monitoring and priority support",
      "The same direct line to me",
    ],
    featured: false,
  },
];

const bookingProps = BOOKING_EXTERNAL ? { target: "_blank", rel: "noopener noreferrer" } : {};

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* ============================ SERVICES ============================ */}
      <section id="services" className="section">
        <div className="shell">
          <SectionHeader
            index="01"
            kicker="Services"
            title="What I build for you."
            description="Six modules. Pick the ones you need; each plugs into the tools you already run."
          />
          <Reveal>
            <ServiceModules />
          </Reveal>
        </div>
      </section>

      {/* ============================ PILOT ============================ */}
      <section id="pilot" className="section section-veil section-beam relative border-t border-line">
        <div className="shell">
          <SectionHeader
            index="02"
            kicker="The 2-week pilot"
            title="Start with two weeks, not a six-month project."
            description="One workflow, your real data, a working prototype, and a number that says how well it performs. If it isn't good enough, you stop there and keep everything."
          />
          <Reveal>
            <PilotPlan steps={pilotSteps} />
          </Reveal>

        </div>
      </section>

      {/* ============================ USE CASES ============================ */}
      <section id="use-cases" className="section section-beam relative border-t border-line">
        <div className="shell">
          <SectionHeader
            index="03"
            kicker="Use cases"
            title="Where AI pays for itself first."
            description="Five workflows where AI earns back its cost fastest. Each one runs live below."
          />
          <Reveal>
            <UseCaseWall />
          </Reveal>
        </div>
      </section>

      {/* ============================ CASE FILE ============================ */}
      <section id="work" className="section section-veil section-beam relative border-t border-line">
        <div className="shell relative">
          <CaseFile />
        </div>
      </section>

      {/* ============================ SAFETY ============================ */}
      <section id="safety" className="section">
        <div className="shell">
          <SectionHeader
            index="05"
            kicker="Safety & control"
            title="Built so nothing is a black box."
            description="You know which model answers, which data it sees, and what it is allowed to do."
          />
          <Reveal>
            <SafetyPanel />
          </Reveal>
        </div>
      </section>

      {/* ============================ FOUNDER ============================ */}
      <section id="about" className="section relative border-t border-line">
        <div className="shell">
          <Reveal>
            <div className="theme-dark ab">
              <div aria-hidden="true" className="ab-glow" />
              <div className="ab-copy">
                <p className="eyebrow">
                  <span className="eyebrow-num">06</span>
                  Who builds it
                </p>
                <blockquote className="ab-quote">
                  <Words text="“Most AI projects fail between the demo and production. That gap is" />{" "}
                  <span className="ab-hl">
                    <Words text="exactly where we work.”" start={12} />
                  </span>
                </blockquote>
                <p className="ab-lead">
                  I&apos;m Luka, CEO of AP13. We build AI that does real work: agents that automate
                  workflows, assistants grounded in company data, and AI features inside products
                  people use every day.
                </p>
                <ul className="ab-facts">
                  {aboutFacts.map((f, i) => {
                    const Icon = f.icon;
                    return (
                      <li key={f.title} className="ab-fact stagger-item" style={{ ["--si" as string]: 3 + i }}>
                        <span className="ab-fact-ico">
                          <Icon className="size-4" strokeWidth={1.75} />
                        </span>
                        <span>
                          <span className="block font-semibold tracking-[-0.01em]">{f.title}</span>
                          <span className="mt-1 block text-[0.875rem] leading-relaxed text-muted-foreground">{f.text}</span>
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <figure className="ab-portrait">
                <div className="ab-photo">
                  <Image
                    src="/luka-portrait.webp"
                    alt="Luka Bartulović, CEO of AP13"
                    fill
                    className="object-cover"
                    sizes="(min-width: 1024px) 40rem, 90vw"
                  />
                </div>
                <svg aria-hidden="true" viewBox="0 0 100 100" className="ab-rings">
                  <defs>
                    <linearGradient id="ab-arc" x1="0" x2="1" y1="0" y2="1">
                      <stop offset="0" stopColor="#7aeefb" />
                      <stop offset="1" stopColor="#3f7bff" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <circle className="ab-ring ab-ring-1" cx="50" cy="47" r="45" pathLength="100" />
                  <circle className="ab-ring ab-ring-2" cx="50" cy="47" r="48.5" pathLength="100" />
                  <circle className="ab-ring ab-ring-3" cx="50" cy="47" r="45" pathLength="100" />
                </svg>
                <span aria-hidden="true" className="ab-orbit">
                  <i />
                </span>
                <span aria-hidden="true" className="ab-orbit ab-orbit-2">
                  <i />
                </span>
                {[0, 1, 2, 3, 4, 5, 6].map((k) => (
                  <span key={k} aria-hidden="true" className="ab-spark" style={{ ["--k" as string]: k }} />
                ))}
                <figcaption className="ab-name">
                  <span>
                    <span className="block font-semibold">Luka Bartulović</span>
                    <span className="block text-[0.8125rem] text-muted-foreground">CEO, AP13</span>
                  </span>
                  <span className="badge badge-ok">
                    <span className="size-1.5 rounded-full bg-current" /> Split, EU
                  </span>
                </figcaption>
              </figure>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============================ PACKAGES ============================ */}
      <section id="pricing" className="section section-beam relative border-t border-line">
        <div className="shell">
          <SectionHeader
            index="07"
            kicker="Packages"
            title="Pick the size that fits."
            description="Every project starts with the pilot. You only commit to more once it has proven itself on your data."
          />
          <Reveal group className="tier-rail grid gap-5 lg:grid-cols-3">
            {tiers.map((t) => (
              <div key={t.name} className={cn("card card-hover flex flex-col p-6 sm:p-7", t.featured && "theme-dark card-feature")}>
                <div className="flex items-center justify-between gap-3">
                  <h3 className="h-card">{t.name}</h3>
                  <span className={cn("badge", t.featured && "badge-ok")}>{t.time}</span>
                </div>
                <p className="mt-6 font-display text-[2rem] font-semibold leading-none tracking-[-0.03em]">{t.price}</p>
                <p className="mt-2 text-[0.9375rem] text-muted-foreground">{t.note}</p>
                <ul className="check-list mt-6 space-y-3 border-t border-line pt-6 text-[0.9375rem]">
                  {t.features.map((f) => (
                    <li key={f}>
                      <span className="check">
                        <Check />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </Reveal>

          <div id="estimate" className="mt-16 scroll-mt-28 border-t border-line pt-16">
            <Reveal>
              <h3 className="font-display text-[clamp(1.5rem,2.4vw,2rem)] font-semibold tracking-[-0.025em]">What is the manual version costing you?</h3>
              <p className="lead mt-3 mb-8 max-w-2xl">Move the sliders to match one repetitive task in your team.</p>
            </Reveal>
            <Reveal>
              <CostCalculator />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============================ FAQ ============================ */}
      <section id="faq" className="section section-veil section-beam relative border-t border-line">
        <div className="shell grid gap-x-16 gap-y-4 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeader
            className="lg:sticky lg:top-28 lg:self-start"
            index="08"
            kicker="FAQ"
            title="Questions I hear every week."
            description="Something else? Ask it on the call."
          />
          <Reveal>
            <Accordion type="single" collapsible defaultValue="faq-0" className="card divide-y divide-line px-6 sm:px-8">
              {faqs.map((f, i) => (
                <AccordionItem key={f.q} value={`faq-${i}`} className="border-0">
                  <AccordionTrigger className="ctl-row min-h-[4.5rem] items-center py-6 font-display text-[1.1875rem] font-medium tracking-[-0.015em] hover:no-underline data-[state=open]:text-primary sm:text-[1.25rem]">
                    <span className="ctl-q transition-colors duration-200">{f.q}</span>
                  </AccordionTrigger>
                  <AccordionContent className="max-w-2xl pb-7 text-[1.0625rem] leading-relaxed text-muted-foreground">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </section>

      {/* ============================ CONTACT ============================ */}
      <section id="contact" className="shell pb-48 sm:pb-72">
        <Reveal>
          <div className="theme-dark panel-dark grid lg:grid-cols-[1.05fr_0.95fr]">
            <div aria-hidden="true" className="panel-glow" />
            <div aria-hidden="true" className="dot-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(60%_70%_at_0%_0%,#000,transparent)]" />
            <div className="relative p-7 sm:p-10 lg:p-14">
              <p className="kicker">Let&apos;s talk</p>
              <h2 className="h-section mt-5">
                <Words text="Find out where AI saves you the most time." />
              </h2>
              <p className="lead mt-5 max-w-lg">
                Tell me which task eats your team&apos;s week, or book a free
                30-minute call. You&apos;ll leave knowing what&apos;s worth
                automating and what isn&apos;t.
              </p>
              <Button asChild size="lg" className="mt-8 w-full sm:w-auto">
                <Link href={BOOKING_URL} {...bookingProps}>
                  Book a free call
                  <ArrowRight />
                </Link>
              </Button>
              <LocalTime className="mt-10" />
            </div>
            <div className="relative border-t border-line bg-black/20 p-7 sm:p-10 lg:border-l lg:border-t-0 lg:p-12">
              <h3 className="h-card mb-6">Or write to me</h3>
              <LeadForm compact />
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
