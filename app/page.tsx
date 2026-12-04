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
import { AgentConsole } from "@/components/agent-console";
import { CopyButton } from "@/components/copy-button";
import { HeroCanvas } from "@/components/hero-canvas";
import { Reveal } from "@/components/reveal";
import { Spotlight } from "@/components/spotlight";
import { TechMarquee } from "@/components/tech-marquee";
import { UseCases } from "@/components/use-cases";
import {
  aiServices,
  faqs,
  stackLayers,
  trustPoints,
  useCases,
} from "@/lib/ai-content";

const heroStats = [
  { value: "6+", label: "Years shipping production software" },
  { value: "100%", label: "Code, prompts & data you own" },
  { value: "24h", label: "Average response time" },
  { value: "EU", label: "Based in Split, Croatia" },
];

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

const approach = [
  {
    step: "Audit",
    time: "Week 1",
    text: "We map your workflows and data, and pick the use cases with the clearest return.",
    result: "A prioritised shortlist with effort and impact.",
  },
  {
    step: "Prototype",
    time: "Week 2",
    text: "A working prototype on your real data, so you can judge quality before you commit.",
    result: "Proof that it works, measured on real examples.",
  },
  {
    step: "Production",
    time: "Weeks 3–8",
    text: "We harden, integrate and launch, with evaluations, guardrails and monitoring built in.",
    result: "A reliable system your team actually uses.",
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

export default function HomePage() {
  return (
    <div className="overflow-hidden">
      {/* ============================ HERO ============================ */}
      <section className="relative w-full">
        <div className="absolute inset-0 opacity-70">
          <HeroCanvas />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/40 via-background/20 to-background" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-background/90 via-background/40 to-transparent" />

        <div className="section-shell relative z-10 pt-36 pb-16 md:pt-44">
          <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <p className="eyebrow anim-fade mb-6">
                AI integration &amp; automation studio
              </p>
              <h1 className="anim-rise display-xl text-balance text-5xl text-foreground sm:text-6xl lg:text-[4.6rem]">
                AI that works{" "}
                <span className="text-flow glow-text inline-block pr-[0.12em] italic">inside</span> your
                business.
              </h1>
              <p
                className="anim-rise mt-7 max-w-xl text-lg leading-relaxed text-foreground/70"
                style={{ animationDelay: "120ms" }}
              >
                AP13 connects large language models to your tools, data and
                workflows. We build AI integrations, agents and automations that
                save real hours, and we ship them to production, not just to a
                demo.
              </p>
              <div
                className="anim-rise mt-9 flex flex-col gap-3 sm:flex-row"
                style={{ animationDelay: "220ms" }}
              >
                <Button asChild size="lg">
                  <Link href="/contact">
                    Book a free 30-minute call
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="#use-cases">See use cases</Link>
                </Button>
              </div>
            </div>

            <div
              className="anim-rise"
              style={{ animationDelay: "300ms" }}
            >
              <AgentConsole className="float-slow" />
            </div>
          </div>

          {/* stat row */}
          <div
            className="anim-fade mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-4"
            style={{ animationDelay: "420ms" }}
          >
            {heroStats.map((s) => (
              <div key={s.label} className="bg-background/80 p-5 backdrop-blur md:p-6">
                <div className="font-display text-3xl font-semibold tracking-tight text-gradient md:text-4xl">
                  {s.value}
                </div>
                <div className="mt-2 text-xs leading-snug text-foreground/55 md:text-sm">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 border-y border-border/60 bg-background/50 py-6 backdrop-blur-sm">
          <div className="section-shell">
            <TechMarquee />
          </div>
        </div>
      </section>

      {/* ============================ FOCUS ============================ */}
      <section id="focus" className="scroll-mt-24 py-24">
        <div className="section-shell">
          <Reveal className="mb-14 max-w-2xl">
            <p className="eyebrow mb-4">Our focus</p>
            <h2 className="text-balance text-4xl text-foreground md:text-5xl">
              Two things, done properly.
            </h2>
            <p className="body-light mt-5">
              We don&apos;t sell &ldquo;AI transformation&rdquo;. We connect AI
              to the places where your team loses time, and automate the work
              in between.
            </p>
          </Reveal>

          <div className="grid gap-5 md:grid-cols-2">
            {pillars.map((p, i) => {
              const Icon = p.icon;
              return (
                <Reveal key={p.no} delay={i * 100} variant="scale">
                  <Spotlight className="panel border-gradient h-full p-8 md:p-10">
                    <div className="mb-8 flex items-center justify-between">
                      <span className="label-caps">{p.no} — Pillar</span>
                      <span className="flex size-12 items-center justify-center rounded-xl border border-primary/25 bg-primary/[0.06] text-primary">
                        <Icon className="h-5 w-5" />
                      </span>
                    </div>
                    <h3 className="text-3xl font-semibold text-foreground">
                      {p.title}
                    </h3>
                    <p className="mt-3 text-foreground/65">{p.lead}</p>
                    <ul className="mt-7 space-y-3">
                      {p.points.map((pt) => (
                        <li
                          key={pt}
                          className="flex items-start gap-3 text-sm text-foreground/75"
                        >
                          <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                          {pt}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-8 border-t border-border/70 pt-5 font-mono text-xs text-foreground/45">
                      {p.examples}
                    </p>
                  </Spotlight>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================ APPROACH ============================ */}
      <section id="approach" className="scroll-mt-24 border-t border-border/60 py-24">
        <div className="section-shell">
          <div className="mb-14 grid gap-6 md:grid-cols-2 md:items-end">
            <Reveal>
              <p className="eyebrow mb-4">Approach</p>
              <h2 className="text-balance text-4xl text-foreground md:text-5xl">
                From idea to production in three steps.
              </h2>
            </Reveal>
            <Reveal delay={100}>
              <p className="body-light max-w-md md:justify-self-end">
                Small, low-risk steps. You see results on your own data before
                you commit to the next one.
              </p>
            </Reveal>
          </div>

          <div className="relative grid gap-5 md:grid-cols-3">
            <div className="pointer-events-none absolute left-0 right-0 top-[3.25rem] hidden h-px bg-gradient-to-r from-primary/0 via-primary/50 to-primary/0 md:block" />
            {approach.map((a, i) => (
              <Reveal key={a.step} delay={i * 110}>
                <div className="panel panel-hover relative h-full p-7">
                  <div className="mb-6 flex items-center gap-3">
                    <span className="flex size-10 items-center justify-center rounded-full border border-primary/40 bg-background font-mono text-sm text-primary">
                      {i + 1}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-foreground/45">
                      {a.time}
                    </span>
                  </div>
                  <h3 className="text-2xl font-semibold text-foreground">{a.step}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-foreground/60">
                    {a.text}
                  </p>
                  <p className="mt-6 border-t border-border/70 pt-4 text-sm">
                    <span className="label-caps mr-2">Result</span>
                    <span className="text-foreground/80">{a.result}</span>
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============================ SERVICES ============================ */}
      <section id="services" className="scroll-mt-24 border-t border-border/60 py-24">
        <div className="section-shell">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
            <Reveal className="max-w-2xl">
              <p className="eyebrow mb-4">Services</p>
              <h2 className="text-balance text-4xl text-foreground md:text-5xl">
                What we build for you.
              </h2>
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

          <div className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
            {aiServices.map((s, i) => {
              const Icon = s.icon;
              return (
                <Reveal
                  key={s.id}
                  delay={(i % 3) * 90}
                  className="group flex h-full flex-col bg-card p-7 transition-colors duration-500 hover:bg-[#0a141b] md:p-8"
                >
                  <div className="mb-7 flex items-center justify-between">
                    <span className="flex size-11 items-center justify-center rounded-xl border border-primary/25 bg-primary/[0.06] text-primary">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-display text-3xl font-bold text-foreground/10">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">{s.title}</h3>
                  <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.12em] text-primary/80">
                    {s.stack}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-foreground/65">
                    {s.summary}
                  </p>
                  <div className="mt-5 rounded-lg border border-border/70 bg-background/40 p-4">
                    <p className="label-caps mb-1.5 text-foreground/45">In plain terms</p>
                    <p className="text-sm leading-relaxed text-foreground/75">{s.plain}</p>
                  </div>
                  <Link
                    href={`/services#${s.id}`}
                    className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-medium text-primary"
                  >
                    Learn more
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================ STACK ============================ */}
      <section id="technology" className="scroll-mt-24 border-t border-border/60 py-24">
        <div className="section-shell grid gap-14 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal>
            <p className="eyebrow mb-4">Technology</p>
            <h2 className="text-balance text-4xl text-foreground md:text-5xl">
              Built in layers, so nothing is a black box.
            </h2>
            <p className="body-light mt-5 max-w-md">
              Every system we ship has the same clear architecture. You know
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

          <div className="space-y-3">
            {stackLayers.map((l, i) => {
              const Icon = l.icon;
              return (
                <Reveal key={l.name} delay={i * 80}>
                  <div
                    className="panel panel-hover flex items-center gap-5 p-5 md:p-6"
                    style={{ marginLeft: `${i * 0.75}rem` }}
                  >
                    <span className="font-mono text-xs text-foreground/35">
                      L{i + 1}
                    </span>
                    <span className="flex size-10 flex-shrink-0 items-center justify-center rounded-lg border border-primary/25 bg-primary/[0.06] text-primary">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-foreground">{l.name}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-foreground/60">
                        {l.detail}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================ USE CASES ============================ */}
      <section id="use-cases" className="scroll-mt-24 border-t border-border/60 py-24">
        <div className="section-shell">
          <Reveal className="mb-12 max-w-2xl">
            <p className="eyebrow mb-4">Use cases</p>
            <h2 className="text-balance text-4xl text-foreground md:text-5xl">
              Where AI pays for itself first.
            </h2>
            <p className="body-light mt-5">
              The most common problems we solve. Open one to see what we build
              and what changes for your team.
            </p>
          </Reveal>
          <Reveal>
            <UseCases items={useCases} />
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
            <p className="eyebrow mb-6">Who builds it</p>
            <blockquote className="font-display text-2xl font-medium leading-snug text-foreground md:text-4xl md:leading-[1.2]">
              &ldquo;Most AI projects fail between the demo and production. That
              gap is{" "}
              <span className="text-gradient">exactly where we work.</span>&rdquo;
            </blockquote>
            <div className="mt-8 space-y-4 text-base leading-relaxed text-foreground/65">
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

      {/* ============================ HOW WE WORK ============================ */}
      <section id="process" className="scroll-mt-24 border-t border-border/60 py-24">
        <div className="section-shell">
          <Reveal className="mb-14 max-w-2xl">
            <p className="eyebrow mb-4">How we work</p>
            <h2 className="text-balance text-4xl text-foreground md:text-5xl">
              Transparent from the first call.
            </h2>
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {workPrinciples.map((w, i) => (
              <Reveal key={w.title} delay={i * 80}>
                <div className="h-full border-l border-primary/40 pl-5">
                  <p className="label-caps mb-3">{w.label}</p>
                  <h3 className="text-lg font-semibold text-foreground">{w.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/60">
                    {w.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-14">
            <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-4">
              {cycle.map((c, i) => (
                <div
                  key={c}
                  className="flex items-center justify-between bg-card/80 px-6 py-5"
                >
                  <span className="font-display text-lg font-semibold text-foreground">
                    {c}
                  </span>
                  <span className="font-mono text-xs text-primary">
                    {i < cycle.length - 1 ? "→" : "↺"}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============================ OWNERSHIP ============================ */}
      <section className="border-t border-border/60 py-24">
        <div className="section-shell">
          <Reveal className="mb-12 max-w-2xl">
            <p className="eyebrow mb-4">Ownership</p>
            <h2 className="text-balance text-4xl text-foreground md:text-5xl">
              Everything we build belongs to you.
            </h2>
          </Reveal>
          <div className="divide-y divide-border/70 border-y border-border/70">
            {ownership.map((o, i) => (
              <Reveal key={o.label} delay={i * 80}>
                <div className="grid gap-3 py-7 md:grid-cols-[12rem_1fr_1fr] md:gap-8">
                  <p className="label-caps pt-1">{o.label}</p>
                  <h3 className="text-xl font-semibold text-foreground">{o.title}</h3>
                  <p className="text-sm leading-relaxed text-foreground/60">{o.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <p className="mt-10 max-w-2xl font-display text-xl italic text-foreground/70">
              No black-box platform, no per-seat licence, no hostage situation.
              Just software you own and understand.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ============================ ENGAGEMENTS ============================ */}
      <section id="engagements" className="scroll-mt-24 border-t border-border/60 py-24">
        <div className="section-shell">
          <Reveal className="mb-14 max-w-2xl">
            <p className="eyebrow mb-4">Engagements</p>
            <h2 className="text-balance text-4xl text-foreground md:text-5xl">
              Two simple ways to work together.
            </h2>
          </Reveal>
          <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
            {engagements.map((e, i) => (
              <Reveal key={e.name} delay={i * 100} variant="scale">
                <div
                  className={
                    e.highlight
                      ? "border-gradient relative h-full overflow-hidden rounded-2xl bg-card p-8 md:p-10"
                      : "panel h-full p-8 md:p-10"
                  }
                >
                  {e.highlight && (
                    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(30rem_20rem_at_90%_-10%,rgba(34,224,242,0.14),transparent_70%)]" />
                  )}
                  <div className="relative">
                    <div className="flex items-center justify-between">
                      <h3 className="text-2xl font-semibold text-foreground">{e.name}</h3>
                      <span
                        className={
                          e.highlight
                            ? "rounded-full bg-primary px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-primary-foreground"
                            : "chip"
                        }
                      >
                        {e.tag}
                      </span>
                    </div>
                    <p className="mt-6 font-display text-4xl font-semibold text-gradient">
                      {e.price}
                    </p>
                    <p className="mt-2 text-sm text-foreground/55">{e.note}</p>
                    <ul className="mt-8 space-y-3">
                      {e.features.map((f) => (
                        <li key={f} className="flex items-start gap-3 text-sm text-foreground/75">
                          <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                          {f}
                        </li>
                      ))}
                    </ul>
                    <Button
                      asChild
                      size="lg"
                      variant={e.highlight ? "default" : "outline"}
                      className="mt-9 w-full sm:w-auto"
                    >
                      <Link href="/contact">
                        {e.cta}
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 text-xs text-foreground/45">
            Every project starts with a free 30-minute call and a written,
            fixed-price proposal. Model and hosting costs are billed directly by
            the providers to your accounts.
          </p>
        </div>
      </section>

      {/* ============================ FAQ ============================ */}
      <section id="faq" className="scroll-mt-24 border-t border-border/60 py-24">
        <div className="section-shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <p className="eyebrow mb-4">FAQ</p>
            <h2 className="text-balance text-4xl text-foreground md:text-5xl">
              Questions we hear every week.
            </h2>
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
                  <AccordionContent className="pb-6 text-base leading-relaxed text-foreground/65">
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
        <Reveal variant="scale">
          <div className="border-gradient relative grid overflow-hidden rounded-2xl bg-card/60 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(40rem_30rem_at_0%_-20%,rgba(34,224,242,0.16),transparent_70%)]" />
            <div className="relative p-8 md:p-12">
              <p className="eyebrow mb-5">Let&apos;s talk</p>
              <h2 className="text-balance text-4xl text-foreground md:text-5xl">
                Find out where AI saves you the most time.
              </h2>
              <p className="mt-5 max-w-lg text-lg text-foreground/65">
                Book a free 30-minute call. We&apos;ll look at your workflows
                together and tell you honestly what&apos;s worth automating, and
                what isn&apos;t.
              </p>
              <Button asChild size="lg" className="mt-9">
                <Link href="/contact">
                  Book a free call
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
            <div className="relative space-y-4 border-t border-border/70 p-8 md:p-12 lg:border-l lg:border-t-0">
              <div className="flex items-center justify-between gap-4 rounded-xl border border-border/70 bg-background/50 p-5">
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-primary" />
                  <div>
                    <p className="label-caps text-foreground/45">Email</p>
                    <a
                      href="mailto:projects@ap13.dev"
                      className="mt-1 block text-base font-medium text-foreground hover:text-primary"
                    >
                      projects@ap13.dev
                    </a>
                  </div>
                </div>
                <CopyButton value="projects@ap13.dev" label="email address" />
              </div>
              <div className="flex items-center gap-3 rounded-xl border border-border/70 bg-background/50 p-5">
                <MapPin className="h-4 w-4 text-primary" />
                <div>
                  <p className="label-caps text-foreground/45">Studio</p>
                  <p className="mt-1 text-base font-medium text-foreground">
                    Split, Croatia · working worldwide
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 pt-2">
                {trustPoints.map((t) => {
                  const Icon = t.icon;
                  return (
                    <div key={t.title} className="flex items-center gap-2 text-sm text-foreground/65">
                      <Icon className="h-4 w-4 flex-shrink-0 text-primary" />
                      {t.title}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
