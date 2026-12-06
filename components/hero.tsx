import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HeroDemo } from "@/components/hero-demo";
import { AVAILABILITY, BOOKING_EXTERNAL, BOOKING_URL } from "@/lib/site";
import { toolLogos } from "@/lib/tool-logos";
import { Words } from "@/components/words";



export function Hero() {
  return (
    <section className="relative overflow-x-clip">
      <div className="hero-bg" aria-hidden="true">
        <div className="aurora aurora-a" />
        <div className="aurora aurora-b" />
        <div className="aurora aurora-c" />
      </div>

      <div className="shell relative pb-14 pt-32 md:pb-20 md:pt-40">
        <div className="grid items-center gap-x-14 gap-y-14 lg:grid-cols-[1.1fr_0.9fr] xl:gap-x-24">
          <div>
            <p className="intro inline-flex items-center gap-2.5 rounded-full border border-line bg-card/80 py-1.5 pl-3 pr-3.5 text-sm font-medium text-muted-foreground shadow-e1 backdrop-blur">
              <span className="status-dot" />
              {AVAILABILITY || "AI integrations & automation studio"}
            </p>
            <h1 className="display hero-words mt-6">
              <Words text="AI that works" />{" "}
              <span className="w">
                <span className="mark-draw" style={{ ["--wi" as string]: 3 }}>
                  inside
                </span>
              </span>{" "}
              <Words text="your business." start={4} />
            </h1>
            <p className="lead intro mt-6 max-w-xl" style={{ ["--d" as string]: 2 }}>
              I&apos;m Luka. I build AI agents and integrations that plug into
              your inbox, CRM, documents and apps, do the repetitive work, and
              ask a person before anything important. Shipped to production,
              not just to a demo.
            </p>
            <div className="intro mt-8 flex flex-col gap-3 sm:flex-row" style={{ ["--d" as string]: 3 }}>
              <Button asChild size="lg">
                <Link href={BOOKING_URL} {...(BOOKING_EXTERNAL ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                  Book a free 30-minute call
                  <ArrowRight />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="#pilot">See the 2-week pilot</Link>
              </Button>
            </div>
            <p className="intro mt-5 text-sm text-faint" style={{ ["--d" as string]: 4 }}>
              No pitch deck. I tell you honestly whether AI is a fit.
            </p>
          </div>

          <div className="intro-pop relative mx-auto w-full max-w-[34rem] lg:mx-0 lg:justify-self-end">
            <div aria-hidden="true" className="absolute -inset-x-8 -bottom-10 top-8 rounded-[3rem] bg-[radial-gradient(closest-side,rgba(34,211,234,0.28),transparent)] blur-2xl" />
            <HeroDemo />
          </div>
        </div>

        <div className="intro mt-16 flex flex-col gap-5 border-t border-line pt-8 md:mt-20 md:flex-row md:items-center md:gap-10" style={{ ["--d" as string]: 5 }}>
          <span className="label flex-shrink-0">I build with</span>
          <div className="marquee min-w-0 flex-1">
          <ul className="logo-row marquee-track flex items-center gap-x-12">
            {[...toolLogos, ...toolLogos].map((t, i) => (
              <li key={`${t.name}-${i}`} aria-hidden={i >= toolLogos.length || undefined} className="flex flex-shrink-0 items-center gap-2 text-[0.9375rem] font-medium tracking-[-0.01em]">
                {t.path && (
                  <svg viewBox="0 0 24 24" aria-hidden="true" className="size-[1.125rem] fill-current">
                    <path d={t.path} />
                  </svg>
                )}
                {t.name}
              </li>
            ))}
          </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
