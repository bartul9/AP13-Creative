"use client";

import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import { SectionHeader } from "@/components/section-header";
import { SoftwareMini } from "@/components/software-mini";
import { prefillContact } from "@/lib/contact";
import { BOOKING_EXTERNAL, BOOKING_URL } from "@/lib/site";
import { buildSteps, ownership, solutions } from "@/lib/software-content";

const bookingProps = BOOKING_EXTERNAL ? { target: "_blank", rel: "noopener noreferrer" } : {};

/** Software development beyond AI: what we build, how a build runs, and a way in. */
export function SoftwareSection() {
  return (
    <>
      <SectionHeader
        index="05"
        kicker="Software development"
        title="We build the whole product, not just the AI."
        description="Custom software, platforms, websites and apps, by the same small team that builds our AI."
      />

      <Reveal group className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {solutions.map((s, i) => {
          const Icon = s.icon;
          return (
            <article key={s.id} className="sw-card" style={{ "--wi": i } as CSSProperties}>
              <div className="sw-cover">
                <span className="wk-ico">
                  <Icon />
                </span>
                <SoftwareMini kind={s.id} i={i} />
              </div>
              <div className="px-6 pb-6 pt-5">
                <h3 className="text-[1.1875rem] font-semibold leading-tight tracking-[-0.02em]">{s.title}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground">{s.line}</p>
              </div>
            </article>
          );
        })}
      </Reveal>

      <Reveal className="sw-run mt-5">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
          <p className="eyebrow">How a build runs</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[0.875rem] text-muted-foreground">
            {ownership.map((o) => (
              <li key={o} className="flex items-center gap-2">
                <span className="check !mt-0">
                  <Check />
                </span>
                {o}
              </li>
            ))}
          </ul>
        </div>
        <div className="sp-steps mt-8">
          <span aria-hidden="true" className="sp-rail">
            <i />
          </span>
          {buildSteps.map((s, i) => (
            <div key={s.title} className="sp-step" style={{ "--k": i } as CSSProperties}>
              <span className="sp-num">0{i + 1}</span>
              <p className="mt-4 text-[1.0625rem] font-semibold tracking-[-0.015em]">{s.title}</p>
              <p className="mt-1 text-[0.9375rem] leading-relaxed text-muted-foreground">{s.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-col gap-3 border-t border-line pt-7 sm:flex-row sm:items-center">
          <Button asChild size="lg">
            <Link href={BOOKING_URL} {...bookingProps}>
              Book a free call
              <ArrowRight />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href="#contact" onClick={() => prefillContact("Software development")}>
              Tell us what you want to build
            </a>
          </Button>
          <p className="text-sm text-muted-foreground sm:ml-3">Fixed price, agreed before we start.</p>
        </div>
      </Reveal>
    </>
  );
}
