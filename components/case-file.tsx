"use client";

import { useState, type CSSProperties } from "react";
import { ArrowUpRight, Bot, House, Lock, PawPrint, Plus, Sparkles, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeader } from "@/components/section-header";
import { prefillContact } from "@/lib/contact";
import { portfolio } from "@/lib/ai-content";
import { cn } from "@/lib/utils";

const icons: Record<string, LucideIcon> = { house: House, bot: Bot, paw: PawPrint };

type Project = (typeof portfolio)[number];

/**
 * One project. At rest: a blueprint cover with the system's three parts and
 * a signal running through the AI step, then the title and one line.
 * On hover/focus (fine pointers) or a tap on "How it works", a sheet rises
 * with how it works and what we built.
 */
function WorkCard({ p, i }: { p: Project; i: number }) {
  const [open, setOpen] = useState(false);
  const Icon = icons[p.icon] ?? Sparkles;
  const id = `work-more-${i}`;
  return (
    <article className="wk" data-open={open ? "" : undefined} style={{ "--wi": i } as CSSProperties}>
      <div aria-hidden="true" className="wk-cover">
        <span className="wk-idx">0{i + 1}</span>
        <span className="wk-ico">
          <Icon />
        </span>
        <div className="wk-flow">
          {p.parts.map((part, k) => (
            <span key={part} className={cn("wk-node", k === 1 && "is-ai")}>
              {k === 1 ? <Sparkles /> : null}
              {part}
            </span>
          ))}
          <span className="wk-wire">
            <i />
          </span>
        </div>
      </div>

      <div className="wk-body">
        <div className="flex flex-wrap items-center gap-2">
          <span className="work-tag">{p.tags[0]}</span>
          <span className="work-tag work-tag-soft">{p.tags[1]}</span>
        </div>
        <h3 className="mt-4 text-[1.3125rem] font-semibold leading-tight tracking-[-0.02em] md:text-[1.4375rem]">{p.title}</h3>
        <p className="mt-2 text-[0.96875rem] leading-relaxed text-muted-foreground">{p.short}</p>
      </div>

      <div id={id} className="wk-more">
        <p className="wk-more-title">{p.title}</p>
        <p className="label mt-4">How it works</p>
        <ol className="wk-steps">
          {p.how.map((s, k) => (
            <li key={s} style={{ "--k": k } as CSSProperties}>
              <span className="wk-step-n">0{k + 1}</span>
              <span>{s}</span>
            </li>
          ))}
        </ol>
        <p className="label mt-5">What we built</p>
        <div className="wk-built">
          {p.parts.map((part, k) => (
            <span key={part} className={cn("wk-chip", k === 1 && "is-ai")}>
              {part}
            </span>
          ))}
        </div>
        <a href="#contact" onClick={() => prefillContact(p.title)} className="wk-ask">
          Ask about this project <ArrowUpRight />
        </a>
      </div>

      <div className="wk-foot">
        <span className="wk-nda">
          <Lock /> Under NDA
        </span>
        <button
          type="button"
          className="wk-toggle"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((v) => !v)}
        >
          How it works <Plus />
        </button>
      </div>
    </article>
  );
}

/** Selected work, in brief: one card per project, detail on hover or tap. */
export function CaseFile() {
  return (
    <>
      <SectionHeader
        index="04"
        kicker="Work"
        title="Selected work."
        description="Most client work is under NDA, so here it is in brief. Ask on a call for the details."
      />
      <Reveal group className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {portfolio.map((p, i) => (
          <WorkCard key={p.title} p={p} i={i} />
        ))}
      </Reveal>
      <p className="mt-6 text-sm text-muted-foreground">
        <a href="#contact" className="link-arrow inline-flex">
          Talk about a project like these <ArrowUpRight className="size-4" />
        </a>
      </p>
    </>
  );
}
