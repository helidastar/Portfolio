import Image from "next/image";
import Star from "./Star";

/* Arch-framed hero portrait.
   Swap /cha.png for a sharp portrait — the frame crops to 3:4, centred. */

export default function ProfileCard() {
  return (
    <div className="group relative w-56 sm:w-72 md:w-[19rem]">
      {/* Same graph paper as the hero text, sized to the portrait. */}
      <span aria-hidden="true" className="grid-paper grid-paper-photo" />

      <Star
        size={26}
        className="logo-star pointer-events-none absolute -left-4 top-8 z-10 md:-left-6"
      />

      {/* Sits straight, and only comes to life under the cursor: a small tilt,
          a lift, and a warmer glow. */}
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-t-full rounded-b-3xl bg-gradient-to-b from-nebula via-void to-void ring-1 ring-ink/15 shadow-[0_40px_80px_-30px_rgba(255,94,168,0.5)] transition-[rotate,translate,scale,box-shadow] duration-500 ease-out group-hover:-translate-y-2 group-hover:rotate-[-3deg] group-hover:scale-[1.02] group-hover:shadow-[0_50px_90px_-28px_rgba(255,94,168,0.75)] motion-reduce:transition-none motion-reduce:rotate-0 motion-reduce:translate-y-0 motion-reduce:scale-100">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(120%_80%_at_50%_0%,rgba(255,94,168,0.28),transparent_60%),radial-gradient(100%_70%_at_20%_100%,rgba(169,139,255,0.24),transparent_65%)]"
        />
        <Image
          src="/cha.png"
          alt="Charity Ricabo"
          fill
          priority
          sizes="(min-width: 768px) 304px, (min-width: 640px) 288px, 224px"
          className="object-cover"
        />
      </div>
    </div>
  );
}
