import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Reveal } from "@/components/reveal";
import { SplitText } from "@/components/motion/split-text";
import { RunDemo } from "@/components/run-demo";
import { SectionHead } from "@/components/section-head";
import { UseCaseLedger } from "@/components/use-case-ledger";
import { CaseDiagram } from "@/components/case-diagram";
import { PilotRuler } from "@/components/pilot-ruler";
import { CostCalculator } from "@/components/cost-calculator";
import { MarkScene } from "@/components/mark-scene";
import { LeadForm } from "@/components/lead-form";
import {
  approvers,
  caseFile,
  facts,
  homeFaqs,
  pilotSteps,
  terms,
  useCases,
  workingRules,
} from "@/lib/ai-content";
import { BOOKING_EXTERNAL, BOOKING_URL, PILOT_PRICE } from "@/lib/site";

const bookingProps = BOOKING_EXTERNAL ? { target: "_blank", rel: "noopener noreferrer" } : {};

function BookButton({ children, size = "lg" as const }: { children: React.ReactNode; size?: "lg" | "default" }) {
  return (
    <Button asChild size={size}>
      <Link href={BOOKING_URL} {...bookingProps}>
        {children}
        <ArrowRight className="size-4" />
      </Link>
    </Button>
  );
}

export default function HomePage() {
  return (
    <div className="overflow-x-clip">
      {/* 01 · HERO ------------------------------------------------------ */}
      <section className="section-shell pb-16 pt-24 md:pt-28 lg:pb-24">
        <div className="entry-head rule-top anim-fade">
          <span>
            <b>AP13</b> · AI integrations &amp; automation
          </span>
          <span className="hidden sm:block">Split, Croatia · working with EU &amp; US teams</span>
        </div>

        <div className="mt-8 grid items-start gap-12 lg:mt-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
          <div>
            <h1 className="text-[clamp(3rem,6.4vw,6.75rem)]">
              <SplitText
                as="span"
                immediate
                stagger={55}
                className="block max-w-[10.5ch]"
                segments={["AI that does the work."]}
              />
              <span className="mt-[0.06em] block anim-rise [animation-delay:0.45s]">
                <span className="mark mark-load">You approve it.</span>
              </span>
            </h1>

            <p className="anim-rise mt-8 max-w-[36rem] text-[clamp(1.1rem,1.6vw,1.35rem)] leading-[1.5] [animation-delay:0.6s]">
              I&apos;m Luka, a senior engineer who connects AI to the tools your team already uses:
              inbox, CRM, documents, your own app. You get a working system in production, not a demo.
            </p>

            <div className="anim-rise mt-9 flex flex-col gap-5 sm:flex-row sm:items-center [animation-delay:0.75s]">
              <BookButton>Book a 30-minute call</BookButton>
              <Link
                href="#pilot"
                className="inline-flex min-h-11 items-center gap-1.5 text-[15px] font-semibold underline decoration-1 underline-offset-[5px] hover:decoration-2"
              >
                See the 2-week pilot <ArrowRight className="size-4" />
              </Link>
            </div>
            <p className="anim-fade mt-5 font-mono text-[12px] uppercase tracking-[0.06em] text-muted-foreground [animation-delay:0.9s]">
              Free · no pitch deck · you talk to the person who builds it
            </p>
          </div>

          <div className="anim-rise [animation-delay:0.35s] lg:pt-2">
            <p className="mb-3 font-mono text-[12px] uppercase tracking-[0.08em] text-muted-foreground">
              ↓ Run it yourself: pick an input
            </p>
            <RunDemo />
          </div>
        </div>
      </section>

      {/* 02 · FACT STRIP ----------------------------------------------- */}
      <section className="section-shell">
        <div className="grid border-y border-strong sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((f, i) => (
            <div
              key={f.label}
              className="border-border px-1 py-6 max-lg:[&:nth-child(n+3)]:border-t sm:px-6 sm:odd:pl-0 lg:border-l lg:first:border-l-0 lg:first:pl-0 max-sm:[&:not(:first-child)]:border-t"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-primary">
                {String(i + 1).padStart(2, "0")} · {f.label}
              </p>
              <p className="mt-2 text-[15px] leading-snug">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 03 · PROBLEM -------------------------------------------------- */}
      <section className="section-shell py-24 md:py-36">
        <SectionHead no="01" label="The gap" note="Why most AI projects stall" />
        <MarkScene>
          <p className="display mt-10 max-w-[68rem] text-[clamp(2rem,4.6vw,4.4rem)]">
            Your team already has the tools. What it lacks is <span className="mark">time</span>. Most AI
            projects stall between an impressive demo and something people{" "}
            <span className="mark">use every day</span>. That gap is the only thing I work on.
          </p>
        </MarkScene>
      </section>

      {/* 04 · WHAT I BUILD -------------------------------------------- */}
      <section id="use-cases" className="section-shell scroll-mt-20 pb-24 md:pb-32">
        <SectionHead no="02" label="What I build" note="Tap a row for the details" />
        <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <SplitText
            className="max-w-[16ch] text-[clamp(2.4rem,5.2vw,4.75rem)]"
            segments={["Six jobs AI can take off your team this quarter."]}
          />
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 pb-2 text-[15px] font-semibold underline underline-offset-4"
          >
            All services in detail <ArrowUpRight className="size-4" />
          </Link>
        </div>
        <div className="mt-12">
          <UseCaseLedger items={useCases} approvers={approvers} />
        </div>
      </section>

      {/* 05 · CASE FILE (dark) ---------------------------------------- */}
      <section id="work" className="theme-dark scroll-mt-16 py-24 md:py-32">
        <div className="section-shell">
          <SectionHead no="03" label="Case file" note="Current project" />
          <div className="mt-10 grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div>
              <SplitText className="text-[clamp(2.4rem,5.2vw,4.75rem)]" segments={[caseFile.title]} />
              <dl className="mt-10 border-t border-strong">
                {caseFile.meta.map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[7rem_1fr] gap-4 border-b border-border py-3 text-[15px]">
                    <dt className="font-mono text-[12px] uppercase tracking-[0.08em] text-muted-foreground">{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-10 grid gap-8 sm:grid-cols-3 sm:gap-6">
                {caseFile.blocks.map((b) => (
                  <div key={b.label}>
                    <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-primary">{b.label}</p>
                    <p className="mt-2 text-[15px] leading-relaxed">{b.text}</p>
                  </div>
                ))}
              </div>
              <Link
                href="/projects"
                className="mt-10 inline-flex items-center gap-1.5 text-[15px] font-semibold underline underline-offset-4"
              >
                More work <ArrowUpRight className="size-4" />
              </Link>
            </div>
            <Reveal>
              <CaseDiagram />
            </Reveal>
          </div>
        </div>
      </section>

      {/* 06 · PILOT --------------------------------------------------- */}
      <section id="pilot" className="section-shell scroll-mt-16 py-24 md:py-36">
        <SectionHead no="04" label="The 2-week pilot" note="The low-risk first step" />
        <div className="mt-10 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <SplitText
            className="max-w-[14ch] text-[clamp(2.4rem,5.2vw,4.75rem)]"
            segments={["Start with two weeks, not a six-month project."]}
          />
          <p className="max-w-[34rem] text-[clamp(1.05rem,1.4vw,1.2rem)] leading-relaxed">
            One workflow, your real data, a working prototype, and a number that says how well it
            performs. If the number isn&apos;t good enough, you stop there and keep everything.
          </p>
        </div>

        <div className="mt-14">
          <PilotRuler steps={pilotSteps} />
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.4fr_0.6fr] lg:items-end">
          <div className="border-t border-strong">
            {[
              ["Pilot", "2 weeks", PILOT_PRICE ? `from ${PILOT_PRICE}` : "Fixed price, quoted on the call"],
              ["Production build", "4–8 weeks", "Fixed price, quoted after the pilot"],
              ["Ongoing", "Monthly", "Reserved hours for improvements and monitoring"],
            ].map(([name, time, price], i) => (
              <div
                key={name}
                className={`grid grid-cols-[1fr_auto] gap-x-6 gap-y-1 border-b border-border py-5 sm:grid-cols-[1.2fr_0.6fr_1.6fr] sm:items-baseline ${i === 0 ? "bg-marker/0" : ""}`}
              >
                <span className="font-display text-2xl font-semibold tracking-[-0.02em]">
                  {i === 0 ? <span className="mark mark-static">{name}</span> : name}
                </span>
                <span className="font-mono text-[13px] uppercase tracking-[0.06em] text-muted-foreground sm:order-none">
                  {time}
                </span>
                <span className="col-span-2 text-[15px] sm:col-span-1">{price}</span>
              </div>
            ))}
          </div>
          <div>
            <BookButton>Book the pilot call</BookButton>
            <p className="mt-4 text-[14px] text-muted-foreground">
              30 minutes. We pick the workflow together and I tell you honestly whether AI is a fit.
            </p>
          </div>
        </div>
      </section>

      {/* 07 · CALCULATOR --------------------------------------------- */}
      <section className="section-shell pb-24 md:pb-36">
        <SectionHead no="05" label="Cost of doing it by hand" note="Your numbers, no invented stats" />
        <SplitText
          className="mt-10 max-w-[18ch] text-[clamp(2.4rem,5.2vw,4.75rem)]"
          segments={["What is the manual version costing you?"]}
        />
        <div className="mt-12">
          <CostCalculator />
        </div>
      </section>

      {/* 08 · WHO YOU WORK WITH -------------------------------------- */}
      <section id="founder" className="section-shell pb-24 md:pb-36">
        <SectionHead no="06" label="Who you work with" note="Founder-led, on purpose" />
        <div className="mt-10 grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <Reveal>
            <figure className="border border-strong bg-paper-2 p-3">
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src="/luka-portrait.png"
                  alt="Luka Bartulović, founder of AP13"
                  fill
                  sizes="(min-width: 1024px) 30vw, 90vw"
                  className="object-cover object-top grayscale contrast-[1.1] mix-blend-multiply"
                />
              </div>
              <figcaption className="flex justify-between border-t border-strong pt-3 font-mono text-[11px] uppercase tracking-[0.08em]">
                <span>Luka Bartulović</span>
                <span className="text-muted-foreground">Founder · engineer</span>
              </figcaption>
            </figure>
          </Reveal>
          <div>
            <SplitText
              className="max-w-[18ch] text-[clamp(2.2rem,4.6vw,4.25rem)]"
              segments={["No account managers. You talk to the engineer who writes the code."]}
            />
            <div className="mt-8 grid max-w-3xl gap-5 text-[17px] leading-relaxed sm:grid-cols-2">
              <p>
                I&apos;ve spent six years building production web apps in React, Next.js and TypeScript
                for clients across Europe and the US. Today most of that work is AI: agents, search
                and automation that run inside real products.
              </p>
              <p>
                AP13 is deliberately small. You get one senior person who owns the whole thing, from
                the first workshop to the system running in production, and who answers your
                messages directly.
              </p>
            </div>
            <div className="mt-10 grid border-t border-strong sm:grid-cols-2">
              {workingRules.map((r, i) => (
                <div key={r.title} className="border-b border-border py-5 sm:odd:pr-6 sm:even:border-l sm:even:pl-6">
                  <p className="flex items-center gap-2 font-semibold">
                    <span className="font-mono text-[12px] text-primary">{String(i + 1).padStart(2, "0")}</span>
                    {r.title}
                  </p>
                  <p className="mt-1.5 text-[15px] text-muted-foreground">{r.text}</p>
                </div>
              ))}
            </div>
            <Link
              href="/about"
              className="mt-8 inline-flex items-center gap-1.5 text-[15px] font-semibold underline underline-offset-4"
            >
              More about me <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 09 · TERMS (dark) ------------------------------------------- */}
      <section className="theme-dark py-24 md:py-32">
        <div className="section-shell">
          <SectionHead no="07" label="The terms" note="What you keep" />
          <div className="mt-10 grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div>
              <SplitText
                className="max-w-[12ch] text-[clamp(2.4rem,5.2vw,4.75rem)]"
                segments={["Everything I build belongs to you."]}
              />
              <p className="mt-8 max-w-md text-[17px] leading-relaxed text-muted-foreground">
                No black-box platform, no per-seat licence, no hostage situation.
              </p>
            </div>
            <ul className="border-t border-strong">
              {terms.map((t) => (
                <li key={t} className="flex items-start gap-4 border-b border-border py-5 text-[17px]">
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center bg-marker text-ink">
                    <Check className="size-4" strokeWidth={3} />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 10 · FAQ ---------------------------------------------------- */}
      <section id="faq" className="section-shell scroll-mt-16 py-24 md:py-32">
        <SectionHead no="08" label="Questions" />
        <div className="mt-10 grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SplitText className="max-w-[10ch] text-[clamp(2.4rem,5.2vw,4.75rem)]" segments={["Before you book."]} />
          <Accordion type="single" collapsible className="border-t border-strong">
            {homeFaqs.map((f, i) => (
              <AccordionItem key={f.q} value={`f${i}`} className="border-b border-border">
                <AccordionTrigger className="py-5 text-left text-[18px] font-semibold hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="pb-6 text-[16px] leading-relaxed">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* FINAL CTA (marker band) ------------------------------------- */}
      <section id="contact" className="scroll-mt-16 border-y border-ink bg-marker text-ink">
        <div className="section-shell grid gap-12 py-20 md:py-28 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <p className="font-mono text-[12px] uppercase tracking-[0.08em]">
              <b>09</b> / Start here
            </p>
            <h2 className="mt-6 text-[clamp(2.8rem,6.6vw,6.25rem)] text-ink">
              Tell me what eats your team&apos;s week.
            </h2>
            <p className="mt-6 max-w-lg text-[17px] leading-relaxed">
              Write two sentences about the task. I&apos;ll reply within one business day with whether
              AI is a fit and what a pilot would look like.
            </p>
            <div className="mt-8 [&_.btn-hard]:bg-ink [&_.btn-hard]:text-paper [&_.btn-hard]:shadow-[4px_4px_0_var(--paper)] [&_.btn-hard:hover]:shadow-none">
              <BookButton>Or book a 30-minute call</BookButton>
            </div>
          </div>
          <div className="border border-ink bg-paper p-5 shadow-[8px_8px_0_var(--ink)] sm:p-7 [--strong:var(--ink)]">
            <LeadForm compact />
          </div>
        </div>
      </section>
    </div>
  );
}
