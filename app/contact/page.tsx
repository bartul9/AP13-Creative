import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { LeadForm } from "@/components/lead-form";
import { Button } from "@/components/ui/button";
import { BOOKING_EXTERNAL, BOOKING_URL, EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell AP13 which task eats your team's week. A reply within one business day.",
};

const details = [
  ["Email", EMAIL, `mailto:${EMAIL}`],
  ["LinkedIn", "AP13", "https://www.linkedin.com/company/ap13-dev"],
  ["Location", "Split, Croatia · remote with EU & US teams", null],
  ["Response", "Within one business day", null],
] as const;

export default function ContactPage() {
  return (
    <div>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Tell me what you <span className="mark mark-load">want to automate.</span>
          </>
        }
        description="Two sentences about the task is enough. I'll reply within one business day with whether AI is a fit and what a 2-week pilot would look like."
      />

      <section className="section-shell pb-24">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div className="border border-strong bg-card p-5 shadow-[8px_8px_0_var(--ink)] sm:p-8">
            <p className="label-caps mb-6">Project inquiry</p>
            <LeadForm />
          </div>

          <div>
            {BOOKING_EXTERNAL && (
              <div className="mb-10 border-b border-strong pb-10">
                <p className="label-caps">Prefer to talk?</p>
                <p className="mt-3 text-[17px]">Pick a 30-minute slot directly in my calendar.</p>
                <Button asChild size="lg" className="mt-6">
                  <Link href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                    Book a 30-minute call <ArrowRight className="size-4" />
                  </Link>
                </Button>
              </div>
            )}
            <dl className="border-t border-strong">
              {details.map(([k, v, href]) => (
                <div key={k} className="grid grid-cols-[7rem_1fr] gap-4 border-b border-border py-4">
                  <dt className="font-mono text-[12px] uppercase tracking-[0.08em] text-muted-foreground">{k}</dt>
                  <dd className="text-[16px]">
                    {href ? (
                      <a
                        href={href}
                        className="link-underline break-all"
                        {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      >
                        {v}
                      </a>
                    ) : (
                      v
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </div>
  );
}
