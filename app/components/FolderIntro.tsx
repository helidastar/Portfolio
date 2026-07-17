"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/* Full-screen intro: a skeuomorphic manila folder that floats, tilts
   toward the cursor, peeks open on hover, and opens on click before
   sliding away to reveal the site. Shows on every page load. */

type Phase = "hidden" | "closed" | "opening" | "leaving";

const NOISE =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='matrix' values='0 0 0 0 0.2 0 0 0 0 0.16 0 0 0 0 0.16 0 0 0 0.05 0'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)'/%3E%3C/svg%3E\")";

const sparkles = [
  { top: "8%", left: "12%", size: 18, delay: 0 },
  { top: "16%", left: "78%", size: 24, delay: 0.7 },
  { top: "28%", left: "6%", size: 14, delay: 1.4 },
  { top: "12%", left: "45%", size: 12, delay: 2.1 },
  { top: "34%", left: "90%", size: 16, delay: 0.4 },
  { top: "55%", left: "8%", size: 22, delay: 1.8 },
  { top: "62%", left: "85%", size: 14, delay: 1.1 },
  { top: "74%", left: "20%", size: 12, delay: 2.5 },
  { top: "80%", left: "65%", size: 20, delay: 0.9 },
  { top: "88%", left: "38%", size: 14, delay: 1.6 },
  { top: "45%", left: "70%", size: 10, delay: 2.8 },
  { top: "68%", left: "48%", size: 11, delay: 0.2 },
];

export default function FolderIntro() {
  const [phase, setPhase] = useState<Phase>("hidden");
  const tiltRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    setPhase("closed");
  }, []);

  useEffect(() => {
    if (phase === "hidden") return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [phase]);

  const revealSite = useCallback(() => {
    const site = document.getElementById("site");
    if (!site) return;
    site.classList.remove("site-reveal");
    // Force reflow so the animation restarts cleanly.
    void site.offsetWidth;
    site.classList.add("site-reveal");
  }, []);

  const dismiss = useCallback(
    (instant: boolean) => {
      if (instant) {
        setPhase("hidden");
        return;
      }
      setPhase("opening");
      // Start the center spread as the folder lifts away.
      window.setTimeout(revealSite, 850);
      window.setTimeout(() => setPhase("leaving"), 850);
      window.setTimeout(() => setPhase("hidden"), 1650);
    },
    [revealSite]
  );

  useEffect(() => {
    if (phase !== "closed") return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismiss(true);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [phase, dismiss]);

  if (phase === "hidden") return null;

  const open = () => {
    if (phase !== "closed") return;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    dismiss(reduced);
  };

  const handleMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (phase !== "closed" || !tiltRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    tiltRef.current.style.transform = `perspective(900px) rotateY(${(
      x * 10
    ).toFixed(1)}deg) rotateX(${(-y * 10).toFixed(1)}deg)`;
  };

  const handleLeave = () => {
    if (tiltRef.current) tiltRef.current.style.transform = "";
  };

  const isOpening = phase === "opening" || phase === "leaving";
  const isLeaving = phase === "leaving";

  return (
    <div
      className={`fixed inset-0 z-[80] flex flex-col items-center justify-center bg-gradient-to-b from-blush via-cream to-cream transition-all duration-700 ease-in-out ${
        isLeaving ? "-translate-y-full opacity-90" : ""
      }`}
      aria-hidden={isOpening}
    >
      {/* Paper-grain texture over the whole backdrop */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60 mix-blend-multiply"
        style={{ backgroundImage: NOISE }}
      />

      {sparkles.map((s, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="sparkle"
          style={{
            top: s.top,
            left: s.left,
            fontSize: s.size,
            animationDelay: `${s.delay}s`,
          }}
        >
          ✦
        </span>
      ))}

      <p className="mb-12 text-xs font-bold uppercase tracking-[0.35em] text-olive">
        Charity Ricabo · {new Date().getFullYear()}
      </p>

      <div className="relative">
        {/* Ground shadow (stays put while the folder floats) */}
        <span
          aria-hidden="true"
          className="folder-shadow absolute -bottom-10 inset-x-8 h-6 rounded-[50%] bg-ink/30 blur-lg"
        />

        <button
          type="button"
          onClick={open}
          onMouseMove={handleMove}
          onMouseLeave={handleLeave}
          aria-label="Open my portfolio"
          className={`group relative block w-[340px] max-w-[85vw] cursor-pointer rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-rose ${
            isOpening ? "" : "folder-float"
          }`}
        >
          <span
            ref={tiltRef}
            className="block transition-transform duration-300 ease-out [transform-style:preserve-3d]"
          >
            {/* Folder tab */}
            <span className="absolute -top-6 left-6 flex h-7 w-36 items-start justify-center rounded-t-lg bg-gradient-to-b from-[#dcc086] to-[#d2b26b] pt-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.4)]">
              <span className="font-mono text-[10px] tracking-[0.25em] text-ink/45">
                CHA-{new Date().getFullYear()}
              </span>
            </span>

            {/* Folder back panel */}
            <span className="relative block h-56 rounded-tl rounded-tr-xl rounded-b-xl bg-gradient-to-b from-[#d8ba7c] to-[#c9a95f] shadow-[0_30px_50px_-22px_rgba(51,40,42,0.55),inset_0_10px_14px_-10px_rgba(51,40,42,0.35)]">
              {/* Paper stack inside */}
              <span
                className={`absolute inset-x-9 top-1 block h-44 -rotate-2 rounded-md border border-ink/10 bg-blush shadow-sm transition-transform duration-700 ${
                  isOpening
                    ? "-translate-y-24 -rotate-6"
                    : "group-hover:-translate-y-2.5"
                }`}
                style={{ transitionDelay: isOpening ? "120ms" : "0ms" }}
              />
              <span
                className={`absolute inset-x-7 top-2 block h-44 rotate-1 rounded-md border border-ink/10 bg-white shadow-sm transition-transform duration-700 ${
                  isOpening
                    ? "-translate-y-20 rotate-3"
                    : "group-hover:-translate-y-1.5"
                }`}
                style={{ transitionDelay: isOpening ? "60ms" : "0ms" }}
              />
              <span
                className={`absolute inset-x-5 top-3 flex h-44 flex-col gap-2 rounded-md border border-ink/10 bg-cream p-4 text-left shadow-sm transition-transform duration-700 ${
                  isOpening
                    ? "-translate-y-14 -rotate-2"
                    : "group-hover:-translate-y-1"
                }`}
              >
                <span className="font-mono text-[11px] text-ink/50">
                  inside: about · work · resume…
                </span>
                <span className="block h-1.5 w-3/4 rounded-full bg-blush" />
                <span className="block h-1.5 w-1/2 rounded-full bg-petal" />
                <span className="block h-1.5 w-2/3 rounded-full bg-blush" />
              </span>

              {/* Folder flap (front) */}
              <span
                className={`absolute inset-x-0 bottom-0 flex h-[9.5rem] origin-bottom flex-col items-center justify-center rounded-xl bg-gradient-to-b from-[#f0ddb2] via-[#e8d09a] to-[#dcbf82] shadow-[inset_0_1px_0_rgba(255,255,255,0.55),inset_0_-2px_4px_rgba(51,40,42,0.15),0_-4px_10px_-6px_rgba(51,40,42,0.2)] transition-transform duration-700 ${
                  isOpening
                    ? "[transform:perspective(700px)_rotateX(-38deg)]"
                    : "group-hover:[transform:perspective(700px)_rotateX(-10deg)]"
                }`}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-xl opacity-70 mix-blend-multiply"
                  style={{ backgroundImage: NOISE }}
                />
                <span className="font-script text-6xl leading-none text-ink -mt-3 [text-shadow:0_1px_0_rgba(255,255,255,0.5)]">
                  Portfolio
                </span>
                <span className="mt-3 inline-block -rotate-2 border border-ink/15 bg-cream px-4 py-1.5 font-mono text-[11px] tracking-wide text-ink shadow-[0_3px_6px_-3px_rgba(51,40,42,0.4)]">
                  CHARITY RICABO · /cha/
                </span>
                <span className="absolute right-5 top-3 text-rose text-lg">
                  ✦
                </span>
                <span className="absolute left-5 bottom-3 text-olive text-sm">
                  ✦
                </span>
              </span>
            </span>
          </span>
        </button>
      </div>

      <p className="mt-14 font-mono text-xs tracking-widest text-ink/50">
        {isOpening ? "opening…" : "[ click the folder to open ]"}
      </p>

      <button
        type="button"
        onClick={() => dismiss(true)}
        className="absolute bottom-6 right-6 font-mono text-xs text-ink/40 hover:text-rose transition-colors"
      >
        skip intro →
      </button>
    </div>
  );
}
