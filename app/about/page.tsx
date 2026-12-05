import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin, Sparkles } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { SectionHeader } from "@/components/section-header";
import { CtaSection } from "@/components/cta-section";

export const metadata: Metadata = {
  title: "About",
  description:
    "AP13 is Luka Bartulović, a senior full-stack engineer in Split, Croatia, building AI integrations and automation for EU and US teams.",
};

const facts = [
  { k: "Based in", v: "Split, Croatia · CET" },
  { k: "Works with", v: "EU & US teams, remote" },
  { k: "Experience", v: "6+ years in production" },
  { k: "Pricing", v: "Fixed price, written scope" },
];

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
              <h2 className="h-section">The engineer behind AP13.</h2>
              <div className="mt-6 max-w-2xl space-y-5 text-[1.0625rem] leading-relaxed text-muted-foreground">
                <p>
                  I&apos;m Luka Bartulović, a senior full-stack engineer. For 6+
                  years I&apos;ve shipped production web and mobile software for
                  clients across Europe and the US, including leading front-end
                  on high-traffic international platforms.
                </p>
                <p>
                  Since 2025 AP13 has focused on one thing: putting AI to work
                  inside real businesses. I do the whole job myself: map the
                  workflow, design the system, write the code, measure it and
                  hand it over.
                </p>
              </div>
            </Reveal>

            <Reveal className="mt-8">
              <div className="card card-hover flex items-start gap-4 p-5 sm:p-6">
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

            <Reveal group as="dl" className="card mt-8 grid grid-cols-2 gap-px overflow-hidden bg-[var(--line)] md:grid-cols-4">
              {facts.map((f) => (
                <div key={f.k} className="bg-card p-5">
                  <dt className="label">{f.k}</dt>
                  <dd className="mt-2 font-display text-[1.0625rem] font-semibold leading-snug tracking-tight">{f.v}</dd>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* Why solo */}
      <section className="section border-t border-line bg-card">
        <div className="shell grid gap-x-16 gap-y-8 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeader className="!mb-0" kicker="Why solo" title="Small on purpose." />
          <Reveal group className="space-y-5 text-[1.0625rem] leading-relaxed text-muted-foreground">
            <p>
              AP13 is one person by design. The engineer you meet on the first
              call is the one who writes the code and answers your messages, so
              nothing gets lost between a salesperson, a project manager and a
              developer.
            </p>
            <p className="text-foreground">
              The fair question is what happens if I&apos;m unavailable.
              That&apos;s why everything is built in your repository and your
              accounts, documented, and handed over to your team at the end.
            </p>
          </Reveal>
        </div>
      </section>

      <CtaSection
        title="Tell me which task eats your team's week."
        description="A free 30-minute call. If AI fits, you'll know what a 2-week pilot would cover and cost."
        secondaryLabel="See the pilot"
        secondaryHref="/#pilot"
      />
    </>
  );
}
