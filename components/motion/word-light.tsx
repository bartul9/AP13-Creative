"use client";

/**
 * Word-by-word scroll lighting (Apple-style). The scene is taller than the
 * viewport and pins its statement; each word's opacity is a pure CSS function
 * of the scene's --pin progress and the word's index, so no per-word JS runs
 * while scrolling.
 */

import { Scene } from "@/components/motion/scene";

type WordLightProps = {
  eyebrow: string;
  text: string;
  /** words (lower-case, punctuation stripped) to render in brand ink */
  accent?: string[];
};

export function WordLight({ eyebrow, text, accent = [] }: WordLightProps) {
  const words = text.split(" ");
  return (
    <Scene scene="manifesto" className="word-light-scene theme-dark relative">
      {/* depth-0: faint grid */}
      <div className="layer depth-0 pointer-events-none absolute inset-0" data-depth="0" aria-hidden="true">
        <div className="manifesto-grid absolute inset-0" />
      </div>
      {/* depth-1: glow that brightens with progress */}
      <div className="layer depth-1 pointer-events-none absolute inset-0" data-depth="1" aria-hidden="true">
        <div className="manifesto-glow absolute left-1/2 top-1/2 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full" />
      </div>

      <div className="word-light-sticky">
        <div className="section-shell relative" data-depth="4">
          <p className="eyebrow mb-8">{eyebrow}</p>
          <p
            className="max-w-5xl font-display text-3xl font-medium leading-[1.18] tracking-tight sm:text-4xl md:text-[3.4rem]"
            aria-label={text}
          >
            {words.map((w, i) => {
              const key = w.toLowerCase().replace(/[^a-z0-9]/g, "");
              return (
                <span key={i} aria-hidden="true">
                  <span
                    className={accent.includes(key) ? "lit-word lit-accent" : "lit-word"}
                    style={{ ["--i" as string]: i, ["--n" as string]: words.length }}
                  >
                    {w}
                  </span>{" "}
                </span>
              );
            })}
          </p>
        </div>
      </div>
    </Scene>
  );
}
