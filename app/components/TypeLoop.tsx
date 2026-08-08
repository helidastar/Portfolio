"use client";

import { useEffect, useState } from "react";

/* Types the headline out, holds, erases, and starts again.

   The real sentence is always in the DOM for screen readers and search
   engines; the animated copy is decorative and hidden from both, so the
   heading never reads as a half-finished word. */

const LINE_ONE = "From code";
const LINE_TWO = "to circuits";
const FULL = `${LINE_ONE} ${LINE_TWO}`;
/* Where the pink starts on the second line — "to " stays in the base colour. */
const ACCENT_AT = "to ".length;

const TYPE_MS = 75;
const ERASE_MS = 38;
const HOLD_FULL_MS = 2000;
const HOLD_EMPTY_MS = 500;

export default function TypeLoop() {
  const [count, setCount] = useState(FULL.length);
  const [erasing, setErasing] = useState(false);
  const [animate, setAnimate] = useState(false);

  /* Start from the finished sentence, and only begin looping if motion is
     welcome — so the first paint matches the server and nobody sees a jump. */
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setCount(0);
    setAnimate(true);
  }, []);

  useEffect(() => {
    if (!animate) return;

    if (!erasing && count === FULL.length) {
      const t = setTimeout(() => setErasing(true), HOLD_FULL_MS);
      return () => clearTimeout(t);
    }
    if (erasing && count === 0) {
      const t = setTimeout(() => setErasing(false), HOLD_EMPTY_MS);
      return () => clearTimeout(t);
    }

    const t = setTimeout(
      () => setCount((c) => c + (erasing ? -1 : 1)),
      erasing ? ERASE_MS : TYPE_MS,
    );
    return () => clearTimeout(t);
  }, [animate, count, erasing]);

  /* Split the typed slice back across the two lines. */
  const typed = FULL.slice(0, count);
  const one = typed.slice(0, Math.min(count, LINE_ONE.length));
  const two = count > LINE_ONE.length + 1 ? typed.slice(LINE_ONE.length + 1) : "";
  const caretOnLineOne = count <= LINE_ONE.length;

  return (
    <>
      <span className="sr-only">{FULL}</span>

      <span aria-hidden="true" className="block">
        <span className="block">
          {one}
          {caretOnLineOne && <Caret />}
          {/* Holds the line open so the block never collapses to zero height */}
          {!one && <span className="invisible">{LINE_ONE}</span>}
        </span>
        <span className="block">
          {two.slice(0, ACCENT_AT)}
          <span className="text-rose">{two.slice(ACCENT_AT)}</span>
          {!caretOnLineOne && <Caret />}
          {!two && <span className="invisible">{LINE_TWO}</span>}
        </span>
      </span>
    </>
  );
}

function Caret() {
  return (
    <span
      aria-hidden="true"
      className="type-caret ml-1.5 inline-block w-[0.06em] self-stretch bg-rose align-baseline"
    />
  );
}
