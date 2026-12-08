import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Lock, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import { SectionHeader } from "@/components/section-header";
import { SoftwareMini } from "@/components/software-mini";
import { SoftwareVisual } from "@/components/software-visual";
import { LeadForm } from "@/components/lead-form";
import { LocalTime } from "@/components/local-time";
import { Words } from "@/components/words";
import { BOOKING_EXTERNAL, BOOKING_URL } from "@/lib/site";
import { buildSteps, builtPlatforms, experienceFacts, ownership, solutions } from "@/lib/software-content";

export const metadata: Metadata = {
  title: "Software development",
  description:
    "Custom software, platforms, websites, web apps and mobile apps, designed and built by AP13. Fixed price, weekly demos, your code and accounts.",
  alternates: { canonical: "https://ap13.dev/software" },
  openGraph: {
    url: "https://ap13.dev/software",
    title: "Software development | AP13",
    description: "Custom software, platforms, websites and apps, built by AP13.",
  },
};

const bookingProps = BOOKING_EXTERNAL ? { target: "_blank", rel: "noopener noreferrer" } : {};

export default function SoftwarePage() {
  return (
    <>
      {/* ============================ HERO ============================ */}
      <section className="relative overflow-x-clip">
        <div className="hero-bg" aria-hidden="true">
          <div className="aurora aurora-a" />
          <div className="aurora aurora-b" />
        </div>
        <div className="shell relative grid items-center gap-12 pb-16 pt-32 md:pb-24 md:pt-40 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <p className="intro inline-flex items-center gap-2.5 rounded-full border border-line bg-card/80 py-1.5 pl-3 pr-3.5 text-sm font-medium text-muted-foreground shadow-e1 backdrop-blur">
              <span className="status-dot" />
              Software development
            </p>
            <h1 className="display hero-words mt-6 text-[clamp(2.5rem,5.4vw,4.25rem)]">
              <Words text="We build the whole product," />{" "}
              <span className="w">
                <span className="mark-draw" style={{ ["--wi" as string]: 5 }}>
                  not just the AI.
                </span>
              </span>
            </h1>
            <p className="lead intro mt-6 max-w-xl" style={{ ["--d" as string]: 2 }}>
              Custom software, platforms, websites and apps, designed and shipped by the same
              small team that builds our AI.
            </p>
            <div className="intro mt-8 flex flex-col gap-3 sm:flex-row" style={{ ["--d" as string]: 3 }}>
              <Button asChild size="lg">
                <Link href={BOOKING_URL} {...bookingProps}>
                  Book a free 30-minute call
                  <ArrowRight />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="#start">Tell us what you need</Link>
              </Button>
            </div>
          </div>
          <div className="intro-pop" style={{ ["--d" as string]: 2 }}>
            <SoftwareVisual />
          </div>
        </div>
      </section>

      {/* ============================ WHAT WE BUILD ============================ */}
      <section id="build" className="section section-veil section-beam relative border-t border-line">
        <div className="shell">
          <SectionHeader
            index="01"
            kicker="What we build"
            title="From a company site to a full platform."
            description="Six kinds of builds. Most projects mix two or three."
          />
          <Reveal group className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {solutions.map((s, i) => {
              const Icon = s.icon;
              return (
                <article key={s.id} className="sw-card" style={{ "--wi": i } as CSSProperties}>
                  <div className="sw-cover">
                    <span className="wk-ico">
                      <Icon />
                    </span>
                    <SoftwareMini kind={s.id} i={i} />
                  </div>
                  <div className="px-6 pb-6 pt-5">
                    <h3 className="text-[1.1875rem] font-semibold leading-tight tracking-[-0.02em]">{s.title}</h3>
                    <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground">{s.line}</p>
                  </div>
                </article>
              );
            })}
          </Reveal>
        </div>
      </section>

      {/* ============================ EXPERIENCE ============================ */}
      <section id="experience" className="section">
        <div className="shell">
          <SectionHeader
            index="02"
            kicker="Experience"
            title="Built for clients in Europe and the US."
            description="Most client work is under NDA, so here it is in brief."
          />
          <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
            <Reveal group className="grid grid-cols-2 gap-3 sm:gap-4">
              {experienceFacts.map((f) => {
                const Icon = f.icon;
                return (
                  <div key={f.title} className="card card-hover p-5 sm:p-6">
                    <span className="icon-tile">
                      <Icon className="size-5" strokeWidth={1.75} />
                    </span>
                    <p className="mt-5 text-[1.0625rem] font-semibold tracking-[-0.015em]">{f.title}</p>
                    <p className="mt-1 text-[0.9375rem] text-muted-foreground">{f.text}</p>
                  </div>
                );
              })}
            </Reveal>

            <Reveal>
              <div className="theme-dark panel-dark h-full p-6 sm:p-8">
                <div aria-hidden="true" className="panel-glow" />
                <div className="relative flex items-center justify-between gap-4">
                  <p className="kicker">Platforms we&apos;ve shipped</p>
                  <span className="wk-nda">
                    <Lock /> Under NDA
                  </span>
                </div>
                <ul className="relative mt-6 divide-y divide-line">
                  {builtPlatforms.map((p, i) => (
                    <li key={p.title} className="sx-row" style={{ "--wi": i } as CSSProperties}>
                      <span className="sx-idx">0{i + 1}</span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-primary">{p.tag}</span>
                        <span className="mt-1 block text-[1.125rem] font-semibold tracking-[-0.015em]">{p.title}</span>
                        <span className="mt-1 block text-[0.9375rem] text-muted-foreground">{p.line}</span>
                      </span>
                      <span className="sx-live">
                        <span className="status-dot" /> Live
                      </span>
                    </li>
                  ))}
                </ul>
                <Link href="/#work" className="link-arrow relative mt-6">
                  See selected work <ArrowUpRight />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============================ HOW A BUILD RUNS ============================ */}
      <section id="process" className="section section-veil section-beam relative border-t border-line">
        <div className="shell">
          <SectionHeader
            index="03"
            kicker="How a build runs"
            title="No surprises between the plan and the launch."
          />
          <Reveal group className="sp-steps">
            <span aria-hidden="true" className="sp-rail">
              <i />
            </span>
            {buildSteps.map((s, i) => (
              <div key={s.title} className="sp-step" style={{ "--k": i } as CSSProperties}>
                <span className="sp-num">0{i + 1}</span>
                <p className="mt-5 text-[1.1875rem] font-semibold tracking-[-0.02em]">{s.title}</p>
                <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-muted-foreground">{s.text}</p>
              </div>
            ))}
          </Reveal>
          <Reveal as="ul" className="mt-8 flex flex-wrap gap-x-7 gap-y-3 text-[0.9375rem]">
            {ownership.map((o) => (
              <li key={o} className="flex items-center gap-2.5">
                <span className="check">
                  <Check />
                </span>
                {o}
              </li>
            ))}
          </Reveal>

          <Reveal>
            <Link href="/#services" className="sx-ai mt-14">
              <span className="sx-ai-ico">
                <Sparkles />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-semibold tracking-[-0.01em]">Want AI inside it?</span>
                <span className="block text-[0.9375rem] text-muted-foreground">
                  We add agents and assistants where they save real time. See the AI services.
                </span>
              </span>
              <ArrowUpRight className="size-5 flex-shrink-0 text-primary" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ============================ CONTACT ============================ */}
      <section id="start" className="shell scroll-mt-24 pb-48 pt-8 sm:pb-72">
        <Reveal>
          <div className="theme-dark panel-dark grid lg:grid-cols-[1.05fr_0.95fr]">
            <div aria-hidden="true" className="panel-glow" />
            <div aria-hidden="true" className="dot-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(60%_70%_at_0%_0%,#000,transparent)]" />
            <div className="relative p-7 sm:p-10 lg:p-14">
              <p className="kicker">Start a project</p>
              <h2 className="h-section mt-5">
                <Words text="Tell us what you want to build." />
              </h2>
              <p className="lead mt-5 max-w-lg">
                On a free 30-minute call you get an honest take on scope, time and cost.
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
              <h3 className="h-card mb-6">Or write to us</h3>
              <LeadForm
                compact
                topic="Software development"
                question="What do you want to build?"
                placeholder="e.g. A customer portal where clients book, pay and track their orders."
              />
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
