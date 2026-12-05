# AP13 design system: "Line"

Built with the frontend-design (Anthropic) and frontend-design-deslop (samber) skills.
The repo-root DESIGN.md is an unrelated reference spec; this file is AP13's.

## Discovery
- Artifact: marketing site for a one-person AI integration and automation studio. Primary action: book a 30-minute call.
- Audience: owners and operators of small and mid-size EU/US companies, not engineers.
- Adjectives: precise, calm, systematic, trustworthy, quietly technical.
- Essence: "work, routed cleanly".
- Client constraints: light background, cyan, "futuristic AI system / platform" feel. Rejected: dark-and-dim, editorial paper/serif, brutalist.

## Aesthetic commitment
Borrowed system: the schematic transit map (Vignelli 1972 NYC subway diagram, Beck's London Underground map).
An automation is a route: a thick line, stations for each step, 45-degree turns only.
Defining trait: structure comes from lines, stations and rules, not from cards.
Signature move: colour encodes who acts. Cyan line = the system does it. Orange station = a person signs off.
Every diagram on the site uses this, so "a human approves what matters" is shown, not claimed.

Refused defaults: gradient text, mono all-caps eyebrows above every heading, icon-tile cards,
bento card grids, glow and dot-grid backgrounds, pulsing dots, fade-up on every section, hover-lift on every card.

## Type (scale 1.333, base 16px)
- Display: Archivo, expanded width (wdth 112), weight 650, tracking -0.015em. Signage voice.
- Body: IBM Plex Sans 400/500/600, 16/1.6, measure under 70ch.
- Data only (times, days, euros in diagrams): IBM Plex Mono, normal case.
- Steps: 12, 14, 16, 21, 28, 38, 50, 67.

## Colour (OKLCH, 60-30-10)
- bg oklch(0.99 0.003 220) #fbfcfc · surface oklch(0.965 0.006 220) #f1f4f5
- ink oklch(0.22 0.025 240) #101c26 · muted oklch(0.48 0.02 240) #56656f · rule oklch(0.89 0.008 220) #dae0e3
- line (cyan, brand) oklch(0.68 0.13 212) #0aa3c2 · line-ink (text-safe cyan) oklch(0.5 0.1 220) #0b6f8a
- human (orange) oklch(0.7 0.17 48) #f0782b · human-ink oklch(0.55 0.15 45) #b4501a
- One ink band per page at most (case file, CTA). No gradients, no glows.

## Shape, depth, motion
- Radius: 4px (panels, inputs) and full pill (buttons, station labels). Nothing else.
- Depth: 1px rules and surface steps only. No drop shadows.
- Motion: one orchestrated moment, the hero route running step by step. Everything else is a response to the user
  (row hover tint, arrow nudge, accordion). Under 250ms, ease-out, transform/opacity only. Reduced motion shows the finished state.

## Slop audit
See commit message of the "Line" redesign for the checklist result.
