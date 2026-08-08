"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/* Site nav with the current section marked.

   A section counts as current once it crosses a band through the middle of
   the viewport, so the highlight changes when a section actually fills the
   screen rather than the instant its top edge appears. */

const SECTIONS = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "resume", label: "Resume" },
];

export default function Nav() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (!onHome) return;

    const targets = SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );
    if (!targets.length) return;

    const seen = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) seen.add(e.target.id);
          else seen.delete(e.target.id);
        });
        /* Keep document order so overlapping sections resolve predictably. */
        const current = SECTIONS.find((s) => seen.has(s.id));
        setActive(current ? current.id : null);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );

    targets.forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, [onHome]);

  /* Every case study lives under the work section. */
  const current = onHome ? active : pathname.startsWith("/work") ? "work" : null;

  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-cream/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="group flex items-center gap-2.5 font-serif text-lg tracking-tight"
        >
          <Image
            src="/logo-star.png"
            alt=""
            width={36}
            height={34}
            priority
            className="logo-star size-9 transition-transform duration-500 group-hover:rotate-12"
          />
          Charity Ricabo<span className="text-rose">.</span>
        </Link>

        <div className="flex items-center gap-5 text-[11px] font-semibold uppercase tracking-[0.2em] sm:gap-8 sm:text-xs">
          {SECTIONS.map((s) => {
            const on = current === s.id;
            return (
              <a
                key={s.id}
                href={`/#${s.id}`}
                aria-current={on ? "true" : undefined}
                className={`nav-link relative transition-colors ${
                  on ? "is-current text-rose" : "hover:text-rose"
                }`}
              >
                {s.label}
              </a>
            );
          })}
          <a
            href="/#contact"
            className="hidden rounded-full bg-rose px-4 py-2 text-cream transition-colors hover:bg-petal sm:inline-block"
          >
            Contact
          </a>
        </div>
      </nav>
    </header>
  );
}
