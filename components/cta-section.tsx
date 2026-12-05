import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import { BOOKING_EXTERNAL, BOOKING_URL } from "@/lib/site";

type CtaSectionProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  primaryLabel?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
};

/** Closing call to action: one dark panel, booking first. */
export function CtaSection({
  eyebrow = "Next step",
  title,
  description,
  primaryLabel = "Book a free 30-minute call",
  secondaryLabel,
  secondaryHref,
}: CtaSectionProps) {
  return (
    <section className="shell section-tight pb-24">
      <Reveal>
        <div className="theme-dark panel-dark px-6 py-14 text-center sm:px-12 md:py-20">
          <div aria-hidden="true" className="dot-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(60%_70%_at_50%_0%,#000,transparent)]" />
          <div className="relative">
            <p className="kicker">{eyebrow}</p>
            <h2 className="h-section mx-auto mt-5 max-w-3xl">{title}</h2>
            {description && <p className="lead mx-auto mt-5 max-w-xl">{description}</p>}
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <Link href={BOOKING_URL} {...(BOOKING_EXTERNAL ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                  {primaryLabel}
                  <ArrowRight />
                </Link>
              </Button>
              {secondaryLabel && secondaryHref && (
                <Button asChild size="lg" variant="outline" className="w-full sm:w-auto">
                  <Link href={secondaryHref}>{secondaryLabel}</Link>
                </Button>
              )}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
