/* One source of truth for the work, shared by the home page grid and the
   individual case-study pages under /work/[slug]. */

export const palette = {
  void: "#0d0720",
  nebula: "#150c2c",
  deepViolet: "#12082a",
  blush: "#ffb3d9",
  petal: "#c56ce0",
  rose: "#ff5ea8",
  olive: "#a98bff",
};

/* A project only gets its own page once it has a `detail`. Cards without one
   stay on the home page and link nowhere — better than a thin page. */
export type ProjectDetail = {
  /* One line under the title on the case-study page. */
  summary: string;
  /* What was wrong before the thing existed. */
  problem: string[];
  /* What she personally built — first person, specific. */
  role: string[];
  stack: string[];
  facts: { label: string; value: string }[];
};

export type Project = {
  slug: string;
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
  detail?: ProjectDetail;
};

export const projects: Project[] = [
  {
    slug: "rfi-response-agent",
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
    detail: {
      summary:
        "An internal tool that answers Request-for-Information spreadsheets from a company's own approved history.",
      problem: [
        "A Request for Information arrives as a spreadsheet with hundreds of questions, and every one has almost certainly been answered before — somewhere, in some earlier workbook nobody can find.",
        "So the team answered them by hand: search old files, find something close, copy, paste, reword. Days of work, and the quality depended on who happened to remember which past bid to look in.",
      ],
      role: [
        "I led the front end in Next.js and Tailwind — the knowledge base screens where approved Q&A files are uploaded, the extraction view that shows questions being pulled out of a draft workbook, and the dashboard that tracks a run from upload to download.",
        "I also worked on the back end: the API routes handling upload, processing, and export, which is where the workbook is parsed, matched against the knowledge base, sent to Azure OpenAI for drafting, and written back out as a filled-in file.",
      ],
      stack: [
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Azure OpenAI",
        "REST APIs",
      ],
      facts: [
        { label: "Role", value: "Front-end lead, some back end" },
        { label: "Team", value: "Software Engineer Intern" },
        { label: "Where", value: "Innodata Knowledge Services Inc." },
        { label: "Year", value: "2026" },
      ],
    },
  },
  {
    slug: "lit-matrix",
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
    detail: {
      summary:
        "The Skills Matrix module of a five-part internal platform: one searchable answer to “who on this team knows what?”",
      problem: [
        "The wider platform covers a legal business unit's daily work — AI search, resource utilization, a media repository, and a document assistant. The fifth module, and the one I owned, is the Skills Matrix.",
        "Before it, finding out who knew a given tool or language meant asking around over email and trusting whoever answered first. Nobody had a view of the whole unit at once, so staffing decisions ran on memory.",
      ],
      role: [
        "I built the Skills Matrix end to end. On the client: a matrix grid of people against skills, a network view for seeing clusters rather than rows, tier filters to narrow by proficiency, per-employee detail modals, and roll-up stats across the unit.",
        "On the server: an Express API with Prisma over PostgreSQL holding the skills and employee records, shaped so both the grid and the network view read from the same query rather than drifting apart.",
      ],
      stack: [
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Express",
        "Prisma",
        "PostgreSQL",
      ],
      facts: [
        { label: "Role", value: "Full stack, Skills Matrix module" },
        { label: "Team", value: "Software Engineer Intern" },
        { label: "Where", value: "Innodata Knowledge Services Inc." },
        { label: "Year", value: "2026" },
      ],
    },
  },
  {
    slug: "myspace-cafe",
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
    detail: {
      summary:
        "A café kiosk customers order from, and the pantry ledger behind the counter that keeps up with them.",
      problem: [
        "A small café runs two systems that never talk: whatever the customer orders from, and whatever the owner uses to work out what is running out. The till knows a matcha latte was sold; the stock sheet does not.",
        "So the pantry gets counted by hand at closing, and the first sign that something has run out is a customer asking for it.",
      ],
      role: [
        "I built both halves as one app. The kiosk side is the menu customers browse and order from, with a checkout flow and order statuses; every item carries a short code and an SKU that can be looked up by scan.",
        "The counter side tracks each product's stock on hand, its ingredient cost against its menu price, and alert rules — either a low-stock threshold or a price threshold — that fire into an alert log. Popularity and price history are drawn as sparklines so a slow week is visible before it becomes a bad month.",
        "The Express server exposes it all as a small REST API — menu products, trends, alerts, SKU lookup, kiosk orders and checkout — plus a Gemini-backed advisor endpoint for questions about the menu. The Web Audio API generates the kiosk's confirmation sounds directly, so there are no audio files to ship.",
      ],
      stack: [
        "React 19",
        "TypeScript",
        "Vite",
        "Tailwind CSS",
        "Express",
        "Google Gemini",
        "Web Audio API",
      ],
      facts: [
        { label: "Role", value: "Solo, full stack" },
        { label: "Type", value: "Personal project" },
        { label: "Surface", value: "Customer kiosk + owner dashboard" },
        { label: "Year", value: "2026" },
      ],
    },
  },
  {
    slug: "garbo",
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
    detail: {
      summary:
        "A smart waste management system for local officials — schedules, incidents, fleet, and reports in one dashboard.",
      problem: [
        "Waste collection in a local government unit runs on paper routes and phone calls. Nobody can see, at once, which barangays were collected today, which truck is where, or which complaint from last week is still open.",
        "The information exists — it is just scattered across whoever happens to be holding it, which makes reporting a reconstruction exercise rather than a lookup.",
      ],
      role: [
        "A five-person CIT-U team project. I designed the wireframes and built front-end interfaces, working for accessibility and clear data visualization so the dashboards stay readable to someone who is not a daily computer user.",
        "The system covers a home dashboard, collection schedules, an incident logbook, alerts, fleet tracking, community announcements, and a reports view that charts the data and exports it to PDF. It sits on Supabase, with a service layer per domain and React Query holding the client cache.",
      ],
      stack: [
        "Next.js",
        "TypeScript",
        "Supabase",
        "PostgreSQL",
        "React Query",
        "Recharts",
        "Tailwind CSS",
      ],
      facts: [
        { label: "Role", value: "Wireframes and front end" },
        { label: "Team", value: "5 contributors" },
        { label: "Where", value: "CIT-University" },
        { label: "Year", value: "2026" },
      ],
    },
  },
  {
    slug: "reflectly",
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
    slug: "palengkart",
    title: "PalengKart",
    category: "Full-Stack Development · Personal Project",
    year: "2026",
    description:
      "A web-based inventory ledger for sari-sari stores and palengke stalls. Started as a C#/.NET console kiosk for a CIT-U course, then rebuilt as a Next.js app: a product catalogue with search and category filters, a dashboard showing inventory value and low-stock alerts, and a sales report over any date range. Stock is never stored as a counter — every sale, delivery, and correction is logged, and the total is computed from that history. Runs on Prisma and SQLite, deployed to a single Linux box behind Caddy.",
    surface: palette.deepViolet,
    accent: palette.rose,
    soft: palette.void,
    frame: "browser",
    repo: "https://github.com/helidastar/palengKart",
    detail: {
      summary:
        "An inventory ledger for a sari-sari store — where the stock count is derived from history, not typed in.",
      problem: [
        "A sari-sari or palengke stall runs on a notebook. Stock is a number someone wrote down, and once it drifts from reality there is no way to find out where it went wrong — only to recount everything and write a new number.",
        "It began as a C#/.NET console kiosk for a CIT-U course: browse products, build a cart, print a receipt, log the transaction to a text file. That proved the idea but could only ever run on the one machine it was installed on.",
      ],
      role: [
        "I rebuilt it as a web app so it could run on the phone behind the counter. There is a dashboard with inventory value, low-stock alerts, and recent activity; a product catalogue with search and category filters; and a sales report covering units and revenue over any date range you pick.",
        "The decision I care about most: stock is never a stored counter. Every change — a sale, a delivery, a correction — is written as a stock movement, and the current total is computed from that history. A wrong number is now a traceable event rather than a mystery. Searches that return nothing are logged too, so the owner can see what customers ask for that the shelf does not carry.",
        "I deployed it myself: a Docker image on one small Linux box with Caddy in front holding the certificate. Serverless was the wrong shape — the shop's data is a SQLite file on disk, and a fresh filesystem per request would lose it.",
      ],
      stack: [
        "Next.js",
        "TypeScript",
        "Prisma",
        "SQLite",
        "Tailwind CSS",
        "Docker",
        "Caddy",
      ],
      facts: [
        { label: "Role", value: "Solo, full stack and deploy" },
        { label: "Started as", value: "C#/.NET console app, CIT-U" },
        { label: "Runs on", value: "One Linux box behind Caddy" },
        { label: "Year", value: "2024 — 2026" },
      ],
    },
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function casedStudies() {
  return projects.filter((p) => p.detail);
}
