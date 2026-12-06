import { ArrowUpRight, Sparkles } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeader } from "@/components/section-header";
import { portfolio } from "@/lib/ai-content";

/** Selected work, in brief: one card per project. */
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
        {portfolio.map((p) => (
          <article key={p.title} className="work-card">
            <div className="flex flex-wrap items-center gap-2">
              <span className="work-tag">{p.tags[0]}</span>
              <span className="work-tag work-tag-soft">{p.tags[1]}</span>
            </div>
            <h3 className="mt-6 text-[1.375rem] font-semibold leading-tight tracking-[-0.02em] md:text-[1.5rem]">{p.title}</h3>
            <p className="mt-3 text-[1rem] leading-relaxed text-muted-foreground">{p.text}</p>
            <div aria-hidden className="work-rail">
              {p.parts.map((part, i) => (
                <span key={part} className="work-part" style={{ "--i": i } as React.CSSProperties}>
                  {i === 1 ? <Sparkles className="size-3.5" /> : null}
                  {part}
                </span>
              ))}
            </div>
          </article>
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
