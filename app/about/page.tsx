import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { CtaSection } from "@/components/cta-section";
import { workingRules } from "@/lib/ai-content";

export const metadata: Metadata = {
  title: "About",
  description:
    "AP13 is Luka Bartulović, a senior full-stack engineer in Split, Croatia, building AI integrations and automation for EU and US teams.",
};

const facts = [
  { k: "Based in", v: "Split, Croatia (CET)" },
  { k: "Works with", v: "EU and US teams, remote" },
  { k: "Experience", v: "6+ years in production" },
  { k: "Pricing", v: "Fixed price, written scope" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="One senior engineer, start to finish."
        description="AP13 is my studio. You talk to the person who designs the system, writes the code and ships it."
      />

      <section className="section">
        <div className="shell grid gap-x-16 gap-y-10 lg:grid-cols-12">
          <figure className="lg:col-span-4">
            <div className="relative aspect-[4/5] w-full max-w-sm overflow-hidden rounded bg-[var(--ink)]">
              <Image src="/luka-portrait.png" alt="Luka Bartulović" fill className="object-cover grayscale contrast-[1.08]" sizes="(min-width: 1024px) 22rem, 24rem" priority />
            </div>
            <figcaption className="t-small mt-3">Luka Bartulović, Split, Croatia</figcaption>
          </figure>

          <div className="lg:col-span-7 lg:col-start-6">
            <h2 className="t-h2">The engineer behind AP13</h2>
            <div className="t-body mt-6 space-y-5 text-[1.0625rem]">
              <p>
                I&apos;m Luka Bartulović, a senior full-stack engineer. For 6+ years I&apos;ve shipped production web and
                mobile software for clients across Europe and the US, including leading front-end on high-traffic
                international platforms.
              </p>
              <p>
                Since 2025 AP13 has focused on one thing: putting AI to work inside real businesses. I do the whole job
                myself: map the workflow, design the system, write the code, measure it and hand it over.
              </p>
            </div>

            <div className="mt-10 border-t-2 border-foreground pt-5">
              <h3 className="t-h3">Right now</h3>
              <p className="t-body mt-2">
                Leading front-end for an Austrian real-estate platform in Next.js and TypeScript, with AI agents for
                property search and lead qualification.
              </p>
              <Link href="/projects" className="link mt-3 inline-block">
                Read the case
              </Link>
            </div>

            <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-6 md:grid-cols-4">
              {facts.map((f) => (
                <div key={f.k} className="border-t border-rule pt-3">
                  <dt className="t-small">{f.k}</dt>
                  <dd className="mt-1 font-semibold leading-snug">{f.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="section border-t border-rule bg-surface">
        <div className="shell grid gap-x-16 gap-y-8 lg:grid-cols-12">
          <h2 className="t-h2 lg:col-span-4">Why one person</h2>
          <div className="t-body space-y-5 text-[1.0625rem] lg:col-span-7 lg:col-start-6">
            <p>
              AP13 is one person by design. The engineer you meet on the first call is the one who writes the code and
              answers your messages, so nothing gets lost between a salesperson, a project manager and a developer.
            </p>
            <p className="text-foreground">
              The fair question is what happens if I&apos;m unavailable. That&apos;s why everything is built in your
              repository and your accounts, documented, and handed over to your team at the end.
            </p>
          </div>
          <dl className="grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
            {workingRules.map((r) => (
              <div key={r.title} className="border-t border-rule pt-4">
                <dt className="font-semibold">{r.title}</dt>
                <dd className="t-body mt-1">{r.text}</dd>
              </div>
            ))}
          </dl>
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
