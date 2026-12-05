/** The case-file flow drawn as a transit line: 45° turns, cyan stations for agents, orange for the person. */
const stops: { x: number; y: number; name: string; sub: string; human?: boolean; below?: boolean }[] = [
  { x: 30, y: 70, name: "Buyer", sub: "describes a home" },
  { x: 270, y: 70, name: "Search agent", sub: "searches the listings" },
  { x: 500, y: 170, name: "Qualify agent", sub: "asks and scores", below: true },
  { x: 720, y: 170, name: "Summary", sub: "of the conversation", below: true },
  { x: 970, y: 70, name: "Human agent", sub: "owns the client", human: true },
];

const anchor = (x: number) => (x < 60 ? "start" : x > 940 ? "end" : "middle");

export function CaseDiagram() {
  return (
    <figure className="border-t border-rule pt-8">
      <svg
        viewBox="0 0 1000 250"
        className="hidden h-auto w-full sm:block"
        role="img"
        aria-label="A buyer describes a home to a search agent. A qualification agent asks questions and scores the lead, a summary is written, and a human agent takes over the client."
      >
        <path d="M30 70 H400 L500 170 H720 L820 70 H970" fill="none" stroke="var(--line)" strokeWidth="9" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M890 70 H970" fill="none" stroke="var(--human)" strokeWidth="9" strokeLinecap="round" />
        {stops.map((s) => (
          <g key={s.name}>
            <circle cx={s.x} cy={s.y} r="12" fill="var(--background)" stroke={s.human ? "var(--human)" : "var(--line)"} strokeWidth="6" />
            <text x={s.x} y={s.below ? s.y + 44 : s.y - 44} textAnchor={anchor(s.x)} fill="var(--foreground)" fontSize="18" fontWeight="600" fontFamily="var(--font-sans)">
              {s.name}
            </text>
            <text x={s.x} y={s.below ? s.y + 66 : s.y - 24} textAnchor={anchor(s.x)} fill="var(--muted-foreground)" fontSize="16" fontFamily="var(--font-sans)">
              {s.sub}
            </text>
          </g>
        ))}
      </svg>
      <ol className="sm:hidden">
        {stops.map((s, i) => (
          <li key={s.name} className="relative grid grid-cols-[1.5rem_1fr] gap-x-3 pb-5 last:pb-0">
            {i < stops.length - 1 && (
              <span aria-hidden="true" className="absolute bottom-0 left-[calc(0.75rem-3px)] top-3 w-[6px]" style={{ background: stops[i + 1].human ? "var(--human)" : "var(--line)" }} />
            )}
            <span aria-hidden="true" className="relative z-10 size-6 rounded-full border-[5px] bg-background" style={{ borderColor: s.human ? "var(--human)" : "var(--line)" }} />
            <div>
              <p className="font-semibold">{s.name}</p>
              <p className="t-small">{s.sub}</p>
            </div>
          </li>
        ))}
      </ol>
      <figcaption className="t-small mt-6 flex flex-wrap gap-x-6 gap-y-2">
        <span className="inline-flex items-center gap-2">
          <span className="station size-3 border-[3px]" aria-hidden="true" /> AI does the step
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="station station-human size-3 border-[3px]" aria-hidden="true" /> A person takes over
        </span>
      </figcaption>
    </figure>
  );
}
