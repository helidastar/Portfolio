import Image from "next/image";
import ProfileCard from "./components/ProfileCard";
import Reveal from "./components/Reveal";
import SkillMap from "./components/SkillMap";
import Star from "./components/Star";
import CopyEmail from "./components/CopyEmail";
import HeroCard from "./components/HeroCard";
import {
  BrowserFrame,
  PhoneFrame,
  ScreenshotFrame,
  TerminalFrame,
} from "./components/Mockups";

type Project = {
  title: string;
  category: string;
  year: string;
  description: string;
  surface: string;
  accent: string;
  soft: string;
  frame: string;
  image?: string;
  repo?: string;
  demo?: string;
  /* Why a card has no links — shown in place of the buttons. */
  linksNote?: string;
};

const palette = {
  void: "#0d0720",
  nebula: "#150c2c",
  deepViolet: "#12082a",
  blush: "#ffb3d9",
  petal: "#c56ce0",
  rose: "#ff5ea8",
  olive: "#a98bff",
};

const stats = [
  { value: "6", label: "Projects Built", icon: "star" },
  { value: "4th", label: "Year CpE", icon: "star" },
  { value: "2", label: "Shipped in Internship", icon: "star" },
];

const services = [
  "UI/UX Design",
  "Front-End Development",
  "Web Design",
  "Wireframing",
  "Design Thinking",
  "Hardware-Software Integration",
];

const projects: Project[] = [
  {
    title: "RFI Response Agent",
    category: "Front-End Development · Innodata Knowledge Services Inc.",
    year: "2026",
    description:
      "Turns a manual RFI workbook — hundreds of questions answered by hand — into a single upload. Approved Q&A files build a knowledge base; a draft workbook comes back filled in, with every answer drafted from the closest past responses via Azure OpenAI. What took a team days of copy-paste now runs in one pass, with reviewers editing instead of writing from scratch. I led the front end in Next.js and Tailwind — knowledge base, extraction, and dashboard screens — plus the API routes for upload, processing, and export.",
    surface: palette.nebula,
    accent: palette.rose,
    soft: palette.void,
    frame: "browser",
    image: "/rfi-app.png",
    linksNote: "Internal build — source and demo are private",
  },
  {
    title: "LIT Matrix",
    category: "Full-Stack Development · Innodata Knowledge Services Inc.",
    year: "2026",
    description:
      "A five-module internal platform for a legal business unit — AI search, resource utilization, a media repository, a document assistant, and the Skills Matrix. I owned the Skills Matrix: one searchable place to see who knows what across every team, in both a matrix grid and a network view, with tier filters, per-employee detail modals, and roll-up stats that replace chasing people over email. Full stack — Next.js and Tailwind on the client, Express, Prisma, and PostgreSQL behind it.",
    surface: palette.deepViolet,
    accent: palette.olive,
    soft: palette.void,
    frame: "browser",
    image: "/lit-app.png",
    linksNote: "Internal build — source and demo are private",
  },
  {
    title: "MySpace Café",
    category: "Full-Stack Development · Personal Project",
    year: "2026",
    description:
      "A café kiosk and its back room in one app. Customers browse the menu and order; behind the counter every item is tracked by SKU with stock on hand, ingredient cost against menu price, low-stock and price-threshold alerts, and popularity drawn as sparklines. Built with React 19 and TypeScript on Vite, Tailwind, and an Express server, with Google Gemini answering questions about the menu and the Web Audio API giving the kiosk its sounds.",
    surface: palette.nebula,
    accent: palette.petal,
    soft: palette.void,
    frame: "browser",
    repo: "https://github.com/helidastar/MySpace",
  },
  {
    title: "GARBO",
    category: "Full-Stack Development · CIT-University",
    year: "2026",
    description:
      "A smart waste management and monitoring system that turns manual collection workflows into something officials can actually run a route from — schedules, statuses, reports, and community announcements, with the data drawn as charts and exportable to PDF. Built in Next.js and TypeScript on Supabase, with React Query for the data layer and Recharts for the dashboards; I designed the wireframes and built the front end for accessibility and clear data visualization.",
    surface: palette.deepViolet,
    accent: palette.olive,
    soft: palette.void,
    frame: "browser",
    repo: "https://github.com/helidastar/GARBO-CCRVibe",
  },
  {
    title: "Reflect.ly",
    category: "Full-Stack Development · CIT-University",
    year: "2025",
    description:
      "Co-developed a mobile-first digital journaling web app, leading both front-end UI/UX design and back-end integration. Built core features, integrated secure database systems, and ran rigorous QA testing for performance and data privacy.",
    surface: palette.nebula,
    accent: palette.petal,
    soft: palette.void,
    frame: "phone",
  },
  {
    title: "PalengKart",
    category: "C#/.NET Console Application · CIT-University",
    year: "2024",
    description:
      "A standalone digital shopping cart and inventory kiosk tailored for small marketplace vendors — product browsing, cart selection, automated receipt generation, and .txt-based data logging for transaction traceability.",
    surface: palette.deepViolet,
    accent: palette.rose,
    soft: palette.void,
    frame: "terminal",
  },
];

const experience = [
  {
    role: "Software Engineer Intern",
    place: "Innodata Knowledge Services Inc.",
    period: "2026",
    detail:
      "Helped developed and maintain internal web applications, collaborating with cross-functional teams to implement new features and optimize existing code. Gained hands-on experience in full-stack development, debugging, and version control.",
  },
  {
    role: "Committee on Finance",
    place: "ICpEP.SE — CIT-U Chapter",
    period: "2024 — 2026",
    detail:
      "Ensure organizational cash flow and receipts reconcile perfectly, keeping financial records clear, accurate, and transparent.",
  },
  {
    role: "Operations Committee — Marketing",
    place: "Legions Management — Cebu Institute of Technology — University",
    period: "2025 — 2026",
    detail:
      "A leadership program cultivating Technologian servant-leaders through dynamic engagement and experiential learning, supporting institutional events and initiatives.",
  },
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
    <main id="site" className="flex-1">
      {/* Nav */}
      <header className="sticky top-0 z-50 bg-cream/80 backdrop-blur-md border-b border-ink/10">
        <nav className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
          <a
            href="#top"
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
              className="hidden sm:inline-block rounded-full bg-rose text-cream px-4 py-2 hover:bg-petal transition-colors"
            >
              Contact
            </a>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section id="top" className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute -top-24 -right-24 size-96 rounded-full blur-3xl opacity-25"
          style={{ background: palette.blush }}
        />
        <div
          className="pointer-events-none absolute top-40 -left-32 size-80 rounded-full blur-3xl opacity-20"
          style={{ background: palette.petal }}
        />
        <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 pt-14 pb-16 md:grid-cols-[1fr_auto] md:gap-16 md:pt-20 md:pb-24">
          <HeroCard />

          <Reveal delay={340} className="justify-self-center md:justify-self-end">
            <ProfileCard />
          </Reveal>
        </div>
      </section>

      {/* About card — overlaps the hero like the reference layout */}
      <section id="about" className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="rounded-3xl border border-ink/12 bg-void/70 p-8 md:p-12 backdrop-blur-md shadow-[0_40px_80px_-40px_rgba(255,94,168,0.5)]">
            <div className="grid gap-10 md:grid-cols-[1.1fr_auto_1.4fr] md:gap-12">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-olive">
                  About me
                </p>
                <p className="mt-5 text-sm leading-relaxed text-ink/75">
                  A 4th-year Computer Engineering student with a foundation in
                  hardware-software integration, bringing strong problem-solving
                  and communication skills to technical teams. I&apos;m still
                  learning, and actively looking for a tech internship where I
                  can build intuitive web solutions and pick up new frameworks
                  fast.
                </p>
              </div>

              <span
                aria-hidden="true"
                className="hidden md:block w-px bg-ink/12"
              />

              <dl className="grid grid-cols-3 gap-4 sm:gap-6">
                {stats.map((s) => (
                  <div key={s.label} className="text-center">
                    <span
                      aria-hidden="true"
                      className="mx-auto grid size-12 place-items-center rounded-2xl bg-rose/15 text-xl text-rose ring-1 ring-rose/25"
                    >
                      {s.icon === "star" ? (
                        <Star size={22} className="logo-star" />
                      ) : (
                        s.icon
                      )}
                    </span>
                    <dd className="mt-4 font-serif text-2xl md:text-3xl tracking-tight">
                      {s.value}
                    </dd>
                    <dt className="mt-1 text-[10px] font-bold uppercase leading-snug tracking-[0.18em] text-ink/50">
                      {s.label}
                    </dt>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Services marquee */}
      <div className="bg-gradient-to-r from-rose via-petal to-olive text-cream overflow-hidden py-4 -rotate-1 my-2 shadow-[0_0_50px_-10px_rgba(255,94,168,0.6)]">
        <div className="marquee-track flex w-max whitespace-nowrap">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0">
              {services.map((s) => (
                <span
                  key={`${copy}-${s}`}
                  className="mx-6 text-sm font-semibold uppercase tracking-[0.25em] flex items-center gap-12"
                >
                  {s} <Star size={14} className="logo-star" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Statement + quote */}
      <section className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="grid items-center gap-12 md:grid-cols-[1.4fr_1fr] md:gap-16">
          <Reveal>
            <h3 className="font-serif text-3xl md:text-5xl leading-tight tracking-tight">
              Computer Engineering —{" "}
              <span className="italic text-rose">software development</span> and{" "}
              <span className="italic text-olive">hardware integration</span>.
            </h3>
          </Reveal>
          <Reveal delay={120}>
            <figure className="rounded-3xl border border-ink/12 bg-void/60 p-8 backdrop-blur-sm">
              <span aria-hidden="true" className="font-serif text-4xl text-rose">
                &ldquo;
              </span>
              <blockquote className="mt-2 font-serif text-lg italic leading-relaxed text-ink/85">
                Stepping out of your comfort zone — trying new things little by
                little — is the best way to grow.
              </blockquote>
              <figcaption className="mt-4 text-[11px] font-bold uppercase tracking-[0.22em] text-olive">
                — How I work
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* Work */}
      <section id="work" className="mx-auto max-w-6xl px-6 pb-24 md:pb-32">
        <SectionHeader index="01" label="Featured work" />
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
                className="group h-full rounded-2xl border border-ink/15 p-6 md:p-8 shadow-[0_2px_0_0_rgba(242,233,251,0.06)_inset] transition-all duration-500 hover:border-rose/40 hover:shadow-[0_32px_64px_-24px_rgba(255,94,168,0.45)]"
                style={{ background: p.surface }}
              >
                <div className="pt-4 pb-10 px-2 md:px-6 mx-auto max-w-xl">
                  {p.image ? (
                    <ScreenshotFrame
                      src={p.image}
                      alt={`${p.title} interface`}
                    />
                  ) : p.frame === "phone" ? (
                    <PhoneFrame accent={p.accent} soft={p.soft} />

                  ) : p.frame === "terminal" ? (
                    <TerminalFrame accent={p.accent} soft={p.soft} />
                  ) : (
                    <BrowserFrame accent={p.accent} soft={p.soft} />
                  )}
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span
                    className="rounded-full px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em]"
                    style={{
                      color: p.accent,
                      background: `${p.accent}1f`,
                      boxShadow: `inset 0 0 0 1px ${p.accent}40`,
                    }}
                  >
                    {p.category.split("·")[0].trim()}
                  </span>
                  <span className="font-serif text-sm text-ink/50">
                    {p.year}
                  </span>
                </div>
                <h3 className="mt-4 font-serif text-2xl md:text-3xl tracking-tight">
                  {p.title}
                </h3>
                <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-ink/45">
                  {p.category.split("·").slice(1).join("·").trim() ||
                    "Personal project"}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-ink/70">
                  {p.description}
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-2.5">
                  {p.repo ? (
                    <a
                      href={p.repo}
                      className="rounded-full border border-ink/25 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-ink/80 transition-colors hover:border-rose hover:text-rose"
                    >
                      GitHub repository
                    </a>
                  ) : null}
                  {p.demo ? (
                    <a
                      href={p.demo}
                      className="rounded-full bg-rose/15 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-rose ring-1 ring-rose/30 transition-colors hover:bg-rose/25"
                    >
                      Live demo
                    </a>
                  ) : null}
                  {!p.repo && !p.demo ? (
                    <p className="text-[11px] text-ink/50">
                      {p.linksNote ?? "Links coming soon"}
                    </p>
                  ) : null}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Resume */}
      <section id="resume" className="bg-void/80 text-ink ring-1 ring-inset ring-ink/10">
        <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
          <div className="flex items-center gap-4 mb-10 md:mb-14">
            <span className="font-serif text-rose text-lg">02</span>
            <h2 className="text-xs font-bold uppercase tracking-[0.3em]">
              Resume
            </h2>
            <span className="h-px flex-1 bg-ink/20" />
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
                      <p className="text-sm text-ink/55">{e.place}</p>
                      <p className="mt-2 text-sm leading-relaxed text-ink/70 max-w-lg">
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
                    <p className="text-sm text-ink/55">
                      Cebu Institute of Technology — University
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-ink/70">
                      City of Naga Scholar 
                    </p>
                  </div>
                  <div className="border-l-2 border-olive pl-6">
                    <p className="text-xs font-bold uppercase tracking-[0.25em] text-blush">
                      2021 — 2023
                    </p>
                    <h4 className="mt-2 font-serif text-xl">
                      Senior High School — STEM
                    </h4>
                    <p className="text-sm text-ink/55">
                      Naga National High School
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-ink/70">
                      Science, Technology, Engineering and Mathematics strand ·
                      Academic Excellence Awardee with
                      High Honors
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>

          <div className="mt-20 md:mt-28 border-t border-ink/15 pt-16">
            <SkillMap />
          </div>
        </div>
      </section>

      {/* Contact / footer */}
      <footer id="contact" className="mx-auto max-w-6xl px-6 pb-16 pt-8 md:pb-20">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-ink/12 bg-gradient-to-br from-[#2a1046] via-[#1a0d33] to-[#12082a] px-8 py-14 md:px-14 md:py-16 shadow-[0_40px_90px_-40px_rgba(255,94,168,0.6)]">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-24 size-80 rounded-full bg-rose/25 blur-3xl"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-28 -left-16 size-72 rounded-full bg-olive/20 blur-3xl"
            />

            <div className="relative grid gap-12 md:grid-cols-[1.3fr_1fr_auto] md:items-center">
              <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl leading-[1.05] tracking-tight">
                Let&apos;s create
                <br />
                something{" "}
                <span className="italic text-rose">beautiful</span>
                <Star size={22} className="logo-star ml-3 align-super" />
              </h2>

              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-ink/50">
                  Get in touch
                </p>
                <ul className="mt-5 space-y-3 text-sm text-ink/80">
                  <li className="flex items-center gap-3">
                    <span aria-hidden="true" className="text-rose">
                      ✉
                    </span>
                    <CopyEmail className="text-left transition-colors hover:text-rose" />
                    <a
                      href="mailto:chrdy.4u@gmail.com"
                      className="text-[10px] font-bold uppercase tracking-[0.16em] text-ink/50 transition-colors hover:text-rose"
                    >
                      Mail
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://github.com/helidastar"
                      className="flex items-center gap-3 hover:text-rose transition-colors"
                    >
                      <span aria-hidden="true" className="text-rose">
                        ⌥
                      </span>
                      github.com/helidastar
                    </a>
                  </li>
                  <li className="flex items-center gap-3">
                    <span aria-hidden="true" className="text-rose">
                      ◎
                    </span>
                    Cebu, Philippines
                  </li>
                </ul>
              </div>

              {/* Circular monogram badge */}
              <div className="relative size-32 shrink-0 justify-self-start md:justify-self-end">
                <svg
                  viewBox="0 0 100 100"
                  aria-hidden="true"
                  className="absolute inset-0 size-full text-ink/45 badge-spin"
                >
                  <defs>
                    <path
                      id="badge-ring"
                      d="M 50 50 m -37 0 a 37 37 0 1 1 74 0 a 37 37 0 1 1 -74 0"
                      fill="none"
                    />
                  </defs>
                  <text className="fill-current text-[8.5px] uppercase tracking-[0.3em]">
                    <textPath href="#badge-ring" startOffset="0%">
                      Open to internships · Open to internships ·
                    </textPath>
                  </text>
                </svg>
                <span className="absolute inset-0 grid place-items-center font-serif text-3xl tracking-tight text-ink">
                  CR
                </span>
              </div>
            </div>

            <div className="relative mt-12 flex flex-col gap-4 border-t border-ink/12 pt-6 text-[11px] font-semibold uppercase tracking-[0.2em] text-ink/45 sm:flex-row sm:items-center sm:justify-between">
              <p>© {new Date().getFullYear()} Charity Ricabo</p>
              <div className="flex gap-6">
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
          </div>
        </Reveal>
      </footer>
    </main>
  );
}
