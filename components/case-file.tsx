import { Reveal } from "@/components/reveal";
import { CaseDemo } from "@/components/case-demo";
import { caseFile } from "@/lib/ai-content";
import { Words } from "@/components/words";

/**
 * The current client project: the story on the left, and on the right a
 * sample of the product itself that visitors can try.
 */
export function CaseFile() {
  return (
    <div className="grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-start lg:gap-16">
      <Reveal group>
        <p className="eyebrow">
          <span className="eyebrow-num">04</span>
          Case file · current project
        </p>
        <h2 className="h-section mt-5">
          <Words text={caseFile.title} />
        </h2>
        <p className="lead mt-5 max-w-xl">{caseFile.summary}</p>
        <dl className="case-meta mt-8">
          {caseFile.meta.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>
                {k === "Status" && <span className="status-dot" />}
                {v}
              </dd>
            </div>
          ))}
        </dl>
        <ol className="case-story mt-8">
          {caseFile.blocks.map((b, i) => (
            <li key={b.label}>
              <span className="case-story-n">0{i + 1}</span>
              <div>
                <p className="case-story-label">{b.label}</p>
                <p className="mt-1 text-[0.9375rem] leading-relaxed text-muted-foreground">{b.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Reveal>
      <Reveal delay={120} className="lg:sticky lg:top-28">
        <CaseDemo />
        <p className="mt-4 text-center text-xs text-faint">Sample data. The client and their product are under NDA.</p>
      </Reveal>
    </div>
  );
}
