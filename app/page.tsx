import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { RunDemo } from "@/components/run-demo";
import { SecHead } from "@/components/sec-head";
import { UseCases } from "@/components/use-cases";
import { CaseFile } from "@/components/case-file";
import { CostCalculator } from "@/components/cost-calculator";
import { LeadForm } from "@/components/lead-form";
import { BOOKING_EXTERNAL, BOOKING_URL, PILOT_PRICE } from "@/lib/site";
import { aiServices, approvers, homeFaqs as faqs, pilotSteps, safetyPoints, useCases, workingRules } from "@/lib/ai-content";

const bookingProps = BOOKING_EXTERNAL ? { target: "_blank", rel: "noopener noreferrer" } : {};

/** where each pilot phase starts on the 14-day line, and what it hands you */
const pilotStops = [
  { at: 0, get: "A shortlist ranked by effort and impact, and one workflow picked." },
  { at: 3 / 14, get: "A working prototype on your real data, demoed twice a week." },
  { at: 10 / 14, get: "A measured result against the target, and a fixed-price plan." },
];

const fares = [
  {
    name: "Pilot",
    time: "2 weeks",
    price: PILOT_PRICE ? `From ${PILOT_PRICE}` : "Fixed price",
    note: PILOT_PRICE ? "Agreed before I start" : "Quoted on the first call",
    features: ["One workflow, mapped with your team", "Prototype on your real data", "Measured against a target", "You keep everything, even if you stop"],
  },
  {
    name: "Production build",
    time: "4–8 weeks",
    price: "Fixed price",
    note: "Quoted after the pilot",
    features: ["The integration or agent, in production", "Tests, guardrails and monitoring", "Human approval where it matters", "Handover, docs and team training"],
  },
  {
    name: "AI partner",
    time: "Monthly",
    price: "Reserved hours",
    note: "For AI already in production",
    features: ["New automations and model upgrades", "Quality and cost reviews", "Monitoring and priority fixes", "The same direct line to me"],
  },
];

const ownership = [
  { title: "Your repository", text: "Everything lives in your GitHub from the first commit, documented for any future developer." },
  { title: "Your prompts and test sets", text: "The parts that make your AI good are handed over, versioned and explained." },
  { title: "Your accounts", text: "Keys and infrastructure sit in your accounts, so costs are visible and you can switch provider without a rewrite." },
];

export default function HomePage() {
  return (
    <>
      {/* ============================ HERO ============================ */}
      <section className="border-b border-rule">
        <div className="shell grid gap-x-14 gap-y-12 pb-16 pt-14 md:pt-20 lg:grid-cols-12 lg:pb-24">
          <div className="lg:col-span-5 lg:pt-4">
            <h1 className="t-display">I connect AI to the tools your team already uses.</h1>
            <p className="t-lead mt-6">
              Agents that read the email, look up the customer and draft the reply, then stop and ask a person before
              anything important goes out.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link href={BOOKING_URL} {...bookingProps}>
                  Book a free 30-minute call
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="#pilot">How the pilot works</Link>
              </Button>
            </div>
            <p className="t-small mt-6 max-w-sm">
              Luka Bartulović, senior engineer in Split, Croatia. Working with teams in the EU and US.
            </p>
          </div>
          <div className="lg:col-span-7">
            <RunDemo />
          </div>
        </div>
      </section>

      {/* ============================ SERVICES ============================ */}
      <section id="services" className="section">
        <div className="shell">
          <SecHead title="What I build" intro="Six kinds of systems. Each one plugs into the tools you already run." />
          <div className="grid border-b border-rule md:grid-cols-2 md:gap-x-12">
            {aiServices.map((s) => (
              <Link key={s.id} href={`/services#${s.id}`} className="row group flex gap-4 px-1 py-6 sm:px-3">
                <span className="station mt-1.5" aria-hidden="true" />
                <span className="min-w-0 flex-1">
                  <span className="t-h3 block font-display font-semibold [font-stretch:112%]">{s.title}</span>
                  <span className="t-body mt-2 block">{s.plain}</span>
                </span>
                <ArrowRight className="go mt-1.5 size-5 flex-shrink-0 text-muted-foreground group-hover:text-foreground" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ============================ PILOT ============================ */}
      <section id="pilot" className="section border-t border-rule bg-surface">
        <div className="shell">
          <SecHead
            title="Start with two weeks, not a six-month project."
            intro="One workflow, your real data, a working prototype and a number that says how well it performs. If it isn't good enough, you stop there and keep everything."
          />

          {/* the 14-day line */}
          <div className="relative">
            <div aria-hidden="true" className="relative mb-6 hidden h-6 md:block">
              <span className="absolute inset-x-0 top-1/2 h-2 -translate-y-1/2 rounded-full bg-line" />
              <span className="absolute right-0 top-1/2 h-2 w-[4%] -translate-y-1/2 rounded-full bg-human" />
              {pilotStops.map((p, i) => (
                <span key={i} className="station absolute top-0 size-6 border-[5px]" style={{ left: `calc(${p.at * 100}% - ${p.at === 0 ? 0 : 12}px)` }} />
              ))}
              <span className="station station-human absolute right-0 top-0 size-6 border-[5px]" />
            </div>
            <ol className="grid gap-x-10 gap-y-8 md:grid-cols-[3fr_7fr_4fr]">
              {pilotSteps.map((s, i) => (
                <li key={s.title} className="border-t border-rule pt-4 md:border-0 md:pt-0">
                  <p className="t-data flex items-center gap-2 text-muted-foreground">
                    <span className="station size-3 border-[3px] md:hidden" aria-hidden="true" />
                    {s.days}
                  </p>
                  <h3 className="t-h3 mt-1">{s.title}</h3>
                  <p className="t-body mt-2 max-w-sm">{s.text}</p>
                  <p className="mt-4 max-w-sm text-[0.9375rem]">
                    <span className="font-semibold">You get: </span>
                    {pilotStops[i].get}
                  </p>
                </li>
              ))}
            </ol>
            <p className="t-small mt-6 hidden items-center gap-2 md:flex">
              <span className="station station-human size-3 border-[3px]" aria-hidden="true" /> Day 14: you decide whether to build it.
            </p>
          </div>

          {/* fares */}
          <div className="mt-16 overflow-x-auto">
            <table className="w-full min-w-[44rem] border-collapse text-left">
              <caption className="sr-only">Ways to work together</caption>
              <thead>
                <tr className="border-b-2 border-foreground">
                  <th scope="col" className="w-[22%] pb-3 font-normal text-muted-foreground">
                    <span className="sr-only">Detail</span>
                  </th>
                  {fares.map((f, i) => (
                    <th key={f.name} scope="col" className="pb-3 pr-6 align-bottom">
                      {i === 0 && <span className="tag mb-2">Start here</span>}
                      <span className="block font-display text-[1.3125rem] font-semibold [font-stretch:112%]">{f.name}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="align-top text-[0.9375rem]">
                <tr className="border-b border-rule">
                  <th scope="row" className="py-4 pr-6 font-medium text-muted-foreground">Length</th>
                  {fares.map((f) => (
                    <td key={f.name} className="t-data py-4 pr-6 text-[0.9375rem] text-foreground">
                      {f.time}
                    </td>
                  ))}
                </tr>
                <tr className="border-b border-rule">
                  <th scope="row" className="py-4 pr-6 font-medium text-muted-foreground">Price</th>
                  {fares.map((f) => (
                    <td key={f.name} className="py-4 pr-6">
                      <span className="block font-semibold">{f.price}</span>
                      <span className="t-small">{f.note}</span>
                    </td>
                  ))}
                </tr>
                <tr className="border-b border-rule">
                  <th scope="row" className="py-4 pr-6 font-medium text-muted-foreground">Includes</th>
                  {fares.map((f) => (
                    <td key={f.name} className="py-4 pr-6">
                      <ul className="ticks space-y-1.5">
                        {f.features.map((x) => (
                          <li key={x}>{x}</li>
                        ))}
                      </ul>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <Button asChild size="lg">
              <Link href={BOOKING_URL} {...bookingProps}>
                Book the pilot call
              </Link>
            </Button>
            <p className="t-small">30 minutes. We pick the one workflow worth piloting.</p>
          </div>
        </div>
      </section>

      {/* ============================ USE CASES ============================ */}
      <section id="use-cases" className="section border-t border-rule">
        <div className="shell">
          <SecHead title="Where AI pays for itself first" intro="Pick one to see the problem, what I build, what changes, and who signs off." />
          <UseCases items={useCases} approvers={approvers} />
        </div>
      </section>

      {/* ============================ CASE FILE ============================ */}
      <section id="work" className="band-ink">
        <div className="shell py-20 md:py-28">
          <CaseFile compact />
        </div>
      </section>

      {/* ============================ SAFETY ============================ */}
      <section id="safety" className="section">
        <div className="shell">
          <SecHead title="Built so nothing is a black box" intro="You know which model answers, which data it sees, and what it is allowed to do." />
          <div className="grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {safetyPoints.map((p) => (
              <div key={p.label} className="border-t-2 border-foreground pt-5">
                <h3 className="t-h3">{p.title}</h3>
                <p className="t-body mt-3">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================ FOUNDER ============================ */}
      <section id="about" className="section border-t border-rule bg-surface">
        <div className="shell grid gap-x-16 gap-y-10 lg:grid-cols-12">
          <figure className="lg:col-span-4">
            <div className="relative aspect-[4/5] w-full max-w-sm overflow-hidden rounded bg-[var(--ink)]">
              <Image src="/luka-portrait.png" alt="Luka Bartulović" fill className="object-cover" sizes="(min-width: 1024px) 22rem, 24rem" />
            </div>
            <figcaption className="t-small mt-3">Luka Bartulović, founder of AP13</figcaption>
          </figure>
          <div className="lg:col-span-8">
            <blockquote className="font-display text-[clamp(1.5rem,2.6vw,2.125rem)] font-medium leading-[1.25] [font-stretch:108%]">
              &ldquo;Most AI projects fail between the demo and production. That gap is where I work.&rdquo;
            </blockquote>
            <p className="t-body mt-6 max-w-2xl text-[1.0625rem]">
              I&apos;m a senior full-stack engineer with 6+ years of shipping production web and mobile software for
              clients across Europe and the US. Today the focus is AI: agents that automate real workflows, assistants
              that answer from company data, and AI features inside products people use every day.
            </p>
            <dl className="mt-10 grid gap-x-10 gap-y-6 sm:grid-cols-2">
              {workingRules.map((r) => (
                <div key={r.title} className="border-t border-rule pt-4">
                  <dt className="font-semibold">{r.title}</dt>
                  <dd className="t-body mt-1">{r.text}</dd>
                </div>
              ))}
            </dl>
            <Link href="/about" className="link mt-8 inline-block">
              More about me and AP13
            </Link>
          </div>
        </div>
      </section>

      {/* ============================ OWNERSHIP ============================ */}
      <section className="section border-t border-rule">
        <div className="shell">
          <SecHead title="Everything I build belongs to you" intro="No platform to rent, no per-seat licence. Software you own and understand." />
          <div className="grid gap-x-12 gap-y-8 md:grid-cols-3">
            {ownership.map((o) => (
              <div key={o.title} className="border-t border-rule pt-5">
                <h3 className="t-h3">{o.title}</h3>
                <p className="t-body mt-3">{o.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================ CALCULATOR ============================ */}
      <section id="estimate" className="section border-t border-rule bg-surface">
        <div className="shell">
          <SecHead title="What is the manual version costing you?" intro="Move the sliders to match one repetitive task in your team." />
          <CostCalculator />
        </div>
      </section>

      {/* ============================ FAQ ============================ */}
      <section id="faq" className="section border-t border-rule">
        <div className="shell grid gap-x-16 gap-y-6 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="t-h2">Questions I hear every week</h2>
            <p className="t-body mt-4">Something else? Ask it on the call.</p>
          </div>
          <Accordion type="single" collapsible defaultValue="faq-0" className="border-b border-rule lg:col-span-8">
            {faqs.map((f, i) => (
              <AccordionItem key={f.q} value={`faq-${i}`} className="border-0 border-t border-rule">
                <AccordionTrigger className="min-h-16 items-center rounded-none py-5 text-[1.125rem] font-semibold hover:no-underline hover:text-primary data-[state=open]:text-primary">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="t-body max-w-2xl pb-6 text-base">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* ============================ CONTACT ============================ */}
      <section id="contact" className="section border-t border-rule bg-surface">
        <div className="shell grid gap-x-16 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="t-h2">Find out where AI saves you the most time.</h2>
            <p className="t-body mt-5 max-w-md text-[1.0625rem]">
              Tell me which task eats your team&apos;s week, or book a free 30-minute call. You&apos;ll leave knowing
              what&apos;s worth automating and what isn&apos;t.
            </p>
            <Button asChild size="lg" className="mt-8">
              <Link href={BOOKING_URL} {...bookingProps}>
                Book a free call
              </Link>
            </Button>
          </div>
          <div className="panel p-6 sm:p-8 lg:col-span-7">
            <h3 className="t-h3 mb-6">Or write to me</h3>
            <LeadForm compact />
          </div>
        </div>
      </section>
    </>
  );
}
