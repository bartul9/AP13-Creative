"use client";

import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight, Check, CreditCard, Layers, LayoutGrid, Settings, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import { SectionHeader } from "@/components/section-header";
import { SoftwareMini } from "@/components/software-mini";
import { prefillContact } from "@/lib/contact";
import { BOOKING_EXTERNAL, BOOKING_URL } from "@/lib/site";
import { buildSteps, ownership, solutions, type Solution } from "@/lib/software-content";
import { cn } from "@/lib/utils";

const bookingProps = BOOKING_EXTERNAL ? { target: "_blank", rel: "noopener noreferrer" } : {};
const byId = (id: Solution["id"]) => solutions.find((s) => s.id === id)!;

const members = [
  { name: "Ana K.", role: "Owner" },
  { name: "Marko P.", role: "Admin" },
  { name: "Sara L.", role: "Member" },
  { name: "Tom R.", role: "Member" },
];

/** Sample platform admin: members join with their roles, then the plan renews. CSS loop. */
function PlatformScreen() {
  return (
    <div aria-hidden="true" className="sb-screen">
      <div className="sb-screen-bar">
        <span className="sb-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="sb-path">app / workspace / members</span>
      </div>
      <div className="sb-screen-body">
        <span className="sb-nav">
          {[LayoutGrid, Users, CreditCard, Settings].map((Icon, k) => (
            <i key={k} className={cn(k === 1 && "is-on")}>
              <Icon />
            </i>
          ))}
        </span>
        <span className="sb-main">
          <span className="sb-main-head">
            <span className="font-semibold">Members</span>
            <span className="sb-invite">+ Invite</span>
          </span>
          {members.map((m, k) => (
            <span key={m.name} className="sb-member" style={{ "--r": k } as CSSProperties}>
              <span className="sb-av">{m.name[0]}</span>
              <span className="min-w-0 flex-1 truncate">{m.name}</span>
              <span className={cn("sb-role", k === 0 && "is-owner")}>{m.role}</span>
            </span>
          ))}
          <span className="sb-plan">
            <CreditCard />
            <span className="flex-1">Plan · Team</span>
            <span className="sb-paid">
              <Check strokeWidth={3} /> Paid
            </span>
          </span>
        </span>
      </div>
    </div>
  );
}

function Tags({ tags }: { tags: string[] }) {
  return (
    <span className="sb-tags">
      {tags.map((t) => (
        <span key={t}>{t}</span>
      ))}
    </span>
  );
}

/** A light tile: the looping blueprint, then the copy. `side` puts the blueprint on the right. */
function Tile({ s, i, side = false, className }: { s: Solution; i: number; side?: boolean; className?: string }) {
  const Icon = s.icon;
  return (
    <article className={cn("sw-card sb-tile", side && "sb-side", className)} style={{ "--wi": i } as CSSProperties}>
      <div className="sw-cover">
        <span className="wk-ico">
          <Icon />
        </span>
        <SoftwareMini kind={s.id} i={i} />
      </div>
      <div className="sb-copy">
        <h3 className="text-[1.1875rem] font-semibold leading-tight tracking-[-0.02em]">{s.title}</h3>
        <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground">{s.line}</p>
        <Tags tags={s.tags} />
      </div>
    </article>
  );
}

/** Software development beyond AI: a bento of what we build, how a build runs, and a way in. */
export function SoftwareSection() {
  const platform = byId("platform");
  return (
    <>
      <SectionHeader
        index="05"
        kicker="Software development"
        title="We build the whole product, not just the AI."
        description="Custom software, platforms, websites and apps, by the same small team that builds our AI."
      />

      <Reveal group className="sb-grid">
        {/* featured: platforms */}
        <article className="theme-dark panel-dark sb-feature">
          <div aria-hidden="true" className="panel-glow" />
          <div aria-hidden="true" className="dot-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(70%_60%_at_100%_0%,#000,transparent)]" />
          <div className="relative">
            <p className="sb-kicker">
              <Layers /> {platform.title}
            </p>
            <h3 className="mt-3 max-w-md text-[clamp(1.5rem,2.3vw,2rem)] font-semibold leading-[1.1] tracking-[-0.03em]">
              Full platforms, from sign-up to billing.
            </h3>
            <p className="mt-3 max-w-md text-[0.9375rem] leading-relaxed text-muted-foreground">{platform.line}</p>
            <Tags tags={platform.tags} />
          </div>
          <PlatformScreen />
        </article>

        <Tile s={byId("website")} i={1} side className="sb-a" />
        <Tile s={byId("webapp")} i={2} side className="sb-b" />
        <Tile s={byId("software")} i={3} />
        <Tile s={byId("mobile")} i={4} />
        <Tile s={byId("integrations")} i={5} />
      </Reveal>

      <Reveal className="sw-run mt-5">
        <div className="grid gap-8 lg:grid-cols-[0.75fr_2fr] lg:gap-12">
          <div>
            <p className="eyebrow">How a build runs</p>
            <p className="mt-4 text-[1.375rem] font-semibold leading-tight tracking-[-0.025em]">No surprises between the plan and the launch.</p>
            <ul className="mt-5 space-y-2 text-[0.875rem] text-muted-foreground">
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
          <div className="flex flex-col">
            <div className="sp-steps">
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
            <div className="mt-auto flex flex-col gap-3 border-t border-line pt-7 max-lg:mt-8 sm:flex-row sm:items-center">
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
          </div>
        </div>
      </Reveal>
    </>
  );
}
