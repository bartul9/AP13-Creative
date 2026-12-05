import Link from "next/link";
import { Button } from "@/components/ui/button";
import { BOOKING_EXTERNAL, BOOKING_URL } from "@/lib/site";

type CtaSectionProps = {
  title: string;
  description?: string;
  primaryLabel?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
};

/** Closing call to action: the ink band, the route ends at "you". */
export function CtaSection({ title, description, primaryLabel = "Book a free 30-minute call", secondaryLabel, secondaryHref }: CtaSectionProps) {
  return (
    <section className="band-ink">
      <div className="shell grid gap-8 py-20 md:py-24 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <h2 className="t-h2">{title}</h2>
          {description && <p className="t-lead mt-4 max-w-xl">{description}</p>}
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
          <Button asChild size="lg" className="bg-[var(--line)] text-[var(--ink)] hover:bg-white hover:text-[var(--ink)]">
            <Link href={BOOKING_URL} {...(BOOKING_EXTERNAL ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
              {primaryLabel}
            </Link>
          </Button>
          {secondaryLabel && secondaryHref && (
            <Button asChild size="lg" variant="outline">
              <Link href={secondaryHref}>{secondaryLabel}</Link>
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
