"use client";

import { useState } from "react";
import Reveal from "./Reveal";
import Star from "./Star";
import TypeLoop from "./TypeLoop";

/* The hero column is a single card that turns over in place: the intro on the
   front, a grid of basic info on the back. No overlay — the page keeps its
   shape and the card just shows its other side. */

/* ─── FILL THESE IN ──────────────────────────────────────────────────────
   Replace each `null` with your answer, in quotes. Anything still null shows
   a muted dash instead of filler text, so nothing reads as unfinished if you
   leave one out. Add or remove rows freely — the grid adjusts. */
const info: { label: string; value: string | null }[] = [
  { label: "Full name", value: "Charity Tiongson Ricabo" },
  { label: "Goes by", value: "ChaCha, Chet, Chai, Rye" },
  { label: "Gender", value: "Female" },
  { label: "Date of birth", value: "June 18, 2005" },
  { label: "MBTI", value: "INFJ-T (Advocate)" },
  { label: "Address", value: "City of Naga, Cebu, Philippines" },
  { label: "Course & year", value: "4th year, BS Computer Engineering" },
  { label: "School", value: "Cebu Institute of Technology — University" },
  { label: "Languages", value: "English, Filipino, Cebuano" },
  { label: "Interests", value: "Painting, Reading, Cats, Photography" },
  { label: "Email", value: "chrdy.4u@gmail.com" },
];
/* ────────────────────────────────────────────────────────────────────── */

export default function HeroCard() {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="flip-card relative">
      {/* Engineering graph paper behind the text. It sits outside the card, so
          it holds still while the card turns against it. */}
      <span aria-hidden="true" className="grid-paper" />

      <div className={`flip-card-inner ${flipped ? "is-flipped" : ""}`}>
        {/* ── Front: the intro ───────────────────────────────────────── */}
        <div className="flip-card-face" inert={flipped ? true : undefined}>
          <div className="flip-card-panel">
            <Reveal>
              <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-ink/75">
                <span aria-hidden="true" className="h-px w-8 bg-rose" />
                Student Developer & Aspiring Engineer
              </p>
            </Reveal>

            <Reveal delay={80}>
              <h1 className="mt-7 font-serif text-[2.125rem] leading-[1.05] tracking-[-0.02em] sm:text-5xl md:text-6xl">
                <TypeLoop />
              </h1>
            </Reveal>

            <Reveal delay={140}>
              <p className="mt-7 max-w-[34ch] text-base leading-relaxed text-ink/80">
                Hello! My Name is Cha, I’m a Computer Engineering student who 
                builds web apps and also works on Arduino projects for school and 
                personal interest.
              </p>
            </Reveal>

            <Reveal delay={200}>
              <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-3">
                <button
                  type="button"
                  onClick={() => setFlipped(true)}
                  className="rounded-full bg-rose px-7 py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-cream transition-colors hover:bg-petal"
                >
                  About me
                </button>
                <p className="text-xs text-ink/65">
                  Click the button to see my basic info on the back of this card.
                </p>
              </div>
            </Reveal>

            <Reveal delay={280}>
              <a
                href="#work"
                className="mt-10 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-ink/65 transition-colors hover:text-rose"
              >
                Scroll
                <span aria-hidden="true" className="scroll-cue">
                  ↓
                </span>
              </a>
            </Reveal>
          </div>
        </div>

        {/* ── Back: basic info, on the reverse of the same panel ──────── */}
        <div
          className="flip-card-face flip-card-back"
          inert={flipped ? undefined : true}
        >
          <div className="flip-card-panel flex h-full flex-col">
            <div className="flex items-center gap-3">
              <Star size={26} className="logo-star" />
              <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-olive">
                Basic info
              </p>
            </div>

            <dl className="mt-6 grid flex-1 content-start gap-x-8 sm:grid-cols-2">
              {info.map((f) => (
                <div
                  key={f.label}
                  className="flex items-baseline justify-between gap-4 border-b border-ink/10 py-2.5"
                >
                  <dt className="shrink-0 text-[10px] font-bold uppercase tracking-[0.16em] text-ink/50">
                    {f.label}
                  </dt>
                  <dd
                    className={`text-right text-sm ${
                      f.value ? "text-ink/90" : "text-ink/30"
                    }`}
                  >
                    {f.value ?? "—"}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
              <button
                type="button"
                onClick={() => setFlipped(false)}
                className="rounded-full bg-rose px-7 py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-cream transition-colors hover:bg-petal"
              >
                Back
              </button>
              <a
                href="#contact"
                className="text-[11px] font-bold uppercase tracking-[0.18em] text-ink/65 transition-colors hover:text-rose"
              >
                Get in touch
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
