"use client";

import { useMemo, useState } from "react";
import type { CSSProperties } from "react";
import type { IconType } from "react-icons";
import {
  SiReact,
  SiHtml5,
  SiJavascript,
  SiArduino,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiPostgresql,
  SiPrisma,
  SiSupabase,
  SiSqlite,
  SiDocker,
  SiPython,
  SiDjango,
  SiDotnet,
  SiC,
  SiCplusplus,
  SiFigma,
  SiAutodesk,
  SiGithub,
  SiCisco,
  SiTinkercad,
} from "react-icons/si";
import { DiVisualstudio } from "react-icons/di";
import {
  FaMicrosoft,
  FaPalette,
  FaPaintbrush,
  FaPenRuler,
  FaLayerGroup,
  FaLightbulb,
  FaBrain,
  FaDiagramProject,
  FaLaptopCode,
  FaUsers,
  FaCode,
} from "react-icons/fa6";
import Star from "./Star";

/* Skills as an orbit. Distance from the centre is proficiency — the inner ring
   is what she works in daily, the outer ring is what she is still learning.
   Selecting a node reads out the projects that skill actually shipped in. */

/* 1 = strongest, 3 = still exploring. Distance from the centre is strength,
   not how recently something was used. Moving a skill is a one-number edit. */
type Orbit = 1 | 2 | 3;

type Skill = {
  name: string;
  icon: IconType;
  tint: string;
  orbit: Orbit;
  /* Projects on this page that used it. Empty is honest, not a gap to fill. */
  usedIn?: string[];
};

type Cluster = { label: string; blurb: string; items: Skill[] };

const RFI = "RFI Response Agent";
const LIT = "LIT Matrix";
const MYSPACE = "MySpace Café";
const GARBO = "GARBO";
const REFLECT = "Reflect.ly";
const PALENG = "PalengKart";

const TOTAL_PROJECTS = 6;

const ORBITS: { level: Orbit; label: string; base: number }[] = [
  { level: 1, label: "Core", base: 16 },
  { level: 2, label: "Strong", base: 29 },
  { level: 3, label: "Exploring", base: 41 },
];

const clusters: Cluster[] = [
  {
    label: "Front-End",
    blurb: "The screens people actually touch.",
    items: [
      {
        name: "Next.js",
        icon: SiNextdotjs,
        tint: "#f2e9fb",
        orbit: 1,
        usedIn: [RFI, LIT, GARBO],
      },
      {
        name: "React",
        icon: SiReact,
        tint: "#61dafb",
        orbit: 1,
        usedIn: [RFI, LIT, GARBO, MYSPACE],
      },
      {
        name: "Tailwind CSS",
        icon: SiTailwindcss,
        tint: "#38bdf8",
        orbit: 1,
        usedIn: [RFI, LIT, GARBO, MYSPACE],
      },
      {
        name: "TypeScript",
        icon: SiTypescript,
        tint: "#7aa5ef",
        orbit: 1,
        usedIn: [RFI, LIT, GARBO, MYSPACE],
      },
      {
        name: "Front-End Coding",
        icon: FaLaptopCode,
        tint: "#ff5ea8",
        orbit: 1,
        usedIn: [RFI, GARBO, REFLECT, MYSPACE],
      },
      {
        name: "HTML5",
        icon: SiHtml5,
        tint: "#ff7a4d",
        orbit: 2,
        usedIn: [GARBO, REFLECT],
      },
    ],
  },
  {
    label: "Back-End & Data",
    blurb: "The services and databases behind the interface.",
    items: [
      {
        name: "Supabase",
        icon: SiSupabase,
        tint: "#3ecf8e",
        orbit: 1,
        usedIn: [GARBO],
      },
      {
        name: "PostgreSQL",
        icon: SiPostgresql,
        tint: "#7aa5ef",
        orbit: 2,
        usedIn: [LIT, GARBO],
      },
      {
        name: "Prisma",
        icon: SiPrisma,
        tint: "#f2e9fb",
        orbit: 2,
        usedIn: [LIT],
      },
      {
        name: "Express",
        icon: SiExpress,
        tint: "#f2e9fb",
        orbit: 2,
        usedIn: [LIT, MYSPACE],
      },
      {
        name: "Node.js",
        icon: SiNodedotjs,
        tint: "#8fd46f",
        orbit: 2,
        usedIn: [LIT, MYSPACE],
      },
      {
        name: "REST APIs",
        icon: FaCode,
        tint: "#ff5ea8",
        orbit: 2,
        usedIn: [RFI, LIT],
      },
      {
        name: "RAG / AI Integration",
        icon: FaBrain,
        tint: "#ff9ecb",
        orbit: 2,
        usedIn: [RFI, MYSPACE],
      },
      { name: "SQLite", icon: SiSqlite, tint: "#8ea9c9", orbit: 3 },
      { name: "Django", icon: SiDjango, tint: "#5fd3a4", orbit: 3 },
    ],
  },
  {
    label: "Languages",
    blurb: "From the browser down to the board.",
    items: [
      {
        name: "TypeScript",
        icon: SiTypescript,
        tint: "#7aa5ef",
        orbit: 1,
        usedIn: [RFI, LIT, GARBO, MYSPACE],
      },
      {
        name: "JavaScript",
        icon: SiJavascript,
        tint: "#f7df1e",
        orbit: 1,
        usedIn: [RFI, LIT, GARBO, REFLECT, MYSPACE],
      },
      {
        name: "C#",
        icon: SiDotnet,
        tint: "#b48bff",
        orbit: 1,
        usedIn: [PALENG],
      },
      { name: "C", icon: SiC, tint: "#c3d0e0", orbit: 1 },
      { name: "C++", icon: SiCplusplus, tint: "#7aa5ef", orbit: 1 },
      { name: "Python", icon: SiPython, tint: "#ffd43b", orbit: 2 },
    ],
  },
  {
    label: "Design",
    blurb: "First wireframe to finished system.",
    items: [
      {
        name: "UI/UX Design",
        icon: FaPalette,
        tint: "#ffb3d9",
        orbit: 1,
        usedIn: [GARBO, REFLECT],
      },
      {
        name: "Wireframing",
        icon: FaPenRuler,
        tint: "#ff5ea8",
        orbit: 1,
        usedIn: [GARBO],
      },
      {
        name: "Web Design",
        icon: FaLayerGroup,
        tint: "#c56ce0",
        orbit: 1,
        usedIn: [GARBO, REFLECT],
      },
      { name: "Figma", icon: SiFigma, tint: "#ff8a66", orbit: 2 },
      { name: "Canva", icon: FaPalette, tint: "#5fd8de", orbit: 2 },
      {
        name: "Design Thinking",
        icon: FaLightbulb,
        tint: "#ffd43b",
        orbit: 2,
        usedIn: [GARBO],
      },
      { name: "IbisPaint", icon: FaPaintbrush, tint: "#c56ce0", orbit: 3 },
    ],
  },
  {
    label: "Tools & Hardware",
    blurb: "Day to day, software and physical.",
    items: [
      {
        name: "GitHub",
        icon: SiGithub,
        tint: "#f2e9fb",
        orbit: 1,
        usedIn: [RFI, LIT, GARBO, REFLECT, MYSPACE],
      },
      { name: "VS Code", icon: DiVisualstudio, tint: "#7aa5ef", orbit: 1 },
      { name: "Microsoft 365", icon: FaMicrosoft, tint: "#ff8a66", orbit: 2 },
      { name: "Arduino / ESP32", icon: SiArduino, tint: "#4fc3c9", orbit: 3 },
      { name: "Tinkercad", icon: SiTinkercad, tint: "#f9a825", orbit: 3 },
      { name: "Fusion 360", icon: SiAutodesk, tint: "#f2e9fb", orbit: 3 },
      { name: "Docker", icon: SiDocker, tint: "#5fb3f5", orbit: 3 },
      { name: "Cisco Packet Tracer", icon: SiCisco, tint: "#5fc0e8", orbit: 3 },
    ],
  },
  {
    label: "Ways of Working",
    blurb: "How a project actually moves.",
    items: [
      {
        name: "Problem-Solving",
        icon: FaLightbulb,
        tint: "#ffd43b",
        orbit: 1,
        usedIn: [PALENG],
      },
      { name: "Leadership", icon: FaUsers, tint: "#ff5ea8", orbit: 2 },
      {
        name: "Project Management",
        icon: FaDiagramProject,
        tint: "#a98bff",
        orbit: 2,
      },
    ],
  },
];

/* Lay out one cluster.

   Everything is a percentage of a square field, so the node ring stays a
   circle when it rotates — on a non-square field the same percentages
   describe an ellipse, and rotating an ellipse throws nodes past the edges.

   Ring radii and node size are both derived from how many skills land on each
   ring, so a crowded ring pushes outward and shrinks its nodes instead of
   letting them collide. */
function layout(items: Skill[]) {
  const counts = ORBITS.map(
    (o) => items.filter((i) => i.orbit === o.level).length,
  );
  const busiest = Math.max(...counts, 1);

  // Smaller nodes when a ring is crowded, within a legible range.
  const node = Math.max(7, Math.min(12, 14 - busiest * 0.55));

  // A ring must be long enough to seat its nodes without them touching...
  const radii = ORBITS.map((o, i) => {
    const needed = (counts[i] * node * 1.25) / (2 * Math.PI);
    return Math.max(o.base, needed);
  });

  // ...and far enough from the ring inside it that neighbours don't collide
  // across rings either.
  for (let i = 1; i < radii.length; i++) {
    radii[i] = Math.max(radii[i], radii[i - 1] + node * 1.2);
  }

  // Keep the outermost ring, plus half a node, inside the field.
  const limit = 50 - node / 2 - 1.5;
  const outer = radii[radii.length - 1];
  const scale = outer > limit ? limit / outer : 1;
  const scaled = radii.map((r) => r * scale);

  const points = items.map((s) => {
    const ringIndex = s.orbit - 1;
    const onRing = items.filter((i) => i.orbit === s.orbit);
    const i = onRing.indexOf(s);
    const step = (Math.PI * 2) / onRing.length;
    // Offset each ring by a third of a step so rings don't line up radially.
    const angle = i * step - Math.PI / 2 + ringIndex * (step / 3);
    return {
      x: 50 + Math.cos(angle) * scaled[ringIndex],
      y: 50 + Math.sin(angle) * scaled[ringIndex],
    };
  });

  return { points, radii: scaled, node };
}

export default function SkillMap() {
  const [clusterIndex, setClusterIndex] = useState(0);
  const [activeSkill, setActiveSkill] = useState(0);

  const cluster = clusters[clusterIndex];
  const { points, radii, node } = useMemo(
    () => layout(cluster.items),
    [cluster],
  );
  const skill = cluster.items[activeSkill] ?? cluster.items[0];
  const used = skill.usedIn ?? [];
  const ring = ORBITS.find((o) => o.level === skill.orbit)!;

  const totals = useMemo(() => {
    const names = new Set<string>();
    clusters.forEach((c) => c.items.forEach((s) => names.add(s.name)));
    return { skills: names.size, clusters: clusters.length };
  }, []);

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
        <div>
          <h3 className="font-serif text-3xl tracking-tight md:text-4xl">
            Skills
          </h3>
          <p className="mt-2 max-w-md text-sm text-ink/65">
            The closer to the centre, the stronger the ground under me.
          </p>
        </div>
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink/55">
          {totals.skills} skills · {totals.clusters} clusters
        </p>
      </div>

      <div
        role="tablist"
        aria-label="Skill clusters"
        className="mb-8 flex flex-wrap gap-2"
      >
        {clusters.map((c, i) => (
          <button
            key={c.label}
            type="button"
            role="tab"
            aria-selected={i === clusterIndex}
            onClick={() => {
              setClusterIndex(i);
              setActiveSkill(0);
            }}
            className={`rounded-full px-4 py-2 text-[11px] font-bold uppercase tracking-[0.15em] transition-colors ${
              i === clusterIndex
                ? "bg-rose text-cream"
                : "border border-ink/25 text-ink/70 hover:border-rose hover:text-rose"
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        {/* Orbit — rotation pauses the moment a pointer enters, so nodes are
            never a moving target. */}
        <div
          className="orbit @container relative mx-auto aspect-square w-full max-w-[34rem] rounded-3xl border border-ink/15 bg-void/60"
          style={{ "--node": `${node}cqmin` } as CSSProperties}
        >
          {ORBITS.map((o, i) => (
            <span
              key={o.level}
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed transition-colors duration-300"
              style={{
                width: `${radii[i] * 2}%`,
                height: `${radii[i] * 2}%`,
                borderColor:
                  o.level === skill.orbit
                    ? "rgba(255,94,168,0.5)"
                    : "rgba(242,233,251,0.14)",
              }}
            />
          ))}

          {/* The centre is her */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 grid -translate-x-1/2 -translate-y-1/2 place-items-center"
          >
            <Star size={32} className="logo-star" />
          </span>

          <div className="orbit-spin absolute inset-0">
            {cluster.items.map((s, i) => {
              const Icon = s.icon;
              const on = i === activeSkill;
              return (
                <button
                  key={`${s.name}-${i}`}
                  type="button"
                  onMouseEnter={() => setActiveSkill(i)}
                  onFocus={() => setActiveSkill(i)}
                  onClick={() => setActiveSkill(i)}
                  aria-pressed={on}
                  style={{ left: `${points[i].x}%`, top: `${points[i].y}%` }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full"
                >
                  <span
                    style={{
                      width: "var(--node)",
                      height: "var(--node)",
                      borderColor: on ? s.tint : undefined,
                      boxShadow: on ? `0 0 24px -4px ${s.tint}` : undefined,
                    }}
                    className={`orbit-node grid place-items-center rounded-full border bg-void transition-[transform,border-color,box-shadow] duration-300 ${
                      on
                        ? "scale-110 border-2"
                        : "border-ink/25 hover:border-ink/60"
                    }`}
                  >
                    <Icon
                      aria-hidden
                      style={{
                        width: "calc(var(--node) * 0.45)",
                        height: "calc(var(--node) * 0.45)",
                        color: on ? s.tint : "rgba(242,233,251,0.65)",
                      }}
                    />
                  </span>
                  <span className="sr-only">
                    {s.name} — {ORBITS.find((o) => o.level === s.orbit)!.label}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="pointer-events-none absolute bottom-3 left-4 font-mono text-[10px] uppercase tracking-[0.18em] text-ink/45">
            inner ring = strongest
          </p>
        </div>

        {/* Readout */}
        <div className="rounded-3xl border border-ink/15 bg-void/60 p-6 font-mono">
          <p className="text-[10px] uppercase tracking-[0.22em] text-ink/50">
            Readout
          </p>
          <p
            className="mt-3 font-serif text-2xl tracking-tight"
            style={{ color: skill.tint }}
          >
            {skill.name}
          </p>
          <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-ink/55">
            {cluster.label}
          </p>

          <div className="mt-5 flex items-center gap-1.5">
            {ORBITS.map((o) => (
              <span
                key={o.level}
                className="h-1.5 flex-1 rounded-full transition-colors duration-300"
                style={{
                  background:
                    o.level <= 4 - skill.orbit
                      ? skill.tint
                      : "rgba(242,233,251,0.12)",
                }}
              />
            ))}
            <span className="ml-2 text-[10px] uppercase tracking-[0.16em] text-ink/75">
              {ring.label}
            </span>
          </div>

          <div className="mt-6 border-t border-ink/15 pt-5">
            <p className="text-[10px] uppercase tracking-[0.22em] text-ink/50">
              Shipped in
            </p>
            <div className="mt-3 flex items-center gap-3">
              <div
                className="h-1.5 flex-1 overflow-hidden rounded-full bg-ink/12"
                role="img"
                aria-label={`${used.length} of ${TOTAL_PROJECTS} projects`}
              >
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${(used.length / TOTAL_PROJECTS) * 100}%`,
                    background: skill.tint,
                  }}
                />
              </div>
              <span className="text-xs tabular-nums text-ink/70">
                {used.length}/{TOTAL_PROJECTS}
              </span>
            </div>

            <ul className="mt-4 space-y-1.5 text-xs text-ink/75">
              {used.length ? (
                used.map((p) => (
                  <li key={p} className="flex gap-2">
                    <span aria-hidden="true" style={{ color: skill.tint }}>
                      ›
                    </span>
                    {p}
                  </li>
                ))
              ) : (
                <li className="text-ink/50">
                  Not used in a listed project yet
                </li>
              )}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
