import { Fragment } from "react";

/**
 * Splits a heading into masked words that rise into place, one after another,
 * when the surrounding Reveal arrives (or on load in the hero). Plain text for
 * assistive tech: the spans are inline and keep the spaces.
 */
export function Words({ text, start = 0 }: { text: string; start?: number }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="w">
            <span style={{ ["--wi" as string]: start + i }}>{w}</span>
          </span>
          {i < words.length - 1 && " "}
        </Fragment>
      ))}
    </>
  );
}
