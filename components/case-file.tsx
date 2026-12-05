import Link from "next/link";
import { CaseDiagram } from "@/components/case-diagram";
import { caseFile } from "@/lib/ai-content";

/**
 * The one real, current project on the ink band.
 * `compact` (home): facts, summary, diagram, link. Full (/projects): plus problem / built / kept safe.
 */
export function CaseFile({ as: Tag = "h2", compact = false }: { as?: "h1" | "h2"; compact?: boolean }) {
  return (
    <div className="grid gap-x-16 gap-y-10 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <p className="t-small">Current project, client under NDA</p>
        <Tag className="t-h2 mt-3">{caseFile.title}</Tag>
        <p className="t-body mt-5">{caseFile.summary}</p>
        {compact && (
          <Link href="/projects" className="link mt-6 inline-block">
            Read the full case
          </Link>
        )}
      </div>
      <dl className="grid grid-cols-2 gap-x-8 gap-y-5 self-start lg:col-span-7">
        {caseFile.meta.map(([k, v]) => (
          <div key={k} className="border-t border-rule pt-3">
            <dt className="t-small">{k}</dt>
            <dd className="mt-1 font-medium">{v}</dd>
          </div>
        ))}
      </dl>
      <div className="lg:col-span-12">
        <CaseDiagram />
      </div>
      {!compact && (
        <div className="grid gap-x-10 gap-y-8 md:grid-cols-3 lg:col-span-12">
          {caseFile.blocks.map((b) => (
            <div key={b.label} className="border-t border-rule pt-5">
              <h3 className="t-h3">{b.label}</h3>
              <p className="t-body mt-3">{b.text}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
