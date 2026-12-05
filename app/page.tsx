import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Mail,
  MapPin,
  Workflow,
  Plug,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { CopyButton } from "@/components/copy-button";
import { Reveal } from "@/components/reveal";
import { Spotlight } from "@/components/spotlight";
import { UseCases } from "@/components/use-cases";
import { CaseDiagram } from "@/components/case-diagram";
import { PilotRuler } from "@/components/pilot-ruler";
import { CostCalculator } from "@/components/cost-calculator";
import { LeadForm } from "@/components/lead-form";
import { BOOKING_EXTERNAL, BOOKING_URL, PILOT_PRICE } from "@/lib/site";
import { HeroScene } from "@/components/motion/hero-scene";
import { WordLight } from "@/components/motion/word-light";
import { PinnedSteps, type Step } from "@/components/motion/pinned-steps";
import { SplitText } from "@/components/motion/split-text";
import { Bleed, CardStack, Iris, LayerStack } from "@/components/motion/stack-scenes";
import {
  aiServices,
  caseFile,
  homeFaqs as faqs,
  pilotSteps,
  stackLayers,
  trustPoints,
  useCases,
} from "@/lib/ai-content";

const pillars = [
  {
    no: "01",
    icon: Plug,
    title: "AI Integrations",
    lead: "Bring LLMs into the software your team already uses.",
    points: [
      "Smart features inside your web app or SaaS",
      "CRM, helpdesk, ERP and email connected to AI",
      "Search, summaries and extraction over your data",
    ],
    examples: "Support copilots · Smart search · Document extraction",
  },
  {
    no: "02",
    icon: Workflow,
    title: "AI Automation",
    lead: "Agents that do the repetitive work end to end.",
    points: [
      "Multi-step agents with access to your tools",
      "Human approval on anything that matters",
      "Monitoring, logs and alerts from day one",
    ],
    examples: "Lead qualification · Inbox triage · Automated reporting",
  },
];

const approach: Step[] = [
  {
    step: "Audit",
    time: "Week 1",
    text: "I map your workflows and data, and pick the use cases with the clearest return.",
    result: "A prioritised shortlist with effort and impact.",
    visual: [
      { label: "Support inbox triage", value: "High impact", bar: 0.92 },
      { label: "Invoice data entry", value: "High impact", bar: 0.81 },
      { label: "Lead research", value: "Medium", bar: 0.64 },
      { label: "Weekly reporting", value: "Medium", bar: 0.52 },
    ],
  },
  {
    step: "Prototype",
    time: "Week 2",
    text: "A working prototype on your real data, so you can judge quality before you commit.",
    result: "Proof that it works, measured on real examples.",
    visual: [
      { label: "Test set", value: "200 real emails" },
      { label: "Correct category", value: "Measured", bar: 0.9 },
      { label: "Draft accepted as-is", value: "Measured", bar: 0.74 },
      { label: "Needs human", value: "Flagged", bar: 0.2 },
    ],
  },
  {
    step: "Production",
    time: "Weeks 3–8",
    text: "I harden, integrate and launch, with evaluations, guardrails and monitoring built in.",
    result: "A reliable system your team actually uses.",
    visual: [
      { label: "Integrations", value: "Helpdesk · CRM · Slack" },
      { label: "Guardrails", value: "On" },
      { label: "Human approval", value: "Required for refunds" },
      { label: "Monitoring & alerts", value: "Live", bar: 1 },
    ],
  },
];

const workPrinciples = [
  {
    label: "Scope",
    title: "Fixed, clear scope",
    text: "A written proposal with deliverables and price before work begins.",
  },
  {
    label: "Cadence",
    title: "Weekly demos",
    text: "You see working software every week, not status reports.",
  },
  {
    label: "Quality",
    title: "Evaluated, not guessed",
    text: "Every AI feature ships with a test set and accuracy targets.",
  },
  {
    label: "Contact",
    title: "Direct line",
    text: "You talk to the engineer building it. No account managers.",
  },
];

const cycle = ["Plan", "Build", "Measure", "Improve"];

const ownership = [
  {
    label: "Code",
    title: "Your repository, from the first commit",
    text: "Everything lives in your GitHub, documented and readable by any future developer.",
  },
  {
    label: "Data & prompts",
    title: "Prompts, datasets and evaluations are yours",
    text: "The parts that make your AI good are handed over, versioned and explained.",
  },
  {
    label: "Accounts",
    title: "Your model and cloud accounts",
    text: "API keys and infrastructure sit in your accounts, so costs are transparent and you can leave any time.",
  },
];

const engagements = [
  {
    name: "AI Project",
    tag: "Recommended",
    price: "Fixed scope",
    note: "Audit, prototype and production build",
    features: [
      "Process audit and use-case selection",
      "Working prototype on your data",
      "Production integration or agent",
      "Evaluations, guardrails and monitoring",
      "Handover, docs and team training",
    ],
    cta: "Plan my AI project",
    highlight: true,
  },
  {
    name: "AI Partner",
    tag: "Ongoing",
    price: "Monthly",
    note: "For teams already running AI in production",
    features: [
      "Reserved engineering time each month",
      "New automations and model upgrades",
      "Quality reviews and cost optimisation",
      "Priority support",
    ],
    cta: "Talk about a retainer",
    highlight: false,
  },
];

const bookingProps = BOOKING_EXTERNAL ? { target: "_blank", rel: "noopener noreferrer" } : {};

export default function HomePage() {
  return (
    <div className="overflow-x-clip">
      {/* ============================ HERO (6-layer scene) ============================ */}
      <HeroScene />

      {/* ============================ MANIFESTO (word-by-word lighting) ============================ */}
      <WordLight
        eyebrow="Why AI, why now"
        text="Your team already has the tools. What it lacks is time. I connect AI to the software you use every day, so the repetitive work runs itself and people get back to the work that needs a human."
        accent={["time", "runs", "itself", "human"]}
      />

      {/* ============================ APPROACH (pinned scrub) ============================ */}
      <section id="approach" className="scroll-mt-24 border-t border-border/60 pt-24">
        <div className="section-shell mb-4 grid gap-6 md:grid-cols-2 md:items-end">
          <Reveal>
            <p className="module-tag mb-4"><b>01</b> Approach</p>
            <SplitText className="text-balance text-4xl text-foreground md:text-5xl" segments={["From idea to production in three steps."]} />
          </Reveal>
          <Reveal delay={100}>
            <p className="body-light max-w-md md:justify-self-end">
              Small, low-risk steps. You see results on your own data before
              you commit to the next one.
            </p>
          </Reveal>
        </div>
        <PinnedSteps steps={approach} />
      </section>

      {/* ============================ SERVICES ============================ */}
      <section id="services" className="scroll-mt-24 border-t border-border/60 py-24">
        <div className="section-shell">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
            <Reveal className="max-w-2xl">
              <p className="module-tag mb-4"><b>02</b> Services</p>
              <SplitText className="text-balance text-4xl text-foreground md:text-5xl" segments={["What I build for you."]} />
            </Reveal>
            <Reveal delay={100}>
              <Link
                href="/services"
                className="group inline-flex items-center gap-2 text-sm font-medium text-primary"
              >
                All services in detail
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </Reveal>
          </div>

          <CardStack
            cards={aiServices.map((s, i) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.id}
                  className="border-gradient relative grid gap-8 overflow-hidden rounded-2xl bg-card p-7 md:grid-cols-[1.1fr_0.9fr] md:p-10"
                >
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(28rem_18rem_at_100%_0%,rgba(34,224,242,0.10),transparent_70%)]" aria-hidden="true" />
                  <div className="relative">
                    <div className="mb-6 flex items-center gap-4">
                      <span className="flex size-12 items-center justify-center rounded-xl border border-primary/25 bg-primary/[0.06] text-primary">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-mono text-sm text-foreground/50">
                        {String(i + 1).padStart(2, "0")} / {String(aiServices.length).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="text-2xl font-semibold text-foreground md:text-3xl">{s.title}</h3>
                    <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.12em] text-primary/80">
                      {s.stack}
                    </p>
                    <p className="mt-4 max-w-lg text-base leading-relaxed text-foreground/75">
                      {s.summary}
                    </p>
                    <Link
                      href={`/services#${s.id}`}
                      className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-primary"
                    >
                      Learn more
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                  <div className="relative space-y-4 md:border-l md:border-border/70 md:pl-8">
                    <div className="rounded-lg border border-border/70 bg-background/40 p-4">
                      <p className="label-caps mb-1.5 text-foreground/60">In plain terms</p>
                      <p className="text-sm leading-relaxed text-foreground/75">{s.plain}</p>
                    </div>
                    <ul className="space-y-2.5">
                      {s.deliverables.map((d) => (
                        <li key={d} className="flex items-start gap-2.5 text-sm text-foreground/80">
                          <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                          {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          />
        </div>
      </section>

      {/* ============================ STACK ============================ */}
      <section id="technology" className="theme-dark relative scroll-mt-24 py-28">
        <div className="section-shell grid gap-14 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal>
            <p className="module-tag mb-4"><b>03</b> Technology</p>
            <SplitText className="text-balance text-4xl text-foreground md:text-5xl" segments={["Built in layers, so nothing is a black box."]} />
            <p className="body-light mt-5 max-w-md">
              Every system I ship has the same clear architecture. You know
              which model answers, which data it sees, and what it is allowed to
              do.
            </p>
            <ul className="mt-8 space-y-3">
              {[
                "Role-based access to every data source",
                "Prompt-injection and output validation",
                "Spend caps, rate limits and logging",
                "EU hosting and open-source model options",
              ].map((t) => (
                <li key={t} className="flex items-start gap-3 text-sm text-foreground/75">
                  <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>

          <LayerStack
            layers={stackLayers.map((l) => {
              const Icon = l.icon;
              return { icon: <Icon className="h-4 w-4" />, name: l.name, detail: l.detail };
            })}
          />
        </div>
      </section>

      {/* ============================ USE CASES ============================ */}
      <section id="use-cases" className="relative scroll-mt-24 border-t border-border/60 pb-24 pt-10">
        <Bleed text="Use cases · Use cases ·" className="mb-[-3rem] md:mb-[-5rem]" />
        <div className="section-shell relative">
          <Reveal className="mb-12 max-w-2xl">
            <p className="module-tag mb-4"><b>04</b> Use cases</p>
            <SplitText className="text-balance text-4xl text-foreground md:text-5xl" segments={["Where AI pays for itself first."]} />
            <p className="body-light mt-5">
              The most common problems I solve. Open one to see what I build
              and what changes for your team.
            </p>
          </Reveal>
          <Reveal>
            <UseCases items={useCases} />
          </Reveal>
        </div>
      </section>

      {/* ============================ CASE FILE ============================ */}
      <section id="work" className="theme-dark relative scroll-mt-24 overflow-hidden py-28">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(50rem_30rem_at_85%_10%,rgba(34,224,242,0.14),transparent_70%)]" />
        <div className="section-shell relative grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <p className="module-tag mb-5"><b>Case file</b> Current project</p>
            <SplitText className="text-balance text-4xl text-foreground md:text-5xl" segments={[caseFile.title]} />
            <dl className="mt-9 divide-y divide-border/70 border-y border-border/70">
              {caseFile.meta.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[7rem_1fr] gap-4 py-3 text-[15px]">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-primary/90">{k}</dt>
                  <dd className="text-foreground/90">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-9 grid gap-6 sm:grid-cols-3">
              {caseFile.blocks.map((b) => (
                <div key={b.label}>
                  <p className="label-caps">{b.label}</p>
                  <p className="mt-2 text-[15px] leading-relaxed text-foreground/80">{b.text}</p>
                </div>
              ))}
            </div>
          </div>
          <Reveal variant="scale">
            <div className="hud-frame">
              <CaseDiagram />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============================ FOUNDER ============================ */}
      <section id="about" className="scroll-mt-24 border-t border-border/60 py-24">
        <div className="section-shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <Reveal variant="scale">
            <div className="border-gradient relative mx-auto w-full max-w-sm overflow-hidden rounded-2xl lg:mx-0">
              <div className="relative aspect-[4/5] w-full">
                <Image
                  src="/luka-portrait.png"
                  alt="Luka Bartulović, founder of AP13"
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 24rem, 100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/85 via-background/10 to-transparent" />
              </div>
              <div className="absolute inset-x-4 bottom-4 rounded-xl border border-border/70 bg-background/70 px-4 py-3 backdrop-blur-md">
                <p className="font-display text-sm font-semibold text-foreground">
                  Luka Bartulović
                </p>
                <p className="label-caps mt-0.5">Founder · AI & full-stack engineer</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <p className="module-tag mb-6"><b>05</b> Who builds it</p>
            <blockquote className="font-display text-2xl font-medium leading-snug text-foreground md:text-4xl md:leading-[1.2]">
              &ldquo;Most AI projects fail between the demo and production. That
              gap is{" "}
              <span className="text-gradient">exactly where I work.</span>&rdquo;
            </blockquote>
            <div className="mt-8 space-y-4 text-base leading-relaxed text-foreground/75">
              <p>
                AP13 is led by Luka Bartulović, a senior full-stack engineer with
                6+ years of shipping production web and mobile software for
                clients across Europe and the US.
              </p>
              <p>
                Today the focus is AI: custom agents that automate real
                workflows, assistants grounded in company data, and AI features
                built into products people use every day, including property
                search and lead-qualification agents for an Austrian real-estate
                platform.
              </p>
            </div>
            <Link
              href="/about"
              className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-primary"
            >
              More about AP13
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ============================ OWNERSHIP ============================ */}
      <section className="border-t border-border/60 py-24">
        <div className="section-shell">
          <Reveal className="mb-12 max-w-2xl">
            <p className="module-tag mb-4"><b>06</b> Ownership</p>
            <SplitText className="text-balance text-4xl text-foreground md:text-5xl" segments={["Everything I build belongs to you."]} />
          </Reveal>
          <div className="divide-y divide-border/70 border-y border-border/70">
            {ownership.map((o, i) => (
              <Reveal key={o.label} delay={i * 80}>
                <div className="grid gap-3 py-7 md:grid-cols-[12rem_1fr_1fr] md:gap-8">
                  <p className="label-caps pt-1">{o.label}</p>
                  <h3 className="text-xl font-semibold text-foreground">{o.title}</h3>
                  <p className="text-sm leading-relaxed text-foreground/72">{o.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <p className="mt-10 max-w-2xl font-display text-xl italic text-foreground/80">
              No black-box platform, no per-seat licence, no hostage situation.
              Just software you own and understand.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ============================ PILOT ============================ */}
      <section id="pilot" className="scroll-mt-24 border-t border-border/60 py-24">
        <div className="section-shell">
          <div className="mb-14 grid gap-6 md:grid-cols-2 md:items-end">
            <Reveal>
              <p className="module-tag mb-5"><b>Start here</b> The 2-week pilot</p>
              <SplitText className="text-balance text-4xl text-foreground md:text-5xl" segments={["Start with two weeks, not a six-month project."]} />
            </Reveal>
            <Reveal delay={100}>
              <p className="body-light max-w-md md:justify-self-end">
                One workflow, your real data, a working prototype, and a number
                that says how well it performs. If it isn&apos;t good enough, you
                stop there and keep everything.
              </p>
            </Reveal>
          </div>
          <PilotRuler steps={pilotSteps} />
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {[
              { name: "Pilot", time: "2 weeks", price: PILOT_PRICE ? `From ${PILOT_PRICE}` : "Fixed price, quoted on the call", hl: true },
              { name: "Production build", time: "4–8 weeks", price: "Fixed price, quoted after the pilot", hl: false },
              { name: "AI partner", time: "Monthly", price: "Reserved hours for improvements and monitoring", hl: false },
            ].map((t) => (
              <div
                key={t.name}
                className={t.hl ? "theme-dark border-gradient relative overflow-hidden rounded-2xl p-6" : "panel rounded-2xl p-6"}
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold">{t.name}</h3>
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-primary">{t.time}</span>
                </div>
                <p className="mt-3 text-[15px] text-foreground/80">{t.price}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
            <Button asChild size="lg">
              <Link href={BOOKING_URL} {...bookingProps}>
                Book the pilot call
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <p className="text-sm text-foreground/70">30 minutes. We pick the workflow together and I tell you honestly whether AI is a fit.</p>
          </div>
        </div>
      </section>

      {/* ============================ CALCULATOR ============================ */}
      <section className="scroll-mt-24 border-t border-border/60 py-24">
        <div className="section-shell">
          <Reveal className="mb-12 max-w-2xl">
            <p className="module-tag mb-5"><b>Estimate</b> Cost of doing it by hand</p>
            <SplitText className="text-balance text-4xl text-foreground md:text-5xl" segments={["What is the manual version costing you?"]} />
          </Reveal>
          <CostCalculator />
        </div>
      </section>

      {/* ============================ FAQ ============================ */}
      <section id="faq" className="cv-auto scroll-mt-24 border-t border-border/60 py-24">
        <div className="section-shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <p className="module-tag mb-4"><b>07</b> FAQ</p>
            <SplitText className="text-balance text-4xl text-foreground md:text-5xl" segments={["Questions I hear every week."]} />
            <p className="body-light mt-5 max-w-sm">
              Something else on your mind? Ask it on the call, there are no bad
              questions about AI.
            </p>
          </Reveal>
          <Reveal delay={100}>
            <Accordion type="single" collapsible defaultValue="faq-0">
              {faqs.map((f, i) => (
                <AccordionItem
                  key={f.q}
                  value={`faq-${i}`}
                  className="border-border/70"
                >
                  <AccordionTrigger className="py-5 font-display text-lg font-medium text-foreground hover:no-underline data-[state=open]:text-primary">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="pb-6 text-base leading-relaxed text-foreground/75">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </section>

      {/* ============================ CONTACT ============================ */}
      <section id="contact" className="section-shell scroll-mt-24 pb-24 pt-4">
        <Iris>
          <div className="theme-dark border-gradient relative grid overflow-hidden rounded-3xl lg:grid-cols-[1.1fr_0.9fr]">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(40rem_30rem_at_0%_-20%,rgba(34,224,242,0.16),transparent_70%)]" />
            <div className="relative p-8 md:p-12">
              <p className="module-tag mb-5"><b>08</b> Let&apos;s talk</p>
              <SplitText className="text-balance text-4xl text-foreground md:text-5xl" segments={["Find out where AI saves you the most time."]} />
              <p className="mt-5 max-w-lg text-lg text-foreground/75">
                Tell me which task eats your team&apos;s week, or book a free
                30-minute call. I&apos;ll tell you honestly what&apos;s worth
                automating, and what isn&apos;t.
              </p>
              <Button asChild size="lg" className="mt-9">
                <Link href={BOOKING_URL} {...bookingProps}>
                  Book a free call
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
            <div className="relative border-t border-border/70 p-8 md:p-12 lg:border-l lg:border-t-0">
              <p className="sys-bar mb-6 flex items-center gap-2"><span className="sys-dot" /> Reply within one business day</p>
              <LeadForm compact />
            </div>
          </div>
        </Iris>
      </section>
    </div>
  );
}
