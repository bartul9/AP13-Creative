import type { Metadata } from "next";
import { aiServices } from "@/lib/ai-content";
import { PageHero } from "@/components/page-hero";
import { CtaSection } from "@/components/cta-section";

export const metadata: Metadata = {
  title: "Services",
  description:
    "AI integrations, AI agents and workflow automation, knowledge assistants (RAG), chat and voice assistants, and AI-native web and mobile apps from AP13.",
};

const existingSystems = [
  { title: "AI security review", text: "An audit for prompt injection, data leakage, access control and unsafe tool use." },
  { title: "Cost and speed tuning", text: "Caching, model routing and prompt tuning that cut latency and the monthly model bill." },
  { title: "Data groundwork", text: "Clean APIs, databases and pipelines, the part every reliable AI system depends on." },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="AI integrations and automation, built for production."
        description="Six services, from a first audit to agents running in production. Each one lists what's included and what a good first pilot looks like."
      >
        <nav aria-label="Services on this page" className="mt-2 flex flex-wrap gap-2">
          {aiServices.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="inline-flex min-h-10 items-center gap-2 rounded-full border border-input px-4 text-sm font-semibold transition-colors hover:border-foreground"
            >
              <span className="station size-2.5 border-[2.5px]" aria-hidden="true" />
              {s.title}
            </a>
          ))}
        </nav>
      </PageHero>

      <div className="shell">
        {aiServices.map((service) => (
          <article key={service.id} id={service.id} className="grid scroll-mt-20 gap-x-16 gap-y-8 border-b border-rule py-16 md:py-20 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="t-h2">{service.title}</h2>
              <p className="t-lead mt-5">{service.summary}</p>
              <div className="mt-8 rounded border border-[var(--line)] bg-[var(--line-soft)] p-5">
                <p className="flex items-center gap-2.5 font-semibold text-primary">
                  <span className="station station-fill size-3 border-[3px]" aria-hidden="true" />
                  {service.pilotLabel ?? "A good first pilot"}
                </p>
                <p className="mt-2">{service.pilot}</p>
              </div>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <h3 className="text-[0.9375rem] font-semibold">What&apos;s included</h3>
              <ul className="mt-3 border-b border-rule">
                {service.deliverables.map((d) => (
                  <li key={d} className="flex items-center gap-3 border-t border-rule py-3.5">
                    <span className="station size-3 border-[3px]" aria-hidden="true" />
                    {d}
                  </li>
                ))}
              </ul>
              <p className="t-small mt-5">Built with {service.stack.split(" · ").join(", ")}.</p>
            </div>
          </article>
        ))}
      </div>

      <section className="section">
        <div className="shell">
          <h2 className="t-h2 max-w-2xl">Already running AI? Three things I fix in existing systems.</h2>
          <div className="mt-12 grid gap-x-12 gap-y-8 md:grid-cols-3">
            {existingSystems.map((f) => (
              <div key={f.title} className="border-t-2 border-foreground pt-5">
                <h3 className="t-h3">{f.title}</h3>
                <p className="t-body mt-3">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaSection
        title="Not sure where AI fits yet?"
        description="Book a free 30-minute call. We map your workflows and pick the one to automate first."
        secondaryLabel="See the 2-week pilot"
        secondaryHref="/#pilot"
      />
    </>
  );
}
