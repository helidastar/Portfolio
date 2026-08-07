/* CSS-drawn digital product frames used as stand-ins for real project
   screenshots. Swap the frame contents for <Image> once shots exist. */

import Image from "next/image";

/* Browser chrome wrapped around a real screenshot. */
export function ScreenshotFrame({
  src,
  alt,
}: {
  src: string;
  alt: string;
}) {
  return (
    <div className="rounded-xl bg-void shadow-[0_24px_48px_-20px_rgba(255,94,168,0.4)] ring-1 ring-ink/10 overflow-hidden transition-transform duration-500 group-hover:-translate-y-2 group-hover:rotate-[-0.5deg]">
      <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-ink/10">
        <span className="size-2.5 rounded-full bg-rose/60" />
        <span className="size-2.5 rounded-full bg-blush" />
        <span className="size-2.5 rounded-full bg-olive/50" />
        <span className="ml-3 h-4 flex-1 max-w-40 rounded-full bg-ink/5" />
      </div>
      <div className="relative aspect-[1352/634] bg-ink/5">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(min-width: 768px) 560px, 90vw"
          className="object-cover object-top"
        />
      </div>
    </div>
  );
}

export function BrowserFrame({
  accent,
  soft,
}: {
  accent: string;
  soft: string;
}) {
  return (
    <div className="rounded-xl bg-void shadow-[0_24px_48px_-20px_rgba(255,94,168,0.4)] ring-1 ring-ink/10 overflow-hidden transition-transform duration-500 group-hover:-translate-y-2 group-hover:rotate-[-0.5deg]">
      <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-ink/10">
        <span className="size-2.5 rounded-full bg-rose/60" />
        <span className="size-2.5 rounded-full bg-blush" />
        <span className="size-2.5 rounded-full bg-olive/50" />
        <span className="ml-3 h-4 flex-1 max-w-40 rounded-full bg-ink/5" />
      </div>
      <div className="p-5 space-y-4">
        <div className="flex items-center justify-between">
          <div className="h-3 w-14 rounded-full" style={{ background: accent }} />
          <div className="flex gap-2">
            <span className="h-2.5 w-8 rounded-full bg-ink/15" />
            <span className="h-2.5 w-8 rounded-full bg-ink/15" />
            <span className="h-2.5 w-8 rounded-full bg-ink/15" />
          </div>
        </div>
        <div
          className="rounded-lg px-5 py-7 space-y-3"
          style={{ background: soft }}
        >
          <div className="h-4 w-4/5 rounded-full bg-ink/70" />
          <div className="h-4 w-3/5 rounded-full bg-ink/70" />
          <div className="h-2.5 w-2/3 rounded-full bg-ink/25" />
          <div
            className="mt-4 h-7 w-24 rounded-full"
            style={{ background: accent }}
          />
        </div>
        <div className="grid grid-cols-3 gap-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="rounded-lg bg-ink/5 p-3 space-y-2">
              <div
                className="size-5 rounded-full"
                style={{ background: accent, opacity: 0.7 }}
              />
              <div className="h-2 w-full rounded-full bg-ink/20" />
              <div className="h-2 w-2/3 rounded-full bg-ink/15" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function TerminalFrame({
  accent,
  soft,
}: {
  accent: string;
  soft: string;
}) {
  return (
    <div className="rounded-xl bg-[#050310] shadow-[0_24px_48px_-20px_rgba(255,94,168,0.45)] ring-1 ring-ink/15 overflow-hidden transition-transform duration-500 group-hover:-translate-y-2 group-hover:rotate-[0.5deg]">
      <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-ink/10">
        <span className="size-2.5 rounded-full bg-rose/70" />
        <span className="size-2.5 rounded-full bg-blush/70" />
        <span className="size-2.5 rounded-full bg-olive/70" />
        <span className="ml-3 h-3 w-28 rounded-full bg-ink/10" />
      </div>
      <div className="p-5 font-mono text-[11px] leading-relaxed space-y-2">
        <div className="flex gap-2 items-center">
          <span style={{ color: accent }}>&gt;</span>
          <span className="h-2.5 w-32 rounded-full bg-ink/40" />
        </div>
        <div className="flex gap-2 items-center pl-4">
          <span className="h-2.5 w-44 rounded-full bg-ink/20" />
        </div>
        <div className="flex gap-2 items-center pl-4">
          <span className="h-2.5 w-36 rounded-full bg-ink/20" />
        </div>
        <div
          className="mt-3 rounded-md px-4 py-3 space-y-2"
          style={{ background: `${soft}22` }}
        >
          <div className="flex justify-between">
            <span className="h-2.5 w-24 rounded-full" style={{ background: soft, opacity: 0.6 }} />
            <span className="h-2.5 w-10 rounded-full" style={{ background: accent }} />
          </div>
          <div className="flex justify-between">
            <span className="h-2.5 w-28 rounded-full bg-ink/25" />
            <span className="h-2.5 w-10 rounded-full bg-ink/25" />
          </div>
          <div className="flex justify-between">
            <span className="h-2.5 w-20 rounded-full bg-ink/25" />
            <span className="h-2.5 w-10 rounded-full bg-ink/25" />
          </div>
        </div>
        <div className="flex gap-2 items-center pt-1">
          <span style={{ color: accent }}>&gt;</span>
          <span className="h-2.5 w-16 rounded-full bg-ink/40" />
          <span className="inline-block h-3 w-1.5 animate-pulse" style={{ background: accent }} />
        </div>
      </div>
    </div>
  );
}

export function PhoneFrame({
  accent,
  soft,
}: {
  accent: string;
  soft: string;
}) {
  return (
    <div className="mx-auto w-44 sm:w-48 rounded-[2rem] bg-void p-2 shadow-[0_24px_48px_-20px_rgba(255,94,168,0.45)] ring-1 ring-ink/10 transition-transform duration-500 group-hover:-translate-y-2 group-hover:rotate-[1deg]">
      <div
        className="rounded-[1.6rem] overflow-hidden"
        style={{ background: soft }}
      >
        <div className="flex justify-center pt-2">
          <span className="h-1.5 w-14 rounded-full bg-ink/20" />
        </div>
        <div className="p-4 space-y-3">
          <div className="flex items-center gap-2">
            <span
              className="size-7 rounded-full"
              style={{ background: accent }}
            />
            <div className="space-y-1.5">
              <div className="h-2 w-16 rounded-full bg-ink/50" />
              <div className="h-1.5 w-10 rounded-full bg-ink/25" />
            </div>
          </div>
          <div className="rounded-xl bg-ink/10 px-3 py-5 space-y-2">
            <div className="h-3 w-4/5 rounded-full bg-ink/60" />
            <div className="h-3 w-3/5 rounded-full bg-ink/60" />
            <div className="h-1.5 w-2/3 rounded-full bg-ink/25" />
          </div>
          <div className="flex gap-2">
            <div
              className="h-6 flex-1 rounded-full"
              style={{ background: accent }}
            />
            <div className="h-6 w-6 rounded-full bg-ink/10" />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="h-14 rounded-xl bg-ink/10" />
            <div
              className="h-14 rounded-xl"
              style={{ background: accent, opacity: 0.5 }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
