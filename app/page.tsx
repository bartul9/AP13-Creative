import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Database, GitBranch, KeyRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Hero } from "@/components/hero";
import { Reveal } from "@/components/reveal";
import { SectionHeader } from "@/components/section-header";
import { ServiceVignette } from "@/components/service-vignettes";
import { serviceIcons } from "@/components/service-icons";
import { PilotPlan } from "@/components/pilot-plan";
import { UseCases } from "@/components/use-cases";
import { CaseFile } from "@/components/case-file";
import { CostCalculator } from "@/components/cost-calculator";
import { LeadForm } from "@/components/lead-form";
import { BOOKING_EXTERNAL, BOOKING_URL, PILOT_PRICE } from "@/lib/site";
import { cn } from "@/lib/utils";
import {
  aiServices,
  approvers,
  homeFaqs as faqs,
  pilotSteps,
  stackLayers,
  trustPoints,
  useCases,
  workingRules,
} from "@/lib/ai-content";

const statement =
  "Your team already has the tools. What it lacks is time. I connect AI to the software you use every day, so the repetitive work runs itself and people get back to the work that needs a human.";
const statementAccent = ["time", "runs", "itself", "human"];

/** bento spans for the six services (12-column grid on large screens) */
const spans = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-4", "lg:col-span-4", "lg:col-span-4", "lg:col-span-12"];

const guardrails = [
  "Role-based access to every data source",
  "Prompt-injection and output validation",
  "Spend caps, rate limits and logging",
  "EU hosting and open-source model options",
];

const ownership = [
  {
    icon: GitBranch,
    label: "Code",
    title: "Your repository, from the first commit",
    text: "Everything lives in your GitHub, documented and readable by any future developer.",
  },
  {
    icon: Database,
    label: "Data & prompts",
    title: "Prompts, datasets and evaluations are yours",
    text: "The parts that make your AI good are handed over, versioned and explained.",
  },
  {
    icon: KeyRound,
    label: "Accounts",
    title: "Your model and cloud accounts",
    text: "API keys and infrastructure sit in your accounts, so costs are transparent and you can leave any time.",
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
      "Reserved engineering time each month",
    ],
    featured: false,
  },
];

const bookingProps = BOOKING_EXTERNAL ? { target: "_blank", rel: "noopener noreferrer" } : {};

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* ============================ STATEMENT ============================ */}
      <section className="section-tight">
        <Reveal bare className="shell">
          <p className="kicker mb-6">Why AI, why now</p>
          <p className="max-w-5xl font-display text-[clamp(1.625rem,3.3vw,2.75rem)] font-medium leading-[1.2] tracking-[-0.028em]">
            {statement.split(" ").map((w, i) => {
              const key = w.toLowerCase().replace(/[^a-z]/g, "");
              return (
                <span
                  key={i}
                  className={cn("statement-word", statementAccent.includes(key) && "text-primary")}
                  style={{ ["--i" as string]: i }}
                >
                  {w}{" "}
                </span>
              );
            })}
          </p>
        </Reveal>
      </section>

      {/* ============================ SERVICES ============================ */}
      <section id="services" className="section border-t border-line">
        <div className="shell">
          <SectionHeader
            kicker="Services"
            title="What I build for you."
            description="Six kinds of systems, each one connected to the tools you already run and checked by a person where it matters."
            aside={
              <Link href="/services" className="link-arrow">
                All services in detail <ArrowUpRight />
              </Link>
            }
          />
          <Reveal group className="grid gap-5 md:grid-cols-2 lg:grid-cols-12">
            {aiServices.map((s, i) => {
              const Icon = serviceIcons[s.id] ?? s.icon;
              const wide = i === 5;
              return (
                <Link
                  key={s.id}
                  href={`/services#${s.id}`}
                  className={cn("card card-lift group flex flex-col p-3", spans[i], wide && "md:col-span-2 lg:flex-row lg:items-stretch")}
                >
                  <div className={cn(wide && "lg:w-[42%] lg:flex-shrink-0")}>
                    <ServiceVignette id={s.id} />
                  </div>
                  <div className={cn("flex flex-1 flex-col px-4 pb-4 pt-6", wide && "lg:justify-center lg:px-9 lg:py-6")}>
                    <div className="flex items-center gap-3.5">
                      <span className="icon-tile">
                        <Icon className="size-[1.375rem]" />
                      </span>
                      <h3 className="h-card">{s.title}</h3>
                    </div>
                    <p className="copy mt-4">{s.plain}</p>
                    <span className="link-arrow mt-auto pt-5">
                      {wide ? "Start with an audit" : "What's included"} <ArrowUpRight />
                    </span>
                  </div>
                </Link>
              );
            })}
          </Reveal>
        </div>
      </section>

      {/* ============================ PILOT ============================ */}
      <section id="pilot" className="section border-t border-line bg-card">
        <div className="shell">
          <SectionHeader
            kicker="Start here · the 2-week pilot"
            title="Start with two weeks, not a six-month project."
            description="One workflow, your real data, a working prototype, and a number that says how well it performs. If it isn't good enough, you stop there and keep everything."
          />
          <Reveal>
            <PilotPlan steps={pilotSteps} />
          </Reveal>

          <Reveal group className="mt-6 grid gap-5 lg:grid-cols-3">
            {tiers.map((t) => (
              <div key={t.name} className={cn("flex flex-col p-7", t.featured ? "theme-dark panel-dark !rounded-[1.25rem]" : "card")}>
                <div className="flex items-center justify-between gap-3">
                  <h3 className="h-card">{t.name}</h3>
                  <span className={cn("badge", t.featured && "badge-ok")}>{t.featured ? "Start here · " : ""}{t.time}</span>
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

          <Reveal className="mt-10 flex flex-col items-start gap-x-6 gap-y-4 sm:flex-row sm:items-center">
            <Button asChild size="lg" className="w-full sm:w-auto">
              <Link href={BOOKING_URL} {...bookingProps}>
                Book the pilot call
                <ArrowRight />
              </Link>
            </Button>
            <p className="max-w-md text-[0.9375rem] text-muted-foreground">
              30 minutes. We pick the workflow together and I tell you honestly whether AI is a fit.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ============================ USE CASES ============================ */}
      <section id="use-cases" className="section border-t border-line">
        <div className="shell">
          <SectionHeader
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
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(55rem_30rem_at_90%_0%,rgba(34,211,234,0.14),transparent_70%)]" />
        <div aria-hidden="true" className="dot-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(70%_60%_at_80%_10%,#000,transparent)]" />
        <div className="shell relative">
          <CaseFile />
          <Reveal className="mt-10">
            <Link href="/projects" className="link-arrow">
              More about the work <ArrowUpRight />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ============================ ARCHITECTURE ============================ */}
      <section id="technology" className="section">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <SectionHeader
                className="!mb-0"
                kicker="How it's built"
                title="Built in layers, so nothing is a black box."
                description="Every system I ship has the same clear architecture. You know which model answers, which data it sees, and what it is allowed to do."
              />
              <Reveal>
                <ul className="check-list mt-8 space-y-3">
                  {guardrails.map((t) => (
                    <li key={t}>
                      <span className="check">
                        <Check />
                      </span>
                      {t}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            <Reveal group as="ol" className="relative space-y-3">
              {stackLayers.map((l, i) => {
                const Icon = l.icon;
                return (
                  <li key={l.name} className="card flex items-start gap-4 p-5 sm:items-center sm:gap-5 sm:p-6">
                    <span className="hidden w-7 flex-shrink-0 font-mono text-xs text-faint sm:block">L{i + 1}</span>
                    <span className="icon-tile">
                      <Icon className="size-5" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-semibold tracking-tight">{l.name}</h3>
                      <p className="mt-1 text-[0.9375rem] leading-relaxed text-muted-foreground">{l.detail}</p>
                    </div>
                  </li>
                );
              })}
            </Reveal>
          </div>

          <Reveal group className="mt-14 grid gap-px overflow-hidden rounded-[1.25rem] border border-line bg-[var(--line)] shadow-e2 sm:grid-cols-2 lg:grid-cols-4">
            {trustPoints.map((t) => {
              const Icon = t.icon;
              return (
                <div key={t.title} className="bg-card p-6">
                  <Icon className="size-5 text-primary" />
                  <h3 className="mt-4 font-display text-lg font-semibold tracking-tight">{t.title}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground">{t.text}</p>
                </div>
              );
            })}
          </Reveal>
        </div>
      </section>

      {/* ============================ FOUNDER ============================ */}
      <section id="about" className="section border-t border-line bg-card">
        <div className="shell grid gap-12 lg:grid-cols-[22rem_1fr] lg:items-start lg:gap-16">
          <Reveal>
            <figure className="mx-auto w-full max-w-sm overflow-hidden rounded-[1.25rem] border border-line bg-[#05080f] shadow-e4 lg:mx-0">
              <div className="relative aspect-[5/6] w-full">
                <Image
                  src="/luka-portrait.png"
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
              <p className="kicker">Who builds it</p>
              <blockquote className="mt-5 font-display text-[clamp(1.625rem,3vw,2.5rem)] font-medium leading-[1.18] tracking-[-0.028em]">
                &ldquo;Most AI projects fail between the demo and production. That gap is{" "}
                <span className="text-gradient">exactly where I work.</span>&rdquo;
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
                <div key={r.title} className="flex gap-3.5">
                  <span className="check mt-1">
                    <Check />
                  </span>
                  <div>
                    <h3 className="font-sans text-base font-semibold tracking-normal">{r.title}</h3>
                    <p className="mt-1 text-[0.9375rem] leading-relaxed text-muted-foreground">{r.text}</p>
                  </div>
                </div>
              ))}
            </Reveal>
            <Reveal className="mt-9">
              <Link href="/about" className="link-arrow">
                More about me and AP13 <ArrowUpRight />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============================ OWNERSHIP ============================ */}
      <section className="section border-t border-line">
        <div className="shell">
          <SectionHeader
            kicker="Ownership"
            title="Everything I build belongs to you."
            description="No black-box platform, no per-seat licence, no hostage situation. Just software you own and understand."
          />
          <Reveal group className="grid gap-5 md:grid-cols-3">
            {ownership.map((o) => {
              const Icon = o.icon;
              return (
                <div key={o.label} className="card p-7">
                  <div className="flex items-center justify-between">
                    <span className="icon-tile">
                      <Icon className="size-5" />
                    </span>
                    <span className="label">{o.label}</span>
                  </div>
                  <h3 className="h-card mt-6">{o.title}</h3>
                  <p className="copy mt-3">{o.text}</p>
                </div>
              );
            })}
          </Reveal>
        </div>
      </section>

      {/* ============================ CALCULATOR ============================ */}
      <section id="estimate" className="section border-t border-line bg-card">
        <div className="shell">
          <SectionHeader
            kicker="Estimate"
            title="What is the manual version costing you?"
            description="Move the sliders to match one repetitive task in your team."
          />
          <Reveal>
            <CostCalculator />
          </Reveal>
        </div>
      </section>

      {/* ============================ FAQ ============================ */}
      <section id="faq" className="section border-t border-line">
        <div className="shell grid gap-x-16 gap-y-4 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeader
            className="lg:sticky lg:top-28 lg:self-start"
            kicker="FAQ"
            title="Questions I hear every week."
            description="Something else on your mind? Ask it on the call. There are no bad questions about AI."
          />
          <Reveal>
            <Accordion type="single" collapsible defaultValue="faq-0" className="card divide-y divide-line px-6 sm:px-8">
              {faqs.map((f, i) => (
                <AccordionItem key={f.q} value={`faq-${i}`} className="border-0">
                  <AccordionTrigger className="min-h-16 items-center py-5 font-display text-lg font-semibold tracking-tight hover:no-underline data-[state=open]:text-primary">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="max-w-2xl pb-6 text-base leading-relaxed text-muted-foreground">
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
            <div aria-hidden="true" className="dot-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(60%_70%_at_0%_0%,#000,transparent)]" />
            <div className="relative p-7 sm:p-10 lg:p-14">
              <p className="kicker">Let&apos;s talk</p>
              <h2 className="h-section mt-5">Find out where AI saves you the most time.</h2>
              <p className="lead mt-5 max-w-lg">
                Tell me which task eats your team&apos;s week, or book a free
                30-minute call. I&apos;ll tell you honestly what&apos;s worth
                automating, and what isn&apos;t.
              </p>
              <Button asChild size="lg" className="mt-8 w-full sm:w-auto">
                <Link href={BOOKING_URL} {...bookingProps}>
                  Book a free call
                  <ArrowRight />
                </Link>
              </Button>
              <ul className="check-list mt-10 space-y-3 border-t border-line pt-8 text-[0.9375rem] text-muted-foreground">
                {["A reply from me within one business day", "No sales team, you talk to the engineer", "An honest answer, even if it's “don't automate this”"].map((t) => (
                  <li key={t}>
                    <span className="check">
                      <Check />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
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
