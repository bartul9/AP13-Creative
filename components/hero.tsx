import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HeroConsole } from "@/components/hero-console";
import { AVAILABILITY, BOOKING_EXTERNAL, BOOKING_URL } from "@/lib/site";
import { toolLogos } from "@/lib/tool-logos";
import { Words } from "@/components/words";



export function Hero() {
  return (
    <section id="top" className="relative overflow-x-clip">
      <div className="hero-bg" aria-hidden="true">
        <div className="aurora aurora-a" />
        <div className="aurora aurora-b" />
        <div className="aurora aurora-c" />
      </div>

      <div className="shell relative pb-14 pt-28 md:pb-20 md:pt-32">
        <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
          <p className="intro inline-flex items-center gap-2.5 rounded-full border border-line bg-card/80 py-1.5 pl-3 pr-3.5 text-sm font-medium text-muted-foreground shadow-e1 backdrop-blur">
            <span className="status-dot" />
            {AVAILABILITY || "AI integrations & automation studio"}
          </p>
          <h1 className="display hero-title hero-words mt-6">
            <Words text="Hand the busywork to AI." />
            <br />
            <Words text="Keep the" start={5} />{" "}
            <span className="w">
              <span className="mark-draw" style={{ ["--wi" as string]: 7 }}>
                final say.
              </span>
            </span>
          </h1>
          <p className="lead intro mx-auto mt-6 max-w-2xl" style={{ ["--d" as string]: 2 }}>
            I&apos;m Luka. I build AI agents that read your emails, PDFs and
            tickets, do the work in your CRM and ERP, then wait for your OK.
            A working pilot in two weeks.
          </p>
          <div className="intro mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row" style={{ ["--d" as string]: 3 }}>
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
          {/* the live agent's input sits here at the top, then docks at the bottom as soon as you scroll */}
          <div className="agent-slot w-full" data-agent-slot aria-hidden="true" />
        </div>

        <div className="intro-pop relative mx-auto mt-12 max-w-6xl md:mt-14">
          <HeroConsole />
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
