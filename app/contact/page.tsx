import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { LeadForm } from "@/components/lead-form";
import { Button } from "@/components/ui/button";
import { BOOKING_EXTERNAL, BOOKING_URL, EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell AP13 which task eats your team's week. A reply within one business day.",
};

const next = [
  { title: "I read it myself", text: "No sales team. Your message lands in my inbox." },
  { title: "You get a straight answer", text: "Within one business day: whether AI fits, and what I'd automate first." },
  { title: "We scope a pilot", text: "If it makes sense: two weeks, one workflow, a fixed price.", human: true },
];

export default function ContactPage() {
  return (
    <>
      <PageHero title="Tell me what you want to automate." description="Two sentences about the task is enough." />

      <section className="shell grid gap-x-16 gap-y-12 pb-24 pt-14 lg:grid-cols-12">
        <div className="panel p-6 sm:p-10 lg:col-span-7">
          <h2 className="sr-only">Your message</h2>
          <LeadForm />
        </div>

        <aside className="lg:col-span-5">
          <h2 className="t-h3">What happens next</h2>
          <ol className="mt-6">
            {next.map((n, i) => (
              <li key={n.title} className="relative grid grid-cols-[1.5rem_1fr] gap-x-4 pb-7 last:pb-0">
                {i < next.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-[calc(0.75rem-3px)] top-3 w-[6px]"
                    style={{ background: next[i + 1].human ? "var(--human)" : "var(--line)" }}
                  />
                )}
                <span
                  aria-hidden="true"
                  className="relative z-10 size-6 rounded-full border-[5px] bg-background"
                  style={{ borderColor: n.human ? "var(--human)" : "var(--line)" }}
                />
                <div>
                  <p className="font-semibold">{n.title}</p>
                  <p className="t-body mt-0.5">{n.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-10 space-y-2 border-t border-rule pt-6 text-[0.9375rem]">
            <p>
              Email{" "}
              <a href={`mailto:${EMAIL}`} className="link">
                {EMAIL}
              </a>
            </p>
            <p>
              <a href="https://www.linkedin.com/company/ap13-dev" target="_blank" rel="noopener noreferrer" className="link">
                AP13 on LinkedIn
              </a>
            </p>
          </div>

          {BOOKING_EXTERNAL && (
            <Button asChild size="lg" className="mt-8">
              <Link href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                Book a 30-minute call
              </Link>
            </Button>
          )}
        </aside>
      </section>
    </>
  );
}
