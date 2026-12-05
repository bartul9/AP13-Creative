import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BOOKING_EXTERNAL, BOOKING_URL } from "@/lib/site";

type CtaSectionProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
};

export function CtaSection({
  eyebrow = "Next step",
  title,
  description,
  primaryLabel = "Book a 30-minute call",
  primaryHref = BOOKING_URL,
  secondaryLabel,
  secondaryHref,
}: CtaSectionProps) {
  const ext = primaryHref.startsWith("http") && BOOKING_EXTERNAL;
  return (
    <section className="border-y border-ink bg-marker text-ink">
      <div className="section-shell grid gap-10 py-20 md:py-24 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
        <div>
          <p className="font-mono text-[12px] uppercase tracking-[0.08em]">{eyebrow}</p>
          <h2 className="mt-5 max-w-[18ch] text-[clamp(2.4rem,5.4vw,4.75rem)] text-ink">{title}</h2>
          {description && <p className="mt-5 max-w-xl text-[17px] leading-relaxed">{description}</p>}
        </div>
        <div className="flex flex-col gap-4 sm:flex-row lg:flex-col lg:items-start [&_.btn-hard]:bg-ink [&_.btn-hard]:text-paper [&_.btn-hard]:shadow-[4px_4px_0_var(--paper)] [&_.btn-hard:hover]:shadow-none">
          <Button asChild size="lg">
            <Link href={primaryHref} {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
              {primaryLabel}
              <ArrowRight className="size-4" />
            </Link>
          </Button>
          {secondaryLabel && secondaryHref && (
            <Link href={secondaryHref} className="inline-flex min-h-11 items-center gap-1.5 text-[15px] font-semibold underline underline-offset-4">
              {secondaryLabel} <ArrowRight className="size-4" />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
