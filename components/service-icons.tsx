/**
 * AP13 service icon set — hand-drawn on a 24×24 grid, 1.6 stroke, round caps,
 * with one soft duotone fill per glyph (currentColor at 18%) and a single
 * accent node. Built to sit inside `.icon-tile`.
 * Brief: docs/service-icons.brief.md
 */
import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};
const tint = { fill: "currentColor", fillOpacity: 0.18, stroke: "none" };

/** integrations: two modules joined by a live connector */
export function IntegrationsIcon(p: P) {
  return (
    <svg {...base} {...p}>
      <rect x="2.5" y="2.5" width="8" height="8" rx="2.2" {...tint} />
      <rect x="2.5" y="2.5" width="8" height="8" rx="2.2" />
      <rect x="13.5" y="13.5" width="8" height="8" rx="2.2" />
      <path d="M10.5 6.5h3a4 4 0 0 1 4 4v3" />
      <path d="M13.5 17.5h-3a4 4 0 0 1-4-4v-3" strokeDasharray="1.5 2.5" />
      <circle cx="17.5" cy="10.5" r="1.3" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** automation: a loop with a forward step */
export function AutomationIcon(p: P) {
  return (
    <svg {...base} {...p}>
      <circle cx="12" cy="12" r="5.2" {...tint} />
      <path d="M19.5 12a7.5 7.5 0 0 1-12.8 5.3" />
      <path d="M4.5 12a7.5 7.5 0 0 1 12.8-5.3" />
      <path d="M17.3 3.6v3.1h-3.1M6.7 20.4v-3.1h3.1" />
      <path d="m10.5 9.8 3 2.2-3 2.2z" fill="currentColor" />
    </svg>
  );
}

/** knowledge (RAG): stacked documents with a retrieval lens */
export function KnowledgeIcon(p: P) {
  return (
    <svg {...base} {...p}>
      <path d="M5 4.5h8l3 3v5" />
      <path d="M5 4.5v13a1.5 1.5 0 0 0 1.5 1.5H10" />
      <path d="M8 9h5M8 12h3" />
      <circle cx="16" cy="16.5" r="3.6" {...tint} />
      <circle cx="16" cy="16.5" r="3.6" />
      <path d="m18.7 19.2 2.3 2.3" />
      <circle cx="16" cy="16.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** assistants: conversation bubble with a waveform */
export function AssistantsIcon(p: P) {
  return (
    <svg {...base} {...p}>
      <path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H11l-4.5 4v-4A2.5 2.5 0 0 1 4 13.5z" {...tint} />
      <path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H11l-4.5 4v-4A2.5 2.5 0 0 1 4 13.5z" />
      <path d="M8.5 10v0M10.75 8.5v3M13 7.5v5M15.25 9v2" />
    </svg>
  );
}

/** AI-native products: app window with a spark */
export function ProductsIcon(p: P) {
  return (
    <svg {...base} {...p}>
      <rect x="3" y="4.5" width="18" height="15" rx="2.5" />
      <path d="M3 8.5h18" />
      <circle cx="6" cy="6.5" r=".6" fill="currentColor" stroke="none" />
      <circle cx="8" cy="6.5" r=".6" fill="currentColor" stroke="none" />
      <path d="M12 11l1.1 2.4 2.4 1.1-2.4 1.1L12 18l-1.1-2.4-2.4-1.1 2.4-1.1z" fill="currentColor" fillOpacity={0.18} />
      <path d="M12 11l1.1 2.4 2.4 1.1-2.4 1.1L12 18l-1.1-2.4-2.4-1.1 2.4-1.1z" />
    </svg>
  );
}

/** strategy & audit: target with a plotted path */
export function StrategyIcon(p: P) {
  return (
    <svg {...base} {...p}>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="4.8" {...tint} />
      <circle cx="12" cy="12" r="4.8" />
      <circle cx="12" cy="12" r="1.3" fill="currentColor" stroke="none" />
      <path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22" />
    </svg>
  );
}

export const serviceIcons: Record<string, (p: P) => React.JSX.Element> = {
  integrations: IntegrationsIcon,
  automation: AutomationIcon,
  knowledge: KnowledgeIcon,
  assistants: AssistantsIcon,
  products: ProductsIcon,
  strategy: StrategyIcon,
};
