"use client";

import { useScene } from "@/components/motion/scene";

const box = "fill-none stroke-current";

/** Inline architecture diagram; the data path draws in as it scrolls into view. */
export function CaseDiagram() {
  const ref = useScene();
  return (
    <div ref={ref as React.RefObject<HTMLDivElement>} className="scene glass scanline rounded-2xl p-4 sm:p-6">
      <p className="sys-bar mb-4 flex items-center gap-2"><span className="sys-dot" /> Agent flow · simplified</p>
      <svg viewBox="0 0 520 330" className="h-auto w-full font-mono text-[12px]" role="img" aria-label="Visitor to search agent to listings database; then qualification agent, summary, and a human agent.">
        {[
          [10, 20, "Visitor"],
          [190, 20, "Search agent"],
          [370, 20, "Listings DB"],
          [190, 145, "Qualify agent"],
          [370, 145, "Summary"],
          [370, 270, "Human agent"],
        ].map(([x, y, t]) => (
          <g key={t as string}>
            <rect x={x as number} y={y as number} width="140" height="44" rx="8" className={box} opacity={0.7} strokeWidth="1.5" />
            <text x={(x as number) + 70} y={(y as number) + 27} textAnchor="middle" fill="currentColor">
              {t}
            </text>
          </g>
        ))}
        <rect x="370" y="270" width="140" height="44" rx="8" fill="rgba(34,224,242,0.18)" stroke="var(--primary)" strokeWidth="1.5" />
        <text x="440" y="297" textAnchor="middle" fill="var(--primary)" fontWeight="700">
          Human agent
        </text>
        {[
          "M150 42 H190",
          "M330 42 H370",
          "M260 64 V145",
          "M330 167 H370",
          "M440 189 V270",
        ].map((d) => (
          <path
            key={d}
            d={d}
            pathLength={1}
            className="draw-path"
            stroke="var(--primary)"
            strokeWidth="2.5"
            fill="none"
            markerEnd="url(#arrow)"
          />
        ))}
        <defs>
          <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M0 0 L10 5 L0 10 z" fill="var(--primary)" />
          </marker>
        </defs>
        <text x="272" y="110" fill="currentColor" opacity="0.7">ready to talk?</text>
        <text x="448" y="235" fill="currentColor" opacity="0.7">handoff</text>
      </svg>
    </div>
  );
}
