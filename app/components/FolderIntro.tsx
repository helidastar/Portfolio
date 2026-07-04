"use client";

import { useCallback, useEffect, useState } from "react";

/* Full-screen intro: a manila folder that opens on click, then slides
   away to reveal the site. Shows once per browser session. */

type Phase = "hidden" | "closed" | "opening" | "leaving";

export default function FolderIntro() {
  const [phase, setPhase] = useState<Phase>("hidden");

  useEffect(() => {
    if (!sessionStorage.getItem("folder-intro-seen")) {
      setPhase("closed");
    }
  }, []);

  useEffect(() => {
    if (phase === "hidden") return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [phase]);

  const dismiss = useCallback((instant: boolean) => {
    sessionStorage.setItem("folder-intro-seen", "1");
    if (instant) {
      setPhase("hidden");
      return;
    }
    setPhase("opening");
    window.setTimeout(() => setPhase("leaving"), 750);
    window.setTimeout(() => setPhase("hidden"), 1500);
  }, []);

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

  const isOpening = phase === "opening" || phase === "leaving";
  const isLeaving = phase === "leaving";

  return (
    <div
      className={`fixed inset-0 z-[80] flex flex-col items-center justify-center bg-gradient-to-b from-blush via-cream to-cream transition-all duration-700 ease-in-out ${
        isLeaving ? "-translate-y-full opacity-90" : ""
      }`}
      aria-hidden={isOpening}
    >
      <p className="mb-10 text-xs font-bold uppercase tracking-[0.35em] text-olive">
        Charity Ricabo · {new Date().getFullYear()}
      </p>

      <button
        type="button"
        onClick={open}
        aria-label="Open my portfolio"
        className="group relative w-[340px] max-w-[85vw] cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-rose rounded-xl"
      >
        {/* Folder tab */}
        <span className="absolute -top-5 left-6 h-6 w-32 rounded-t-lg bg-[#e2c990]" />

        {/* Folder body */}
        <span className="relative block h-52 rounded-tl rounded-tr-xl rounded-b-xl bg-[#e2c990] shadow-[0_28px_48px_-24px_rgba(51,40,42,0.5)]">
          {/* Paper inside */}
          <span
            className={`absolute inset-x-4 top-2 flex h-44 flex-col gap-2 rounded-lg border border-ink/10 bg-cream p-4 text-left transition-transform duration-700 ${
              isOpening ? "-translate-y-14 -rotate-2" : ""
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
            className={`absolute inset-x-0 bottom-0 flex h-36 origin-bottom flex-col items-center justify-center rounded-xl border-t border-[#d3b87e] bg-[#ecd8a8] transition-transform duration-700 ${
              isOpening ? "[transform:perspective(700px)_rotateX(-35deg)]" : ""
            }`}
          >
            <span className="font-script text-6xl leading-none text-ink -mt-4">
              Portfolio
            </span>
            <span className="mt-3 inline-block -rotate-2 border border-ink/15 bg-cream px-4 py-1.5 font-mono text-[11px] tracking-wide text-ink shadow-sm">
              CHARITY RICABO · /cha/
            </span>
            <span className="absolute right-5 top-3 text-rose text-lg">✦</span>
            <span className="absolute left-5 bottom-3 text-olive text-sm">
              ✦
            </span>
          </span>
        </span>
      </button>

      <p className="mt-10 font-mono text-xs tracking-widest text-ink/50 group-hover:text-ink">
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
