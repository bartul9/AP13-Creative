"use client";

import { useInView } from "@/components/reveal";

const nodes: [number, number, string, string][] = [
  [8, 16, "Visitor", "describes a home"],
  [188, 16, "Search agent", "natural language"],
  [368, 16, "Listings DB", "filters + ranking"],
  [188, 136, "Qualify agent", "asks, scores"],
  [368, 136, "Summary", "of the conversation"],
];

const paths = ["M152 42 H188", "M332 42 H368", "M260 68 V136", "M332 162 H368", "M440 188 V256"];

/** Agent flow for the case file; the data path draws itself when scrolled into view. */
export function CaseDiagram() {
  const ref = useInView<HTMLDivElement>();
  return (
    <div ref={ref} className="console p-4 sm:p-6">
      <div className="mb-4 flex items-center justify-between font-mono text-xs text-muted-foreground">
        <span className="flex items-center gap-2.5">
          <span className="status-dot" /> Agent flow · simplified
        </span>
        <span className="text-faint">case-file/flow</span>
      </div>
      {/* small screens: the same flow as a readable vertical list */}
      <ol className="space-y-2 sm:hidden">
        {[...nodes.map(([, , title, sub]) => [title, sub]), ["Human agent", "owns the client"]].map(([title, sub], i, all) => {
          const last = i === all.length - 1;
          return (
            <li key={title}>
              <div
                className={
                  last
                    ? "rounded-xl border border-primary bg-primary/15 px-4 py-3"
                    : "rounded-xl border border-line bg-white/[0.04] px-4 py-3"
                }
              >
                <p className={last ? "text-[0.9375rem] font-semibold text-primary" : "text-[0.9375rem] font-semibold"}>{title}</p>
                <p className="font-mono text-xs text-muted-foreground">{sub}</p>
              </div>
              {!last && <span aria-hidden="true" className="mx-auto mt-2 block h-3 w-px bg-primary/60" />}
            </li>
          );
        })}
      </ol>
      <svg
        viewBox="0 0 520 318"
        className="hidden h-auto w-full sm:block"
        role="img"
        aria-label="A visitor talks to a search agent that queries the listings database. A qualification agent then produces a summary that is handed to a human agent."
      >
        {paths.map((d, i) => (
          <g key={d} style={{ ["--i" as string]: i }}>
            <path d={d} pathLength={1} className="flow-line" stroke="var(--primary)" strokeOpacity="0.55" strokeWidth="1.5" fill="none" />
            <path d={d} pathLength={1} className="flow-pulse" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          </g>
        ))}
        {nodes.map(([x, y, title, sub]) => (
          <g key={title}>
            <rect x={x} y={y} width="144" height="52" rx="10" fill="rgba(255,255,255,0.04)" stroke="rgba(160,210,228,0.28)" />
            <text x={x + 14} y={y + 23} fill="#eef6fa" fontSize="13" fontWeight="600" fontFamily="var(--font-sans)">
              {title}
            </text>
            <text x={x + 14} y={y + 40} fill="#a9bdca" fontSize="11" fontFamily="var(--font-mono)">
              {sub}
            </text>
          </g>
        ))}
        <rect x="368" y="256" width="144" height="52" rx="10" fill="rgba(79,225,243,0.14)" stroke="var(--primary)" strokeWidth="1.5" />
        <text x="382" y="279" fill="var(--primary)" fontSize="13" fontWeight="700" fontFamily="var(--font-sans)">
          Human agent
        </text>
        <text x="382" y="296" fill="#a9bdca" fontSize="11" fontFamily="var(--font-mono)">
          owns the client
        </text>
        <text x="270" y="106" fill="#a9bdca" fontSize="11" fontFamily="var(--font-mono)">
          ready to talk?
        </text>
        <text x="450" y="226" fill="#a9bdca" fontSize="11" fontFamily="var(--font-mono)">
          handoff
        </text>
        <g aria-hidden="true" fontFamily="var(--font-mono)" fontSize="11" fill="#a9bdca">
          <rect x="10" y="236" width="12" height="12" rx="3" fill="rgba(255,255,255,0.04)" stroke="rgba(160,210,228,0.4)" />
          <text x="30" y="246">AI step</text>
          <rect x="10" y="262" width="12" height="12" rx="3" fill="rgba(79,225,243,0.14)" stroke="var(--primary)" strokeWidth="1.5" />
          <text x="30" y="272">person decides</text>
          <line x1="10" y1="294" x2="22" y2="294" stroke="var(--primary)" strokeOpacity="0.55" strokeWidth="1.5" />
          <text x="30" y="298">data path</text>
        </g>
      </svg>
    </div>
  );
}
