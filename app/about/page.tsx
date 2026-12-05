import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Code2, MapPin, Sparkles, Target, Users, Zap } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { SectionHeader } from "@/components/section-header";
import { JourneyTimeline } from "@/components/journey-timeline";
import { CtaSection } from "@/components/cta-section";

export const metadata: Metadata = {
  title: "About",
  description:
    "AP13 is the AI integration and automation studio of Luka Bartulović, a senior full-stack engineer based in Split, Croatia.",
};

const principles = [
  {
    icon: Target,
    title: "Problem first",
    description: "I start with the business problem, the workflow and the success target before choosing any model or tool.",
  },
  {
    icon: Code2,
    title: "Clean engineering",
    description: "Maintainable architecture, clear contracts and practical technology over unnecessary novelty.",
  },
  {
    icon: Zap,
    title: "Fast delivery",
    description: "Staying small keeps scope clear, communication direct and the build focused, with no layers to slow it down.",
  },
  {
    icon: Users,
    title: "Partner mindset",
    description: "I stay close to your goals, explain trade-offs and treat the outcome as a shared responsibility.",
  },
];

const facts = [
  { k: "Experience", v: "6+ years" },
  { k: "Based in", v: "Split, Croatia" },
  { k: "Model", v: "Remote-first" },
  { k: "Focus", v: "AI · Web · Mobile" },
];

const skills = ["AI agents", "RAG", "Next.js", "React", "TypeScript", "Node.js", "React Native", "Supabase"];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title={
          <>
            One senior engineer, <span className="text-gradient">start to finish.</span>
          </>
        }
        description="AP13 is my studio. You talk to the person who designs the system, writes the code and ships it. No account managers, no hand-offs."
      />

      {/* Founder */}
      <section className="section">
        <div className="shell grid gap-12 lg:grid-cols-[24rem_1fr] lg:items-start lg:gap-16">
          <Reveal>
            <figure className="mx-auto w-full max-w-sm overflow-hidden rounded-[1.25rem] border border-line bg-[#05080f] shadow-e4 lg:mx-0">
              <div className="relative aspect-[5/6] w-full">
                <Image
                  src="/luka-portrait.png"
                  alt="Luka Bartulović, founder of AP13"
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 24rem, 24rem"
                  priority
                />
              </div>
              <figcaption className="theme-dark border-t border-line px-5 py-4">
                <span className="block font-display font-semibold">Luka Bartulović</span>
                <span className="mt-0.5 flex items-center gap-1.5 text-sm text-muted-foreground">
                  <MapPin className="size-3.5 text-primary" /> Split, Croatia
                </span>
              </figcaption>
            </figure>
          </Reveal>

          <div>
            <Reveal group>
              <p className="kicker">Meet the founder</p>
              <h2 className="h-section mt-5">The engineer behind AP13.</h2>
              <div className="mt-6 max-w-2xl space-y-5 text-[1.0625rem] leading-relaxed text-muted-foreground">
                <p>
                  I&apos;m a senior full-stack engineer with 6 years of
                  experience designing and delivering scalable web applications
                  in React, Next.js and TypeScript for clients across Europe
                  and the US.
                </p>
                <p>
                  My focus today is AI-powered product development: custom
                  agents that automate real workflows, and full-stack apps with
                  real-time messaging, analytics and intelligent assistance.
                  Having led front-end work on high-traffic international
                  platforms, I own each project end to end: architecture,
                  interface, engineering and launch.
                </p>
              </div>
              <div className="mt-7 flex flex-wrap gap-2">
                {skills.map((s) => (
                  <span key={s} className="chip">
                    {s}
                  </span>
                ))}
              </div>
            </Reveal>

            <Reveal className="mt-8">
              <div className="card flex items-start gap-4 p-5 sm:p-6">
                <span className="icon-tile">
                  <Sparkles className="size-5" />
                </span>
                <div>
                  <p className="label flex items-center gap-2.5">
                    <span className="status-dot" /> Currently
                  </p>
                  <p className="mt-2 leading-relaxed">
                    Leading front-end for an Austrian real-estate platform in
                    Next.js &amp; TypeScript, with custom AI agents for property
                    search and lead qualification.
                  </p>
                  <Link href="/projects" className="link-arrow mt-3">
                    Read the case file <ArrowUpRight />
                  </Link>
                </div>
              </div>
            </Reveal>

            <Reveal group as="dl" className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-[1.25rem] border border-line bg-[var(--line)] shadow-e1 md:grid-cols-4">
              {facts.map((f) => (
                <div key={f.k} className="bg-card p-5">
                  <dt className="label">{f.k}</dt>
                  <dd className="mt-2 font-display text-lg font-semibold tracking-tight">{f.v}</dd>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="section border-t border-line bg-card">
        <div className="shell grid gap-x-16 gap-y-8 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeader className="!mb-0" kicker="How I work" title="Small on purpose." />
          <Reveal group className="space-y-5 text-[1.0625rem] leading-relaxed text-muted-foreground">
            <p>
              I work remotely from Croatia, helping founders, operators and
              growing teams turn ideas into working software. The focus is
              simple: clear scope, strong interface design, clean code and
              shipping discipline.
            </p>
            <p>
              AP13 is intentionally small. That keeps communication direct,
              quality visible, and every decision close to the person actually
              designing and building the product.
            </p>
            <p className="text-foreground">
              I care about speed, but never at the expense of maintainability.
              The best work is useful on launch day and still understandable
              months later.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Principles */}
      <section className="section border-t border-line">
        <div className="shell">
          <SectionHeader
            kicker="Principles"
            title="How I make decisions."
            description="The same rules guide strategy, design, engineering and launch support on every engagement."
          />
          <Reveal group className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((p) => {
              const Icon = p.icon;
              return (
                <div key={p.title} className="card p-6">
                  <span className="icon-tile">
                    <Icon className="size-5" />
                  </span>
                  <h3 className="h-card mt-5">{p.title}</h3>
                  <p className="copy mt-2.5">{p.description}</p>
                </div>
              );
            })}
          </Reveal>
        </div>
      </section>

      {/* Timeline */}
      <section className="section border-t border-line bg-card">
        <div className="shell">
          <SectionHeader
            kicker="The journey"
            title="The path to AP13."
            description="From first freelance launches to a studio focused on AI."
          />
          <JourneyTimeline />
        </div>
      </section>

      <CtaSection
        eyebrow="Work with me"
        title="Tell me which task eats your team's week."
        description="A free 30-minute call. I tell you honestly whether AI is a fit, and what a 2-week pilot would look like."
        secondaryLabel="View services"
        secondaryHref="/services"
      />
    </>
  );
}
