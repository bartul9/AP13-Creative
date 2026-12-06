import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Database, GitBranch, KeyRound } from "lucide-react";
import type { SafetyPoint } from "@/lib/ai-content";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Hero } from "@/components/hero";
import { Reveal } from "@/components/reveal";
import { SectionHeader } from "@/components/section-header";
import { ServiceVignette, serviceTint } from "@/components/service-vignettes";
import { PilotPlan } from "@/components/pilot-plan";
import { UseCases } from "@/components/use-cases";
import { CaseFile } from "@/components/case-file";
import { CostCalculator } from "@/components/cost-calculator";
import { LeadForm } from "@/components/lead-form";
import { LocalTime } from "@/components/local-time";
import { Words } from "@/components/words";
import { BOOKING_EXTERNAL, BOOKING_URL, PILOT_PRICE } from "@/lib/site";
import { cn } from "@/lib/utils";
import {
  aiServices,
  approvers,
  homeFaqs as faqs,
  pilotSteps,
  safetyPoints,
  useCases,
  workingRules,
} from "@/lib/ai-content";

/** bento spans for the six services (12-column grid on large screens) */
const spans = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-4", "lg:col-span-4", "lg:col-span-4", "lg:col-span-12"];

const ownership = [
  {
    icon: GitBranch,
    label: "Code",
    title: "Your code",
    text: "In your GitHub from the first commit, documented for any future developer.",
    chips: ["Your GitHub", "Documented"],
  },
  {
    icon: Database,
    label: "Data & prompts",
    title: "Your prompts and data",
    text: "Prompts, datasets and test sets are versioned, handed over and explained.",
    chips: ["Versioned", "Handed over"],
  },
  {
    icon: KeyRound,
    label: "Accounts",
    title: "Your accounts",
    text: "Keys and infrastructure sit in your accounts. Switch model provider without a rewrite.",
    chips: ["Your keys", "Model-agnostic"],
  },
];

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
            description="Six kinds of systems. Each one plugs into the tools you already run."
          />
          <Reveal group className="grid gap-5 md:grid-cols-2 lg:grid-cols-12">
            {aiServices.map((s, i) => {
              const wide = i === 5;
              const Icon = s.icon;
              return (
                <article
                  key={s.id}
                  id={s.id}
                  style={serviceTint(s.id)}
                  className={cn("glass-card group flex scroll-mt-28 flex-col p-6 sm:p-7", spans[i], wide && "md:col-span-2 lg:flex-row lg:items-center lg:gap-12 lg:p-8")}
                >
                  <span aria-hidden="true" className="glass-orb" />
                  <div className={cn("flex flex-col", wide && "lg:flex-1")}>
                    <div className="flex items-center justify-between">
                      <span className="glass-icon">
                        <Icon />
                      </span>
                      <span className="glass-num">
                        {String(i + 1).padStart(2, "0")}
                        <span> / {String(aiServices.length).padStart(2, "0")}</span>
                      </span>
                    </div>
                    <h3 className="h-card mt-6">{s.title}</h3>
                    <p className="copy mt-3 text-muted-foreground">{s.plain}</p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {s.tags.map((t) => (
                        <li key={t} className="glass-tag">
                          {t}
                        </li>
                      ))}
                    </ul>
                    {wide && (
                      <a href="#pilot" className="link-arrow mt-7">
                        Not sure where to start? Start with the audit <ArrowUpRight />
                      </a>
                    )}
                  </div>
                  <div className={cn("mt-7 md:mt-auto md:pt-7", wide ? "lg:w-[46%] lg:flex-shrink-0 lg:pt-0" : "", i >= 2 && "max-md:hidden")}>
                    <ServiceVignette id={s.id} />
                  </div>
                </article>
              );
            })}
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
            description="The most common problems I solve. Pick one to see what I build, what changes for your team, and who signs off."
          />
          <Reveal>
            <UseCases items={useCases} approvers={approvers} />
          </Reveal>
        </div>
      </section>

      {/* ============================ CASE FILE ============================ */}
      <section id="work" className="theme-dark section relative overflow-hidden">
        <div aria-hidden="true" className="panel-glow" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(55rem_30rem_at_90%_0%,rgba(34,211,234,0.14),transparent_70%)]" />
        <div aria-hidden="true" className="dot-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(70%_60%_at_80%_10%,#000,transparent)]" />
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
            <div className="theme-dark panel-dark overflow-hidden">
              <div aria-hidden="true" className="panel-glow" />
              <div aria-hidden="true" className="dot-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(60%_60%_at_100%_0%,#000,transparent)]" />
              <ul className="relative grid divide-line sm:grid-cols-2 sm:divide-x lg:grid-cols-4 max-sm:divide-y">
                {safetyPoints.map((p, i) => {
                  const Icon = p.icon;
                  return (
                    <li key={p.label} style={{ ["--si" as string]: i }} className={cn("stagger-item flex flex-col p-6 sm:p-8", i >= 2 && "sm:max-lg:border-t sm:max-lg:border-line", i === 2 && "sm:max-lg:border-l-0")}>
                      <Icon className="size-5 text-primary" />
                      <h3 className="mt-5 text-[1.1875rem] font-semibold tracking-[-0.02em]">{p.title}</h3>
                      <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground">{p.text}</p>
                      <div aria-hidden="true" className="mt-auto pt-6 max-sm:hidden">
                        <SafetyFooter kind={p.footer} />
                      </div>
                    </li>
                  );
                })}
              </ul>
              <div className="relative border-t border-line p-6 sm:p-8 lg:p-10">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                  <h3 className="text-[1.5rem] font-semibold tracking-[-0.02em]">Everything I build belongs to you.</h3>
                  <p className="text-[0.9375rem] text-muted-foreground">No platform lock-in, no per-seat licence.</p>
                </div>
                <ul className="mt-8 grid gap-6 md:grid-cols-3 md:gap-10">
                  {ownership.map((o) => {
                    const Icon = o.icon;
                    return (
                      <li key={o.label} className="stagger-item flex gap-4" style={{ ["--si" as string]: 4 + ownership.indexOf(o) }}>
                        <Icon className="mt-0.5 size-5 flex-shrink-0 text-primary" />
                        <div>
                          <p className="text-[1.0625rem] font-semibold">{o.title}</p>
                          <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-muted-foreground">{o.text}</p>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============================ FOUNDER ============================ */}
      <section id="about" className="section section-veil section-beam relative border-t border-line">
        <div className="shell grid gap-12 lg:grid-cols-[22rem_1fr] lg:items-start lg:gap-16">
          <Reveal>
            <figure className="mx-auto w-full max-w-[17rem] overflow-hidden rounded-[1.25rem] sm:max-w-sm border border-line bg-[#05080f] shadow-e4 lg:mx-0">
              <div className="relative aspect-[5/6] w-full">
                <Image
                  src="/luka-portrait.webp"
                  alt="Luka Bartulović, founder of AP13"
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 22rem, 24rem"
                />
              </div>
              <figcaption className="theme-dark flex items-center justify-between gap-3 border-t border-line px-5 py-4">
                <span>
                  <span className="block font-display font-semibold">Luka Bartulović</span>
                  <span className="mt-0.5 block text-sm text-muted-foreground">Founder · AI &amp; full-stack engineer</span>
                </span>
                <span className="badge badge-ok">
                  <span className="size-1.5 rounded-full bg-current" /> Split, EU
                </span>
              </figcaption>
            </figure>
          </Reveal>

          <div>
            <Reveal group>
              <p className="eyebrow">
                <span className="eyebrow-num">06</span>
                Who builds it
              </p>
              <blockquote className="mt-6 font-display text-[clamp(1.75rem,3.4vw,3rem)] font-medium leading-[1.1] tracking-[-0.035em] text-muted-foreground">
                &ldquo;Most AI projects fail between the demo and production. That gap is{" "}
                <span className="text-foreground">exactly where I work.</span>&rdquo;
              </blockquote>
              <p className="lead mt-6 max-w-2xl">
                I&apos;m a senior full-stack engineer with 6+ years of shipping
                production web and mobile software for clients across Europe and
                the US. Today the focus is AI: agents that automate real
                workflows, assistants grounded in company data, and AI features
                inside products people use every day.
              </p>
            </Reveal>
            <Reveal group className="mt-9 grid gap-x-8 gap-y-6 border-t border-line pt-8 sm:grid-cols-2">
              {workingRules.map((r) => (
                <div key={r.title}>
                  <h3 className="font-sans text-base font-semibold tracking-normal">{r.title}</h3>
                  <p className="mt-1 text-[0.9375rem] leading-relaxed text-muted-foreground">{r.text}</p>
                </div>
              ))}
            </Reveal>
          </div>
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
      <section id="contact" className="shell pb-24">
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

/** decorative strip at the foot of each safety card */
function SafetyFooter({ kind }: { kind: SafetyPoint["footer"] }) {
  if (kind === "approval") {
    return (
      <div className="flex flex-wrap items-center gap-2">
        <span className="badge badge-warn">Pending</span>
        <ArrowRight className="size-3.5 text-faint" />
        <span className="badge badge-ok safety-approved">
          <Check className="size-3" strokeWidth={3} /> Approved
        </span>
      </div>
    );
  }
  if (kind === "accuracy") {
    return (
      <div>
        <div className="flex items-center justify-between font-mono text-[0.6875rem] font-medium uppercase tracking-[0.06em] text-faint">
          <span>Test set · your examples</span>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
          <div className="bar-fill h-full rounded-full bg-gradient-to-r from-[var(--c-500)] to-[var(--blue)]" style={{ ["--w" as string]: 0.9 }} />
        </div>
      </div>
    );
  }
  const chips = kind === "chips-data" ? ["EU region", "No training"] : ["Spend cap", "Alerts"];
  return (
    <div className="flex flex-wrap gap-1.5">
      {chips.map((c) => (
        <span key={c} className="chip">
          {c}
        </span>
      ))}
    </div>
  );
}
