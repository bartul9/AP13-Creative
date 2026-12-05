import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock, Linkedin, Mail, MapPin } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { LeadForm } from "@/components/lead-form";
import { Button } from "@/components/ui/button";
import { BOOKING_EXTERNAL, BOOKING_URL, EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell AP13 which task eats your team's week. A reply within one business day.",
};

const details = [
  { icon: Mail, k: "Email", v: EMAIL, href: `mailto:${EMAIL}` },
  { icon: Linkedin, k: "LinkedIn", v: "AP13 on LinkedIn", href: "https://www.linkedin.com/company/ap13-dev" },
  { icon: MapPin, k: "Location", v: "Split, Croatia · remote with EU & US teams", href: null },
  { icon: Clock, k: "Response", v: "Within one business day", href: null },
] as const;

const next = [
  ["I read it myself", "No sales team. Your message lands in my inbox."],
  ["You get an honest answer", "Whether AI is a fit, and what I'd automate first."],
  ["We scope a pilot", "If it makes sense: two weeks, one workflow, a fixed price."],
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Tell me what you <span className="text-gradient">want to automate.</span>
          </>
        }
        description="Two sentences about the task is enough. I'll reply within one business day with whether AI is a fit and what a 2-week pilot would look like."
      />

      <section className="shell pb-24 pt-14">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-10">
          <div className="card p-6 sm:p-10">
            <h2 className="h-card mb-7">Project details</h2>
            <LeadForm />
          </div>

          <aside className="space-y-6">
            {BOOKING_EXTERNAL && (
              <div className="theme-dark panel-dark !rounded-[1.25rem] p-7">
                <p className="kicker">Prefer to talk?</p>
                <p className="mt-4 text-[1.0625rem] leading-relaxed">Pick a 30-minute slot directly in my calendar.</p>
                <Button asChild size="lg" className="mt-6 w-full">
                  <Link href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                    Book a 30-minute call <ArrowRight />
                  </Link>
                </Button>
              </div>
            )}

            <dl className="card divide-y divide-line px-6">
              {details.map(({ icon: Icon, k, v, href }) => (
                <div key={k} className="flex items-start gap-4 py-5">
                  <Icon className="mt-0.5 size-5 flex-shrink-0 text-primary" aria-hidden="true" />
                  <div className="min-w-0">
                    <dt className="label">{k}</dt>
                    <dd className="mt-1.5">
                      {href ? (
                        <a
                          href={href}
                          className="link-quiet break-words font-medium"
                          {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        >
                          {v}
                        </a>
                      ) : (
                        v
                      )}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>

            <div className="rounded-[1.25rem] border border-line bg-well p-6">
              <h2 className="label">What happens next</h2>
              <ol className="mt-5 space-y-5">
                {next.map(([t, d], i) => (
                  <li key={t} className="flex gap-4">
                    <span className="flex size-7 flex-shrink-0 items-center justify-center rounded-full bg-accent font-mono text-xs font-semibold text-primary">{i + 1}</span>
                    <div>
                      <p className="font-semibold">{t}</p>
                      <p className="mt-0.5 text-[0.9375rem] text-muted-foreground">{d}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
