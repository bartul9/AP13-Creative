import type { CSSProperties } from "react";
import { Check, Database, Monitor, Rocket, Server, Sparkles, type LucideIcon } from "lucide-react";

const layers: { icon: LucideIcon; label: string; note: string }[] = [
  { icon: Monitor, label: "Interface", note: "Web & mobile" },
  { icon: Server, label: "Backend & API", note: "Logic, roles, payments" },
  { icon: Database, label: "Data", note: "Your database, your account" },
  { icon: Sparkles, label: "AI", note: "Only where it pays off" },
];

/**
 * Software page hero: a product being put together. A browser window fills
 * in block by block while the stack beside it lights up layer by layer, then
 * the build goes live. One calm 10s loop, CSS only.
 */
export function SoftwareVisual() {
  return (
    <div aria-hidden="true" className="sv">
      <div className="sv-win">
        <div className="sm-bar">
          <i />
          <i />
          <i />
          <span className="sm-url" />
        </div>
        <div className="sv-app">
          <span className="sv-side" style={{ "--r": 0 } as CSSProperties}>
            <i />
            <i />
            <i />
            <i />
          </span>
          <span className="sv-body">
            <span className="sv-head" style={{ "--r": 1 } as CSSProperties}>
              <b />
              <em />
            </span>
            <span className="sv-cards">
              {[2, 3, 4].map((r) => (
                <i key={r} style={{ "--r": r } as CSSProperties} />
              ))}
            </span>
            <span className="sv-rows" style={{ "--r": 5 } as CSSProperties}>
              <i />
              <i />
              <i />
            </span>
          </span>
        </div>
        <span className="sv-live">
          <Rocket /> Live
        </span>
      </div>

      <ol className="sv-stack">
        <span className="sv-rail">
          <i />
        </span>
        {layers.map((l, k) => {
          const Icon = l.icon;
          return (
            <li key={l.label} className={k === 3 ? "sv-layer is-ai" : "sv-layer"} style={{ "--k": k } as CSSProperties}>
              <span className="sv-ico">
                <Icon />
              </span>
              <span className="min-w-0">
                <span className="block text-[0.875rem] font-semibold tracking-[-0.01em]">{l.label}</span>
                <span className="block truncate text-[0.75rem] text-muted-foreground">{l.note}</span>
              </span>
              <span className="sv-tick">
                <Check strokeWidth={3} />
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
