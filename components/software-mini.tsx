import type { CSSProperties } from "react";
import { Layers, User } from "lucide-react";
import type { MiniKind } from "@/lib/software-content";

/**
 * Small looping blueprint for each kind of software build: a table being
 * worked through, accounts around a platform, a site assembling, a dashboard
 * filling in, a phone app, systems wired together. CSS only, calm loops.
 */
export function SoftwareMini({ kind, i = 0 }: { kind: MiniKind; i?: number }) {
  return (
    <div aria-hidden="true" className={`sm sm-${kind}`} style={{ "--wi": i } as CSSProperties}>
      {kind === "software" && (
        <div className="sm-win">
          <div className="sm-bar">
            <i />
            <i />
            <i />
          </div>
          <div className="sm-table">
            {[0, 1, 2, 3].map((r) => (
              <span key={r} className="sm-row" style={{ "--r": r } as CSSProperties}>
                <b />
                <em />
                <u />
              </span>
            ))}
          </div>
        </div>
      )}

      {kind === "platform" && (
        <div className="sm-hub">
          <svg viewBox="0 0 192 96" className="sm-wires">
            <line x1="20" y1="48" x2="96" y2="48" />
            <line x1="172" y1="18" x2="96" y2="48" />
            <line x1="172" y1="78" x2="96" y2="48" />
          </svg>
          {[0, 1, 2].map((u) => (
            <span key={u} className={`sm-user sm-user-${u}`} style={{ "--r": u } as CSSProperties}>
              <User />
            </span>
          ))}
          <span className="sm-core">
            <Layers />
          </span>
        </div>
      )}

      {kind === "website" && (
        <div className="sm-win">
          <div className="sm-bar">
            <i />
            <i />
            <i />
            <span className="sm-url" />
          </div>
          <div className="sm-page">
            <span className="sm-hero" style={{ "--r": 0 } as CSSProperties}>
              <b />
              <em />
            </span>
            <span className="sm-cols">
              {[1, 2, 3].map((r) => (
                <i key={r} style={{ "--r": r } as CSSProperties} />
              ))}
            </span>
          </div>
        </div>
      )}

      {kind === "webapp" && (
        <div className="sm-win sm-dash">
          <span className="sm-side">
            <i />
            <i />
            <i />
          </span>
          <span className="sm-main">
            <span className="sm-kpis">
              <i />
              <i />
            </span>
            <span className="sm-chart">
              {[0.45, 0.7, 0.55, 0.9, 0.65, 0.8].map((h, r) => (
                <i key={r} style={{ "--h": h, "--r": r } as CSSProperties} />
              ))}
            </span>
          </span>
        </div>
      )}

      {kind === "mobile" && (
        <div className="sm-phone">
          <span className="sm-notch" />
          {[0, 1, 2].map((r) => (
            <span key={r} className="sm-item" style={{ "--r": r } as CSSProperties}>
              <b />
              <em />
            </span>
          ))}
          <span className="sm-tabs">
            <i />
            <i />
            <i />
          </span>
        </div>
      )}

      {kind === "integrations" && (
        <div className="wk-flow">
          {["CRM", "API", "ERP"].map((part, k) => (
            <span key={part} className={k === 1 ? "wk-node is-ai" : "wk-node"}>
              {part}
            </span>
          ))}
          <span className="wk-wire">
            <i />
          </span>
        </div>
      )}
    </div>
  );
}
