import Image from "next/image";
import PixelGirl from "./components/PixelGirl";
import Reveal from "./components/Reveal";
import {
  BrowserFrame,
  PhoneFrame,
  TerminalFrame,
} from "./components/Mockups";

const palette = {
  cream: "#f9f6f4",
  blush: "#eacfd9",
  petal: "#f2cecd",
  rose: "#ce8f9e",
  olive: "#818455",
};

const services = [
  "UI/UX Design",
  "Front-End Development",
  "Web Design",
  "Wireframing",
  "Design Thinking",
  "Hardware-Software Integration",
];

const projects = [
  {
    title: "SAFE-AI",
    category: "Hardware Prototyping · IoT & AI",
    year: "2026",
    description:
      "Smart Appliance Fault Detection using AI — a low-cost, ESP32-based predictive home safety monitoring system using per-appliance sensors. A Computer Engineering research project spanning block diagram design, hardware prototyping, and testing strategy, built with a three-person team.",
    surface: palette.petal,
    accent: palette.olive,
    soft: palette.cream,
    frame: "browser",
  },
  {
    title: "GARBO",
    category: "UI/UX & Front-End Development",
    year: "2026",
    description:
      "Designed intuitive, user-centered wireframes and interactive dashboards that turn manual waste management workflows into an organized digital system — front-end interfaces built for accessibility and clear data visualization, so local officials can track schedules, statuses, and community announcements.",
    surface: "#eef0e3",
    accent: palette.olive,
    soft: palette.cream,
    frame: "browser",
  },
  {
    title: "Reflect.ly",
    category: "Full-Stack Web App",
    year: "2025",
    description:
      "Co-developed a mobile-first digital journaling web app, leading both front-end UI/UX design and back-end integration. Built core features, integrated secure database systems, and ran rigorous QA testing for performance and data privacy.",
    surface: palette.blush,
    accent: palette.rose,
    soft: palette.cream,
    frame: "phone",
  },
  {
    title: "PalengKart",
    category: "C#/.NET Console Application",
    year: "2024",
    description:
      "A standalone digital shopping cart and inventory kiosk tailored for small marketplace vendors — product browsing, cart selection, automated receipt generation, and .txt-based data logging for transaction traceability.",
    surface: palette.petal,
    accent: palette.rose,
    soft: palette.blush,
    frame: "terminal",
  },
];

const experience = [
  {
    role: "Operations Committee — Marketing",
    place: "LEGIONS Management",
    period: "2025 — Present",
    detail:
      "A leadership program cultivating Technologian servant-leaders through dynamic engagement and experiential learning, supporting institutional events and initiatives.",
  },
  {
    role: "Committee on Finance — Member",
    place: "ICpEP.SE — CIT-U Chapter",
    period: "2024 — Present",
    detail:
      "Ensure organizational cash flow and receipts reconcile perfectly, keeping financial records clear, accurate, and transparent.",
  },
  {
    role: "ICT Club — Secretary",
    place: "High School",
    period: "2017 — 2019",
    detail:
      "Managed club correspondence, maintained meeting minutes, and coordinated schedules for technology initiatives. Promoted to Secretary through peer election.",
  },
];

const skills = [
  "UI/UX Design",
  "Web Design",
  "Front-End Coding",
  "Wireframe Creation",
  "Design Thinking",
  "Figma",
  "GitHub",
  "Canva",
  "Autodesk Fusion 360",
  "VS Code",
  "Cisco Packet Tracer",
  "Tinkercad",
  "Microsoft 365",
  "Project Management Tools",
  "Problem-Solving",
  "Leadership",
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
      {/* Welcome marquee */}
      <div className="bg-blush text-ink overflow-hidden py-2.5">
        <div
          className="marquee-track flex w-max whitespace-nowrap"
          style={{ animationDuration: "20s" }}
        >
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center">
              {[0, 1, 2].map((i) => (
                <span
                  key={`${copy}-${i}`}
                  className="mx-10 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.3em]"
                >
                  Welcome to my
                  <span className="font-serif italic normal-case text-base tracking-normal">
                    Portfolio
                  </span>
                  · Let&apos;s start!
                  <span className="ml-6 text-rose">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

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

      {/* Cover splash */}
      <section
        id="top"
        className="relative overflow-hidden bg-gradient-to-b from-rose/50 via-blush/70 to-cream"
      >
        <div className="mx-auto max-w-6xl px-6 pt-8 pb-16 md:pb-20">
          {/* Slash labels */}
          <div className="flex items-center justify-between gap-4 font-serif italic text-sm text-ink/60">
            <span>/Fullstack Development/</span>
            <span className="hidden sm:inline">/UI·UX Design/</span>
            <span>/Charity Ricabo — Cha/</span>
          </div>

          {/* Wordmark */}
          <Reveal>
            <div className="relative mt-10 md:mt-14 text-center">
              <p className="font-serif italic text-lg md:text-xl text-ink/60">
                /{new Date().getFullYear()}/
              </p>
              <span className="pointer-events-none absolute -top-2 right-[8%] text-rose text-3xl md:text-5xl">
                ✦
              </span>
              <h1 className="font-serif text-[clamp(3.2rem,12.5vw,11rem)] leading-none tracking-[0.04em] bg-gradient-to-b from-rose via-rose/80 to-petal bg-clip-text text-transparent">
                PORTFOLIO
              </h1>
            </div>
          </Reveal>

          {/* Peeking girl over pill bar */}
          <Reveal delay={150}>
            <div className="relative mx-auto mt-36 md:mt-40 max-w-2xl">
              {/* Floating tool cubes */}
              <div className="absolute -left-6 md:-left-24 -top-10 -rotate-12 size-12 md:size-16 rounded-2xl bg-gradient-to-br from-petal to-rose text-cream ring-2 ring-white/50 shadow-lg hidden sm:flex items-center justify-center font-bold text-sm md:text-base">
                Fg
              </div>
              <div className="absolute -left-2 md:-left-14 top-16 rotate-6 size-10 md:size-12 rounded-xl bg-gradient-to-br from-blush to-rose/80 text-cream ring-2 ring-white/50 shadow-md hidden sm:flex items-center justify-center font-bold text-xs md:text-sm">
                Gh
              </div>
              <div className="absolute -right-6 md:-right-24 -top-14 rotate-12 size-12 md:size-16 rounded-2xl bg-gradient-to-br from-rose to-olive/60 text-cream ring-2 ring-white/50 shadow-lg hidden sm:flex items-center justify-center font-bold text-sm md:text-base">
                VS
              </div>
              <div className="absolute -right-2 md:-right-14 top-14 -rotate-6 size-10 md:size-12 rounded-xl bg-gradient-to-br from-petal to-rose text-cream ring-2 ring-white/50 shadow-md hidden sm:flex items-center justify-center font-bold text-xs md:text-sm">
                Cv
              </div>

              {/* Girl peeking from behind the bar */}
              <div className="absolute inset-x-0 bottom-[calc(100%-14px)] flex justify-center">
                <div className="h-[132px] overflow-hidden">
                  <PixelGirl size={168} />
                </div>
              </div>

              {/* Pill bar */}
              <div className="relative z-10 h-20 md:h-24 rounded-full bg-gradient-to-r from-rose via-[#d99fad] to-rose shadow-[0_24px_48px_-20px_rgba(206,143,158,0.65)] ring-1 ring-white/40">
                {/* Fingers gripping the edge */}
                <div className="absolute -top-1.5 inset-x-0 flex justify-center gap-28 md:gap-32">
                  {[0, 1].map((hand) => (
                    <div key={hand} className="flex gap-1">
                      {[0, 1, 2].map((f) => (
                        <span
                          key={f}
                          className="w-2.5 h-4 rounded-b-full bg-[#f7e4d5] ring-1 ring-ink/15"
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>

              <p className="mt-8 text-center font-serif italic text-xl md:text-2xl text-rose">
                /Welcome!/
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute -top-24 -right-24 size-96 rounded-full blur-3xl opacity-60"
          style={{ background: palette.blush }}
        />
        <div
          className="pointer-events-none absolute top-40 -left-32 size-80 rounded-full blur-3xl opacity-50"
          style={{ background: palette.petal }}
        />
        <div className="relative mx-auto max-w-6xl px-6 pt-16 pb-20 md:pt-20 md:pb-24">
          <div className="grid gap-10 lg:grid-cols-[5fr_7fr_5fr] lg:gap-8 items-center">
            {/* Left zone — portrait */}
            <Reveal
              delay={200}
              className="order-2 lg:order-none justify-self-center lg:justify-self-start"
            >
              <div className="rounded-t-full rounded-b-3xl bg-cream p-3 ring-1 ring-ink/10 shadow-[0_32px_64px_-32px_rgba(51,40,42,0.45)]">
                <div className="relative w-60 sm:w-64 aspect-[3/4.4] rounded-t-full rounded-b-2xl overflow-hidden">
                  <Image
                    src="/cha.png"
                    alt="Charity Ricabo among warm night lights"
                    fill
                    priority
                    sizes="256px"
                    className="object-cover"
                  />
                </div>
                <p className="pt-3 pb-1 text-center text-[10px] font-bold uppercase tracking-[0.3em] text-ink/50">
                  Cebu, Philippines ✦ CIT-U
                </p>
              </div>
            </Reveal>

            {/* Center zone — greeting */}
            <div className="order-1 lg:order-none text-center">
              <Reveal>
                <div className="flex justify-center mb-5">
                  <PixelGirl size={88} />
                </div>
                <h1 className="font-serif text-5xl sm:text-6xl xl:text-7xl tracking-tight">
                  <span className="inline-block rounded-full bg-blush px-8 sm:px-10 py-3">
                    HELLO!
                  </span>
                </h1>
                <p className="mt-6 font-serif text-2xl sm:text-3xl tracking-tight">
                  I&apos;m <span className="hero-name text-cream">Cha!</span>
                </p>
              </Reveal>
              <Reveal delay={100}>
                <p className="mt-6 mx-auto max-w-md text-base md:text-lg leading-relaxed text-ink/70">
                  <strong className="text-ink">Charity Ricabo</strong> — a
                  Computer Engineering student who craves to create innovative
                  solutions at the intersection of technology and design.
                </p>
                <div className="mt-8 flex justify-center gap-3">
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
              </Reveal>
            </div>

            {/* Right zone — resume snapshot */}
            <Reveal delay={300} className="order-3 w-full">
              <div className="space-y-8 lg:pl-2">
                <div>
                  <span className="inline-block rounded-full bg-olive/15 text-olive px-5 py-2 text-[11px] font-bold uppercase tracking-[0.25em]">
                    Creative Fields
                  </span>
                  <ul className="mt-4 space-y-1.5 font-serif text-lg leading-snug">
                    <li>UI/UX Design</li>
                    <li>Fullstack Development</li>
                    <li>Hardware Prototyping</li>
                    <li>Web Design</li>
                  </ul>
                </div>
                <div>
                  <span className="inline-block rounded-full bg-petal text-ink px-5 py-2 text-[11px] font-bold uppercase tracking-[0.25em]">
                    Awards
                  </span>
                  <ul className="mt-4 space-y-1.5 text-sm leading-relaxed text-ink/75">
                    <li>City of Naga Scholar</li>
                    <li>Academic Excellence — High Honors</li>
                    <li>Honor Roll</li>
                  </ul>
                </div>
                <div>
                  <span className="inline-block rounded-full bg-blush text-ink px-5 py-2 text-[11px] font-bold uppercase tracking-[0.25em]">
                    Skills
                  </span>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {["Figma", "Front-End Coding", "Wireframing", "Design Thinking", "GitHub"].map(
                      (s) => (
                        <span
                          key={s}
                          className="rounded-full border border-ink/20 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-ink/70"
                        >
                          {s}
                        </span>
                      )
                    )}
                    <a
                      href="#resume"
                      className="rounded-full bg-ink text-cream px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.15em] hover:bg-rose transition-colors"
                    >
                      Full resume ↓
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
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
              Grounded engineering,{" "}
              <span className="italic text-rose">elegant</span> execution.
            </h3>
          </Reveal>
          <Reveal delay={120}>
            <div className="space-y-5 text-ink/75 leading-relaxed">
              <p>
                I&apos;m a versatile 3rd-year Computer Engineering student
                combining a solid foundation in hardware-software integration
                with a passion for fullstack development and UI/UX design.
                Experienced in IT support and customer service, I bring strong
                problem-solving and communication skills to technical teams.
              </p>
              <p>
                I&apos;m actively seeking a tech internship where I can build
                intuitive web solutions, adapt to new frameworks quickly, and
                contribute to impactful development projects.
              </p>
              <dl className="grid grid-cols-2 gap-6 pt-4">
                <div>
                  <dt className="text-xs font-bold uppercase tracking-[0.25em] text-olive">
                    Based in
                  </dt>
                  <dd className="mt-1 font-serif text-lg">Cebu, Philippines</dd>
                </div>
                <div>
                  <dt className="text-xs font-bold uppercase tracking-[0.25em] text-olive">
                    Currently
                  </dt>
                  <dd className="mt-1 font-serif text-lg">
                    Works as a Software Engineer Intern at Innodata Knowledge Services 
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
            <Reveal
              key={p.title}
              delay={(i % 2) * 120}
              className={
                projects.length % 2 === 1 && i === projects.length - 1
                  ? "md:col-span-2"
                  : ""
              }
            >
              <article
                className="group h-full rounded-2xl p-6 md:p-8 ring-1 ring-ink/10 transition-shadow duration-500 hover:shadow-[0_32px_64px_-32px_rgba(51,40,42,0.35)]"
                style={{ background: p.surface }}
              >
                <div className="pt-4 pb-10 px-2 md:px-6 mx-auto max-w-xl">
                  {p.frame === "phone" ? (
                    <PhoneFrame accent={p.accent} soft={p.soft} />
                  ) : p.frame === "terminal" ? (
                    <TerminalFrame accent={p.accent} soft={p.soft} />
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
                <div className="space-y-8">
                  <div className="border-l-2 border-olive pl-6">
                    <p className="text-xs font-bold uppercase tracking-[0.25em] text-blush">
                      2023 — Present
                    </p>
                    <h4 className="mt-2 font-serif text-xl">
                      B.S. Computer Engineering
                    </h4>
                    <p className="text-sm text-cream/60">
                      Cebu Institute of Technology — University
                    </p>
                  </div>
                  <div className="border-l-2 border-olive pl-6">
                    <p className="text-xs font-bold uppercase tracking-[0.25em] text-blush">
                      2021 — 2023
                    </p>
                    <h4 className="mt-2 font-serif text-xl">
                      Senior High School
                    </h4>
                    <p className="text-sm text-cream/60">
                      Naga National High School
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-cream/75">
                      City of Naga Scholar · Academic Excellence Awardee with
                      High Honors
                    </p>
                  </div>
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
            Let&apos;s build something{" "}
            <span className="italic text-rose">intuitive</span> together.
          </h2>
          <p className="mt-6 max-w-md text-ink/70 leading-relaxed">
            Always open to collaborations and new opportunities — if
            you&apos;re building something and need a designer who codes,
            I&apos;d love to hear from you.
          </p>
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
            <a
              href="mailto:chrdy.4u@gmail.com"
              className="hover:text-rose transition-colors"
            >
              Email
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
