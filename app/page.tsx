import Reveal from "./components/Reveal";
import { BrowserFrame, PhoneFrame } from "./components/Mockups";

const palette = {
  cream: "#f9f6f4",
  blush: "#eacfd9",
  petal: "#f2cecd",
  rose: "#ce8f9e",
  olive: "#818455",
};

const services = [
  "Digital Marketing",
  "UI/UX Design",
  "Corporate Web Concepting",
  "Brand Identity",
  "Landing Pages",
  "Social Media Templates",
];

const projects = [
  {
    title: "Mộc — Heritage Art Book",
    category: "Brand Identity · Social Campaign",
    year: "2026",
    description:
      "Campaign identity and a full social template kit for a Vietnamese art book launch, translating traditional palettes into a modern digital system.",
    surface: palette.blush,
    accent: palette.rose,
    soft: palette.cream,
    frame: "phone",
  },
  {
    title: "Atlas & Co.",
    category: "Corporate Web Concept",
    year: "2025",
    description:
      "A concept-to-wireframe engagement for a consulting firm: information architecture, landing page breakdowns, and a conversion-first component library.",
    surface: palette.petal,
    accent: palette.olive,
    soft: palette.cream,
    frame: "browser",
  },
  {
    title: "Bloom Skincare",
    category: "Landing Page · Digital Marketing",
    year: "2025",
    description:
      "Product launch landing page with an A/B-tested hero, email capture flow, and ad creative system that kept the brand voice intact across channels.",
    surface: "#eef0e3",
    accent: palette.rose,
    soft: palette.blush,
    frame: "browser",
  },
  {
    title: "Verde Collective",
    category: "UI/UX Design",
    year: "2024",
    description:
      "Mobile app UX for a community marketplace — research, flows, and a high-fidelity UI kit built for handoff and fast iteration.",
    surface: palette.blush,
    accent: palette.olive,
    soft: palette.petal,
    frame: "phone",
  },
];

const experience = [
  {
    role: "Digital Marketing & Design Lead",
    place: "Freelance / Independent",
    period: "2024 — Present",
    detail:
      "Strategy-led brand, web, and campaign work for small businesses and cultural projects.",
  },
  {
    role: "UI/UX Designer",
    place: "Studio Placeholder",
    period: "2022 — 2024",
    detail:
      "Owned end-to-end product design: research, wireframes, high-fidelity UI, and dev handoff.",
  },
  {
    role: "Marketing Associate",
    place: "Company Placeholder",
    period: "2020 — 2022",
    detail:
      "Ran social content systems and landing page experiments across paid and organic channels.",
  },
];

const skills = [
  "Brand Strategy",
  "UI/UX Design",
  "Figma",
  "Wireframing & Prototyping",
  "Landing Page CRO",
  "Social Media Systems",
  "Content Strategy",
  "Copywriting",
  "Design Systems",
  "Adobe Creative Suite",
];

function SectionHeader({ index, label }: { index: string; label: string }) {
  return (
    <div className="flex items-center gap-4 mb-10 md:mb-14">
      <span className="font-serif text-rose text-lg">{index}</span>
      <h2 className="text-xs font-bold uppercase tracking-[0.3em]">{label}</h2>
      <span className="h-px flex-1 bg-ink/15" />
    </div>
  );
}

export default function Home() {
  return (
    <main className="flex-1">
      {/* Nav */}
      <header className="sticky top-0 z-50 bg-cream/80 backdrop-blur-md border-b border-ink/10">
        <nav className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
          <a href="#top" className="font-serif text-lg tracking-tight">
            Charity Ricabo<span className="text-rose">.</span>
          </a>
          <div className="flex items-center gap-5 sm:gap-8 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em]">
            <a href="#about" className="hover:text-rose transition-colors">
              About
            </a>
            <a href="#work" className="hover:text-rose transition-colors">
              Work
            </a>
            <a href="#resume" className="hover:text-rose transition-colors">
              Resume
            </a>
            <a
              href="#contact"
              className="hidden sm:inline-block rounded-full bg-ink text-cream px-4 py-2 hover:bg-olive transition-colors"
            >
              Contact
            </a>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section id="top" className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute -top-24 -right-24 size-96 rounded-full blur-3xl opacity-60"
          style={{ background: palette.blush }}
        />
        <div
          className="pointer-events-none absolute top-40 -left-32 size-80 rounded-full blur-3xl opacity-50"
          style={{ background: palette.petal }}
        />
        <div className="relative mx-auto max-w-6xl px-6 pt-24 pb-20 md:pt-36 md:pb-28">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[0.35em] text-olive mb-6">
              Digital Marketing · UI/UX · Brand Identity
            </p>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="font-serif text-5xl sm:text-7xl md:text-8xl leading-[1.02] tracking-tight">
              Design that looks
              <br />
              beautiful <span className="italic text-rose">and</span>
              <br />
              <span className="hero-name text-cream">means business.</span>
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <div className="mt-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-8">
              <p className="max-w-md text-base md:text-lg leading-relaxed text-ink/70">
                I&apos;m <strong className="text-ink">Charity Ricabo</strong> —
                I bridge creative craft and marketing practicality: brand
                identities, corporate web concepts, and campaigns built to
                convert.
              </p>
              <div className="flex gap-3">
                <a
                  href="#work"
                  className="rounded-full bg-ink text-cream px-6 py-3 text-xs font-bold uppercase tracking-[0.2em] hover:bg-olive transition-colors"
                >
                  View work
                </a>
                <a
                  href="#contact"
                  className="rounded-full border border-ink/25 px-6 py-3 text-xs font-bold uppercase tracking-[0.2em] hover:border-rose hover:text-rose transition-colors"
                >
                  Get in touch
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Services marquee */}
      <div className="bg-olive text-cream overflow-hidden py-4 -rotate-1 my-2">
        <div className="marquee-track flex w-max whitespace-nowrap">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0">
              {services.map((s) => (
                <span
                  key={`${copy}-${s}`}
                  className="mx-6 text-sm font-semibold uppercase tracking-[0.25em] flex items-center gap-12"
                >
                  {s} <span className="text-blush">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* About */}
      <section id="about" className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <SectionHeader index="01" label="About me" />
        <div className="grid md:grid-cols-2 gap-12 md:gap-20">
          <Reveal>
            <h3 className="font-serif text-3xl md:text-5xl leading-tight tracking-tight">
              Grounded strategy,{" "}
              <span className="italic text-rose">elegant</span> execution.
            </h3>
          </Reveal>
          <Reveal delay={120}>
            <div className="space-y-5 text-ink/75 leading-relaxed">
              <p>
                I work at the intersection of digital marketing and design —
                the place where a brand stops being just beautiful and starts
                being effective. My projects range from cultural work rooted in
                traditional Vietnamese art to sharp, corporate web concepts for
                growing businesses.
              </p>
              <p>
                Whether it&apos;s a landing page breakdown, a social template
                system, or a full identity, I bring the same approach:
                structured thinking, editorial taste, and an obsession with the
                details that make people trust a brand.
              </p>
              <dl className="grid grid-cols-2 gap-6 pt-4">
                <div>
                  <dt className="text-xs font-bold uppercase tracking-[0.25em] text-olive">
                    Based in
                  </dt>
                  <dd className="mt-1 font-serif text-lg">Philippines</dd>
                </div>
                <div>
                  <dt className="text-xs font-bold uppercase tracking-[0.25em] text-olive">
                    Focus
                  </dt>
                  <dd className="mt-1 font-serif text-lg">
                    Marketing × Design
                  </dd>
                </div>
              </dl>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Work */}
      <section id="work" className="mx-auto max-w-6xl px-6 pb-24 md:pb-32">
        <SectionHeader index="02" label="Selected work" />
        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={(i % 2) * 120}>
              <article
                className="group rounded-2xl p-6 md:p-8 ring-1 ring-ink/10 transition-shadow duration-500 hover:shadow-[0_32px_64px_-32px_rgba(51,40,42,0.35)]"
                style={{ background: p.surface }}
              >
                <div className="pt-4 pb-10 px-2 md:px-6">
                  {p.frame === "phone" ? (
                    <PhoneFrame accent={p.accent} soft={p.soft} />
                  ) : (
                    <BrowserFrame accent={p.accent} soft={p.soft} />
                  )}
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-serif text-2xl md:text-3xl tracking-tight">
                    {p.title}
                  </h3>
                  <span className="font-serif text-sm text-ink/50">
                    {p.year}
                  </span>
                </div>
                <p className="mt-1 text-xs font-bold uppercase tracking-[0.25em] text-ink/60">
                  {p.category}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-ink/70">
                  {p.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Resume */}
      <section id="resume" className="bg-ink text-cream">
        <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
          <div className="flex items-center gap-4 mb-10 md:mb-14">
            <span className="font-serif text-rose text-lg">03</span>
            <h2 className="text-xs font-bold uppercase tracking-[0.3em]">
              Resume
            </h2>
            <span className="h-px flex-1 bg-cream/20" />
          </div>
          <div className="grid md:grid-cols-5 gap-12 md:gap-16">
            <div className="md:col-span-3">
              <Reveal>
                <h3 className="font-serif text-3xl md:text-4xl tracking-tight mb-10">
                  Experience
                </h3>
              </Reveal>
              <ol className="space-y-10">
                {experience.map((e, i) => (
                  <Reveal key={e.role} delay={i * 100}>
                    <li className="border-l-2 border-rose/60 pl-6">
                      <p className="text-xs font-bold uppercase tracking-[0.25em] text-blush">
                        {e.period}
                      </p>
                      <h4 className="mt-2 font-serif text-xl md:text-2xl">
                        {e.role}
                      </h4>
                      <p className="text-sm text-cream/60">{e.place}</p>
                      <p className="mt-2 text-sm leading-relaxed text-cream/75 max-w-lg">
                        {e.detail}
                      </p>
                    </li>
                  </Reveal>
                ))}
              </ol>
            </div>
            <div className="md:col-span-2">
              <Reveal delay={150}>
                <h3 className="font-serif text-3xl md:text-4xl tracking-tight mb-10">
                  Skills
                </h3>
                <ul className="flex flex-wrap gap-2.5">
                  {skills.map((s) => (
                    <li
                      key={s}
                      className="rounded-full border border-cream/25 px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] hover:border-rose hover:text-rose transition-colors"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
                <h3 className="font-serif text-3xl md:text-4xl tracking-tight mt-14 mb-6">
                  Education
                </h3>
                <div className="border-l-2 border-olive pl-6">
                  <p className="text-xs font-bold uppercase tracking-[0.25em] text-blush">
                    20XX — 20XX
                  </p>
                  <h4 className="mt-2 font-serif text-xl">
                    B.A. — Your Degree Here
                  </h4>
                  <p className="text-sm text-cream/60">Your University</p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Contact / footer */}
      <footer id="contact" className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.35em] text-olive mb-6">
            04 · Contact
          </p>
          <h2 className="font-serif text-4xl sm:text-6xl md:text-7xl leading-[1.05] tracking-tight max-w-3xl">
            Let&apos;s make something{" "}
            <span className="italic text-rose">strategic</span> together.
          </h2>
          <a
            href="mailto:chrdy.4u@gmail.com"
            className="mt-10 inline-block rounded-full bg-ink text-cream px-8 py-4 text-sm font-bold uppercase tracking-[0.2em] hover:bg-rose transition-colors"
          >
            chrdy.4u@gmail.com
          </a>
        </Reveal>
        <div className="mt-20 pt-8 border-t border-ink/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-ink/50">
          <p>
            © {new Date().getFullYear()} Charity Ricabo. All rights reserved.
          </p>
          <div className="flex gap-6 font-semibold uppercase tracking-[0.2em]">
            <a
              href="https://github.com/helidastar"
              className="hover:text-rose transition-colors"
            >
              GitHub
            </a>
            <a href="#" className="hover:text-rose transition-colors">
              LinkedIn
            </a>
            <a href="#" className="hover:text-rose transition-colors">
              Behance
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
