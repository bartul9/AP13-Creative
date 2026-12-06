import { Reveal } from "@/components/reveal";
import { CaseDiagram } from "@/components/case-diagram";
import { caseFile } from "@/lib/ai-content";
import { Words } from "@/components/words";

/**
 * The one real, current project. Dark band with the agent flow diagram.
 * The one real, current project: meta, the agent flow and three short blocks.
 */
export function CaseFile({ as: Tag = "h2", compact = false }: { as?: "h1" | "h2"; compact?: boolean }) {
  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-16">
      <Reveal group>
        <p className="eyebrow">
          <span className="eyebrow-num">04</span>
          Case file · current project
        </p>
        <Tag className="h-section mt-5">
          <Words text={caseFile.title} />
        </Tag>
        <dl className="mt-8 divide-y divide-line border-y border-line">
          {caseFile.meta.map(([k, v]) => (
            <div key={k} className="grid grid-cols-[5.5rem_1fr] gap-4 py-3">
              <dt className="label pt-1">{k}</dt>
              <dd className="flex items-center gap-2.5 text-[0.9375rem]">
                {k === "Status" && <span className="status-dot" />}
                {v}
              </dd>
            </div>
          ))}
        </dl>
        {compact && (
          <>
            <p className="copy mt-6 max-w-xl">{caseFile.summary}</p>
          </>
        )}
      </Reveal>
      <Reveal delay={120}>
        <CaseDiagram />
      </Reveal>
      {!compact && (
        <Reveal group className="grid gap-4 md:grid-cols-3 lg:col-span-2">
          {caseFile.blocks.map((b, i) => (
            <div key={b.label} className="card card-dark card-hover h-full p-6">
              <p className="flex items-center gap-3 font-mono text-xs font-medium uppercase tracking-[0.08em] text-primary">
                <span className="text-faint">0{i + 1}</span>
                {b.label}
              </p>
              <p className="mt-3 leading-relaxed text-muted-foreground">{b.text}</p>
            </div>
          ))}
        </Reveal>
      )}
    </div>
  );
}
