import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Reveal from "../../components/Reveal";
import Star from "../../components/Star";
import { getProject, projects } from "../../data/projects";

/* One case study per project. Only projects carrying a `detail` get a page —
   see app/data/projects.ts. */

export function generateStaticParams() {
  return projects.filter((p) => p.detail).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project?.detail) return {};
  return {
    title: `${project.title} — Charity Ricabo`,
    description: project.detail.summary,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project?.detail) notFound();

  const { detail } = project;
  const others = projects.filter((p) => p.detail && p.slug !== project.slug);

  return (
    <main className="flex-1">
      <div className="mx-auto max-w-4xl px-6 pt-12 pb-24 md:pt-16 md:pb-32">
        <Reveal>
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-ink/65 transition-colors hover:text-rose"
          >
            <span aria-hidden="true">←</span> All work
          </Link>
        </Reveal>

        <Reveal delay={60}>
          <p
            className="mt-10 inline-block rounded-full px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em]"
            style={{
              color: project.accent,
              background: `${project.accent}1f`,
              boxShadow: `inset 0 0 0 1px ${project.accent}40`,
            }}
          >
            {project.category.split("·")[0].trim()}
          </p>

          <h1 className="mt-5 font-serif text-4xl leading-[1.05] tracking-[-0.02em] sm:text-5xl md:text-6xl">
            {project.title}
          </h1>

          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink/80">
            {detail.summary}
          </p>
        </Reveal>

        {project.image ? (
          <Reveal delay={120}>
            <div className="mt-12 overflow-hidden rounded-2xl border border-ink/15 bg-void shadow-[0_40px_80px_-30px_rgba(255,94,168,0.45)]">
              <div className="flex items-center gap-1.5 border-b border-ink/10 px-4 py-2.5">
                <span className="size-2.5 rounded-full bg-rose/60" />
                <span className="size-2.5 rounded-full bg-blush/70" />
                <span className="size-2.5 rounded-full bg-olive/50" />
              </div>
              <div className="relative aspect-[1352/634]">
                <Image
                  src={project.image}
                  alt={`${project.title} interface`}
                  fill
                  sizes="(min-width: 768px) 896px, 100vw"
                  className="object-cover object-top"
                  priority
                />
              </div>
            </div>
          </Reveal>
        ) : null}

        {/* Facts strip */}
        <Reveal delay={160}>
          <dl className="mt-12 grid gap-x-8 gap-y-5 border-y border-ink/12 py-7 sm:grid-cols-2 md:grid-cols-4">
            {detail.facts.map((f) => (
              <div key={f.label}>
                <dt className="text-[10px] font-bold uppercase tracking-[0.2em] text-olive">
                  {f.label}
                </dt>
                <dd className="mt-1.5 text-sm text-ink/85">{f.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Section title="The problem" delay={200} body={detail.problem} />
        <Section title="What I built" delay={240} body={detail.role} />

        <Reveal delay={280}>
          <section className="mt-14">
            <h2 className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.24em] text-ink/75">
              <span aria-hidden="true" className="h-px w-8 bg-rose" />
              Built with
            </h2>
            <ul className="mt-6 flex flex-wrap gap-2.5">
              {detail.stack.map((s) => (
                <li
                  key={s}
                  className="rounded-full border border-ink/20 px-4 py-2 text-xs text-ink/80"
                >
                  {s}
                </li>
              ))}
            </ul>
          </section>
        </Reveal>

        {/* Links */}
        <Reveal delay={320}>
          <div className="mt-12 flex flex-wrap items-center gap-3">
            {project.repo ? (
              <a
                href={project.repo}
                className="rounded-full border border-ink/25 px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.18em] text-ink/80 transition-colors hover:border-rose hover:text-rose"
              >
                GitHub repository
              </a>
            ) : null}
            {project.demo ? (
              <a
                href={project.demo}
                className="rounded-full bg-rose/15 px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.18em] text-rose ring-1 ring-rose/30 transition-colors hover:bg-rose/25"
              >
                Live demo
              </a>
            ) : null}
            {!project.repo && !project.demo ? (
              <p className="text-xs text-ink/50">
                {project.linksNote ?? "Links coming soon"}
              </p>
            ) : null}
          </div>
        </Reveal>

        {/* Next case study */}
        {others.length ? (
          <Reveal delay={360}>
            <nav className="mt-20 border-t border-ink/12 pt-10">
              <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-ink/50">
                Next
              </p>
              {others.map((o) => (
                <Link
                  key={o.slug}
                  href={`/work/${o.slug}`}
                  className="group mt-4 flex items-center gap-4"
                >
                  <Star size={22} className="logo-star" />
                  <span className="font-serif text-2xl tracking-tight transition-colors group-hover:text-rose md:text-3xl">
                    {o.title}
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-ink/40 transition-colors group-hover:text-rose"
                  >
                    →
                  </span>
                </Link>
              ))}
            </nav>
          </Reveal>
        ) : null}
      </div>
    </main>
  );
}

function Section({
  title,
  body,
  delay,
}: {
  title: string;
  body: string[];
  delay: number;
}) {
  return (
    <Reveal delay={delay}>
      <section className="mt-14">
        <h2 className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.24em] text-ink/75">
          <span aria-hidden="true" className="h-px w-8 bg-rose" />
          {title}
        </h2>
        <div className="mt-6 space-y-5">
          {body.map((p, i) => (
            <p key={i} className="max-w-2xl leading-relaxed text-ink/80">
              {p}
            </p>
          ))}
        </div>
      </section>
    </Reveal>
  );
}
