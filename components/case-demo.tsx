"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUp, BedDouble, Check, Home, MapPin, Ruler, Sparkles, UserCheck } from "lucide-react";
import { cn } from "@/lib/utils";

type Listing = { title: string; area: string; price: string; facts: string; match: number };
type Query = {
  chip: string;
  text: string;
  listings: Listing[];
  lead: [string, string][];
};

/** Illustrative sample of the real-estate search we're building (data is made up). */
const queries: Query[] = [
  {
    chip: "Family flat in Graz",
    text: "3-bedroom flat in Graz near a school, with a balcony, under €450k",
    listings: [
      { title: "Bright corner flat", area: "Graz · Geidorf", price: "€429,000", facts: "92 m² · balcony · school 4 min", match: 96 },
      { title: "Family flat, top floor", area: "Graz · St. Peter", price: "€398,000", facts: "88 m² · balcony · school 7 min", match: 93 },
      { title: "Garden flat", area: "Graz · Andritz", price: "€445,000", facts: "101 m² · terrace · school 9 min", match: 88 },
    ],
    lead: [
      ["Budget", "€450k · financing approved"],
      ["Timing", "Viewings this week"],
      ["Next step", "Two viewing slots proposed"],
    ],
  },
  {
    chip: "House near Salzburg",
    text: "Quiet house near Salzburg with a garden and room for a home office",
    listings: [
      { title: "Detached house", area: "Anif · 8 km", price: "€890,000", facts: "164 m² · garden · study", match: 95 },
      { title: "Townhouse with garden", area: "Wals-Siezenheim", price: "€740,000", facts: "138 m² · garden · loft office", match: 91 },
      { title: "Renovated farmhouse", area: "Elsbethen", price: "€960,000", facts: "182 m² · large plot", match: 86 },
    ],
    lead: [
      ["Budget", "Up to €950k"],
      ["Timing", "Moving in spring"],
      ["Next step", "Call with an agent booked"],
    ],
  },
  {
    chip: "Investment in Vienna",
    text: "Small investment flat in Vienna with good rental yield, near the U-Bahn",
    listings: [
      { title: "Studio, rented", area: "Wien · 1050", price: "€219,000", facts: "38 m² · U4 3 min · 4.1 % yield", match: 94 },
      { title: "2-room flat", area: "Wien · 1160", price: "€249,000", facts: "51 m² · U3 5 min · 3.9 % yield", match: 90 },
      { title: "New-build micro flat", area: "Wien · 1100", price: "€205,000", facts: "34 m² · U1 4 min · 3.7 % yield", match: 85 },
    ],
    lead: [
      ["Buyer", "Private investor"],
      ["Budget", "€200–250k, cash"],
      ["Next step", "Rental figures sent"],
    ],
  },
];

/** phases: 0 typing, 1 searching, 2 results, 3 qualified */
export function CaseDemo() {
  const [q, setQ] = useState(0);
  const [phase, setPhase] = useState(-1);
  const [typed, setTyped] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);

  const clear = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };

  const play = (i: number) => {
    clear();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setQ(i);
    const text = queries[i].text;
    if (reduced) {
      setTyped(text.length);
      setPhase(3);
      return;
    }
    setTyped(0);
    setPhase(0);
    const per = 22;
    for (let c = 1; c <= text.length; c++) timers.current.push(window.setTimeout(() => setTyped(c), c * per));
    const t0 = text.length * per + 250;
    timers.current.push(window.setTimeout(() => setPhase(1), t0));
    timers.current.push(window.setTimeout(() => setPhase(2), t0 + 1100));
    timers.current.push(window.setTimeout(() => setPhase(3), t0 + 2600));
  };

  // plays the first question once, when it scrolls into view
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          play(0);
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      clear();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const cur = queries[q];

  return (
    <div ref={ref} className="cd">
      <div className="cd-bar">
        <span className="flex gap-1.5" aria-hidden>
          <i className="ucapp-dot" />
          <i className="ucapp-dot" />
          <i className="ucapp-dot" />
        </span>
        <span className="truncate font-mono text-[0.6875rem] text-faint">property-search · AI assistant</span>
        <span className="cd-sample">Sample</span>
      </div>

      <div className="cd-body" aria-live="polite">
        <div className="cd-msg cd-ai">
          <span className="cd-ai-ico">
            <Sparkles className="size-3.5" />
          </span>
          <p>Describe the home you&apos;re looking for, in your own words.</p>
        </div>

        {phase >= 0 ? (
          <div className="cd-msg cd-user">
            <p>
              {cur.text.slice(0, typed)}
              {phase === 0 ? <span className="cd-caret" /> : null}
            </p>
          </div>
        ) : null}

        {phase === 1 ? (
          <p className="cd-searching">
            <span className="cd-spin" /> Searching 4,812 listings, ranking by what you said…
          </p>
        ) : null}

        {phase >= 2 ? (
          <div className="cd-results">
            <p className="cd-found">
              <Sparkles className="size-3.5" /> 3 homes match. Here&apos;s why each one fits.
            </p>
            <div className="cd-grid">
              {cur.listings.map((l, i) => (
                <div key={`${q}-${l.title}`} className="cd-card" style={{ "--i": i } as React.CSSProperties}>
                  <div className="cd-photo" aria-hidden>
                    <Home className="size-6" strokeWidth={1.5} />
                    <span className="cd-match">{l.match}% match</span>
                  </div>
                  <div className="p-3">
                    <p className="truncate text-[0.875rem] font-semibold">{l.title}</p>
                    <p className="mt-0.5 flex items-center gap-1 truncate text-xs text-faint">
                      <MapPin className="size-3 flex-shrink-0" /> {l.area}
                    </p>
                    <p className="mt-2 text-[0.9375rem] font-semibold tabular-nums">{l.price}</p>
                    <p className="mt-1 flex items-center gap-1 truncate text-xs text-muted-foreground">
                      {i === 2 ? <Ruler className="size-3 flex-shrink-0" /> : <BedDouble className="size-3 flex-shrink-0" />}
                      {l.facts}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {phase >= 3 ? (
          <div className="cd-lead">
            <p className="flex items-center gap-2 text-[0.8125rem] font-semibold">
              <span className="cd-lead-ico">
                <UserCheck className="size-3.5" />
              </span>
              Lead qualified · summary sent to the agent
            </p>
            <dl className="mt-3 grid gap-x-6 gap-y-1.5 text-[0.8125rem] sm:grid-cols-3">
              {cur.lead.map(([k, v]) => (
                <div key={k}>
                  <dt className="text-faint">{k}</dt>
                  <dd className="font-medium">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        ) : null}
      </div>

      <div className="cd-foot">
        <span className="text-xs text-faint max-sm:hidden">Try another:</span>
        <div className="flex flex-wrap gap-2">
          {queries.map((x, i) => (
            <button key={x.chip} type="button" onClick={() => play(i)} className={cn("cd-chip", i === q && phase >= 0 && "is-on")}>
              {i === q && phase === 3 ? <Check className="size-3" strokeWidth={3} /> : null}
              {x.chip}
            </button>
          ))}
        </div>
        <span className="cd-send" aria-hidden>
          <ArrowUp className="size-4" />
        </span>
      </div>
    </div>
  );
}
