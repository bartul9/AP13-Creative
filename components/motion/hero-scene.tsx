"use client";

/**
 * Hero scene — 6 depth layers.
 *  depth-0  generative wave canvas (far, blurs out as you leave)
 *  depth-1  atmospheric glow blooms
 *  depth-2  integration "satellites" orbiting the agent console; they scatter
 *           outward as the hero exits, reinforcing that they orbit the hero
 *  depth-3  the agent console — the hero object (float loop, tilts to cursor,
 *           grows and tips back on scroll)
 *  depth-4  copy and CTAs (masked word reveal, rise-and-fade exit)
 *  depth-5  foreground particles (move fastest)
 */

import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RunDemo } from "@/components/run-demo";
import { BOOKING_EXTERNAL, BOOKING_URL } from "@/lib/site";
import { HeroCanvas } from "@/components/hero-canvas";
import { TechMarquee } from "@/components/tech-marquee";
import { SplitText } from "@/components/motion/split-text";
import { useScene } from "@/components/motion/scene";

const stats = [
  { value: "6+", label: "Years shipping production software" },
  { value: "2 wk", label: "Pilot: a working prototype on your data" },
  { value: "100%", label: "Code, prompts & data you own" },
  { value: "EU", label: "Based in Split · clients in EU & US" },
];

/* satellites: position around the console + scatter direction */
const satellites = [
  { label: "Inbox", pos: "left-[-5.5rem] top-[20%]", dx: -1, dy: -0.6, delay: "0s" },
  { label: "CRM", pos: "right-[-5.5rem] top-[18%]", dx: 1, dy: -0.8, delay: "1.2s" },
  { label: "Slack", pos: "right-[-6rem] top-[56%]", dx: 1.2, dy: 0.1, delay: "2.1s" },
  { label: "ERP", pos: "left-[-5rem] top-[62%]", dx: -1.2, dy: 0.3, delay: "0.6s" },
  { label: "Docs", pos: "left-[12%] bottom-[-3.5rem]", dx: -0.4, dy: 1, delay: "1.6s" },
  { label: "Calendar", pos: "right-[12%] bottom-[-3.5rem]", dx: 0.8, dy: 1, delay: "2.6s" },
];

const particles = [
  [8, 22], [14, 70], [22, 40], [31, 85], [39, 12], [47, 58], [55, 30],
  [63, 78], [71, 18], [79, 50], [86, 88], [93, 34], [4, 52], [58, 8],
];

export function HeroScene() {
  const ref = useScene();
  const frame = useRef(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fine = window.matchMedia("(pointer: fine)");
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMove = (e: PointerEvent) => {
      if (!fine.matches || rm.matches) return;
      if (frame.current) return;
      frame.current = requestAnimationFrame(() => {
        frame.current = 0;
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
        el.style.setProperty("--my", (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
      });
    };
    el.addEventListener("pointermove", onMove);
    return () => {
      el.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame.current);
    };
  }, [ref]);

  return (
    <section ref={ref} data-scene="hero" className="scene hero-scene relative flex min-h-[100svh] w-full flex-col justify-between">
      <div className="layer depth-0 absolute inset-0" data-depth="0" aria-hidden="true">
        <div className="absolute inset-0 opacity-70">
          <HeroCanvas />
        </div>
      </div>
      <div className="grid-floor" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/20 via-transparent to-background" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-background/70 via-background/25 to-transparent" aria-hidden="true" />

      <div className="layer depth-1 pointer-events-none absolute inset-0" data-depth="1" aria-hidden="true">
        <div className="absolute right-[6%] top-[18%] h-[30rem] w-[30rem] rounded-full bg-primary/15 blur-[110px]" />
        <div className="absolute left-[-8%] top-[42%] h-[26rem] w-[26rem] rounded-full bg-blue/15 blur-[120px]" />
      </div>

      <div className="section-shell relative z-10 flex flex-1 flex-col justify-center pt-28 pb-16 md:pt-32">
        <div className="sys-bar anim-fade mb-10 hidden items-center gap-x-6 gap-y-2 border-y border-border/70 py-2.5 md:flex md:flex-wrap">
          <span className="flex items-center gap-2.5 text-foreground"><span className="sys-dot" /> AP13 agent platform · online</span>
          <span>Models: Claude · GPT · Gemini · open-source</span>
          <span>Human-in-the-loop: on</span>
          <span className="ml-auto">EU hosting available</span>
        </div>
        <div className="grid items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="layer depth-4" data-depth="4">
            <p className="module-tag anim-fade mb-6"><b>AP13</b> AI integration &amp; automation</p>
            <SplitText
              as="h1"
              immediate
              stagger={70}
              className="display-xl text-balance text-5xl text-foreground sm:text-6xl lg:text-[4.6rem]"
              segments={[
                "AI that works ",
                { text: "inside", className: "text-flow italic pr-[0.12em]" },
                " your business.",
              ]}
            />
            <p
              className="anim-rise mt-7 max-w-xl text-lg leading-relaxed text-foreground/80"
              style={{ animationDelay: "420ms" }}
            >
              I&apos;m Luka. I build AI agents and integrations that plug into
              your inbox, CRM, documents and apps, do the repetitive work, and
              ask a person before anything important. Shipped to production,
              not just to a demo.
            </p>
            <div
              className="anim-rise mt-9 flex flex-col gap-3 sm:flex-row"
              style={{ animationDelay: "540ms" }}
            >
              <Button asChild size="lg">
                <Link href={BOOKING_URL} {...(BOOKING_EXTERNAL ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                  Book a free 30-minute call
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="#pilot">See the 2-week pilot</Link>
              </Button>
            </div>
          </div>

          <div className="hero-stage relative mx-auto w-full max-w-xl">
            <div className="layer depth-2 pointer-events-none absolute inset-0 hidden sm:block" data-depth="2" aria-hidden="true">
              {satellites.map((s) => (
                <span
                  key={s.label}
                  className={`satellite absolute ${s.pos}`}
                  style={{ ["--dx" as string]: s.dx, ["--dy" as string]: s.dy }}
                >
                  <span className="satellite-inner float-loop" style={{ animationDelay: s.delay }}>
                    <span className="h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_10px_rgba(34,224,242,0.9)]" />
                    {s.label}
                  </span>
                </span>
              ))}
            </div>
            <div className="layer depth-3 hero-object relative z-10" data-depth="3">
              <div className="anim-drop">
                <p className="sys-bar mb-4 flex items-center gap-2 text-primary">
                  <span className="text-foreground/50">▸</span> Live demo · pick an input, then approve
                </p>
                <div className="hud-frame">
                  <RunDemo />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="layer depth-4 hero-stats mt-20" data-depth="4">
        <div
          className="panel anim-fade grid grid-cols-2 md:grid-cols-4 [&>*:nth-child(n+2)]:border-l [&>*]:border-border/70 max-md:[&>*:nth-child(3)]:border-l-0 max-md:[&>*:nth-child(n+3)]:border-t"
          style={{ animationDelay: "700ms" }}
        >
          {stats.map((s) => (
            <div key={s.label} className="p-5 md:p-7">
              <div className="font-display text-3xl font-semibold tracking-tight text-gradient md:text-4xl">
                {s.value}
              </div>
              <div className="mt-2 text-xs leading-snug text-foreground/68 md:text-sm">
                {s.label}
              </div>
            </div>
          ))}
        </div>
        </div>
      </div>

      <div className="layer depth-5 pointer-events-none absolute inset-0" data-depth="5" aria-hidden="true">
        {particles.map(([x, y], i) => (
          <span
            key={i}
            className="particle"
            style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${(i % 7) * 0.7}s` }}
          />
        ))}
      </div>

      <div className="relative z-10 border-y border-border/60 bg-background/50 py-6 backdrop-blur-sm">
        <div className="section-shell">
          <TechMarquee />
        </div>
      </div>
    </section>
  );
}
