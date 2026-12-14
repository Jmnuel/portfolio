// Every piece of copy, link and project on the site lives here.

// Update if a custom domain is added; sitemap, robots, canonical URLs and JSON-LD all use it.
export const siteUrl = "https://jmanueligdalino.vercel.app";

export const profile = {
  name: "Jhon Manuel Igdalino",
  shortName: "Manuel",
  initials: "JM",
  roles: ["Software Developer", "Full-Stack Web & Mobile", "UI/UX"],
  location: "Catbalogan City, Samar, PH",
  status: "Open to internships & freelance",
  headline: "I build AI-powered web and mobile products for real communities.",
  bio: "BS Information Technology student at Samar State University. I design, build and ship full-stack apps — from classroom platforms to disaster-response dashboards — and I lean on AI tooling to move from idea to production fast.",
  photo: "/me.webp",
  email: "jmanueligdalino@gmail.com",
  links: {
    github: "https://github.com/Jmnuel", // the GitHub link is hidden when this is empty
    linkedin: "https://www.linkedin.com/in/jmanueligdalino",
  },
};

export const education = {
  school: "Samar State University",
  course: "Bachelor of Science in Information Technology",
  place: "Catbalogan City, Samar",
};

export const focus = [
  {
    title: "Software Development",
    body: "Turning academic and community problems into reliable software — from classroom platforms and civic tools to offline-first disaster response systems.",
  },
  {
    title: "Full-Stack Web & Mobile",
    body: "Next.js, Node.js and React Native apps on Supabase, Postgres or Firebase — offline-first where it matters.",
  },
  {
    title: "UI/UX Design",
    body: "Figma to production. Interfaces that feel calm, fast and obvious for teachers, rescuers, residents and artists.",
  },
];

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  problem: string;
  features: string[];
  stack: string[];
  role: string;
  team?: string[];
  status: string;
  url: string;
  image: string;
  year: string;
  category: string;
};

export const projects: Project[] = [
  {
    slug: "syneed",
    name: "SyneED",
    tagline: "Classrooms that stay connected.",
    summary:
      "A classroom platform that brings class work, communication and consent-led safety tools into one focused Android experience.",
    problem:
      "Teachers juggle group chats, paper schedules and separate apps to reach students, and families worry about safety on the way to class. SyneED puts the classroom hub, messaging and opt-in safety tools in one place, with role-based access for teachers, students and administrators.",
    features: [
      "Classroom hub with schedules, tasks and submissions",
      "Realtime class chat and progress views",
      "Opt-in, consent-led foreground location sharing",
      "Admin approval for new teacher accounts",
      "In-app support requests and cancellable 30-day account deletion",
      "Interactive 3D virtual classroom on the landing page",
    ],
    stack: ["Next.js", "Supabase", "React Native", "Android", "Three.js"],
    role: "Project Lead & Full-Stack Developer",
    team: [
      "Jhon Manuel Igdalino — Project Lead & Full-Stack",
      "Nemenrose Enoveso — UI/UX & Frontend",
      "Chassey Gabon — Backend & Systems Architect",
      "Gerard Bryan Ramos — QA & Product Operations",
    ],
    status: "Academic project · Android",
    url: "https://syneed.vercel.app/",
    image: "/projects/syneed.webp",
    year: "2024–2025",
    category: "EdTech",
  },
  {
    slug: "tanom",
    name: "TANOM",
    tagline: "Plant right, even in a changing climate.",
    summary:
      "1st Place at SSU Student AgriTech Innovation Pitch Fest 2026: a climate- and hazard-aware GIS Android app with AR for crop suitability mapping in Catbalogan City.",
    problem:
      "Nearly half of Filipino farm operators are 50 or older, while El Niño, La Niña, typhoons, floods and landslides make every planting harder to judge. TANOM combines a Python geospatial pipeline across 2,817 250 m blocks, an offline-first Android app with ARCore crop previews, and a web dashboard for local agriculture offices so farmers in Catbalogan know what to plant, where and when.",
    features: [
      "Offline-first crop suitability scoring across 2,817 250 m blocks in Catbalogan",
      "AR crop preview (ARCore) showing mature height, growth and spacing grids",
      "6 supported crops: Coconut, Abaca, Cacao, Rice, Cassava and Camote",
      "Hour-by-hour spraying windows, farm plan reminders and pest symptom guide",
      "Bilingual English and Waray interface with read-aloud support",
      "Agriculture office web dashboard for verifying farmer reports and climate alerts",
    ],
    stack: ["React Native", "Expo", "Mapbox", "ARCore", "Supabase", "Python", "Three.js"],
    role: "Full-Stack Developer",
    team: [
      "Jhon Manuel Igdalino — Full-Stack Developer",
      "Nemenrose Enoveso — Research",
      "Chassey Gabon — Pitch",
    ],
    status: "1st Place · AgriTech Pitch Fest",
    url: "https://tanom-seven.vercel.app/",
    image: "/projects/tanom.webp",
    year: "2026",
    category: "AgriTech · GIS",
  },
  {
    slug: "ka-andam",
    name: "KA-ANDAM",
    tagline: "Disaster response & early warning for Catbalogan City.",
    summary:
      "My BSIT capstone project: an offline-first disaster response mobile app for citizens and rescuers (CDRRMO & CSWDO) paired with a Next.js command center for Catbalogan City.",
    problem:
      "During typhoons and floods, citizens need clear early warnings and safe routes even when cell signal drops, while CDRRMO and CSWDO responders need one live view of reports, evacuation centers and deployed teams. KA-ANDAM combines a React Native mobile app with offline Catbalogan maps and LoRa mesh chat alongside a Next.js web command center built on Supabase and PostGIS.",
    features: [
      "Interactive Mapbox map with real-time GPS, hazard layers, evacuation centers and offline road routing",
      "Early warnings, PAGASA signals and 24-hour rain, wind and sea forecast push alerts",
      "Photo-based hazard reporting, help requests, go-bag checklist and emergency hotlines",
      "In-app responder messaging, ChassBot AI assistant and offline LoRa mesh chat",
      "CDRRMO & CSWDO rescuer modes with live operations, mission routing and field assessments",
      "Next.js web command center for coordinating teams, alerts and incident reports",
    ],
    stack: ["React Native", "Expo", "Next.js", "Supabase", "PostGIS", "Mapbox", "Tailwind CSS"],
    role: "Full-Stack Developer",
    status: "Capstone · In progress",
    url: "https://ka-andam.vercel.app/",
    image: "/projects/ka-andam.webp",
    year: "2026",
    category: "Disaster Response",
  },
  {
    slug: "samar-agos",
    name: "SAMAR-AGOS",
    tagline: "Smart water monitoring and response.",
    summary:
      "Residents know what to expect. Water providers know where to act. A platform that links community water reports to monitoring, forecasting and field response.",
    problem:
      "Water interruptions in Catbalogan are reported through scattered calls and posts, so providers react late and residents are left guessing. SAMAR-AGOS turns community reports into operational evidence, forecasts shortages before they become severe, and closes the loop with advisories residents confirm.",
    features: [
      "Community reports and incident tracking",
      "Consumption trends and demand forecasting",
      "Reservoir view and shortage early warning",
      "Work orders for field responders",
      "Barangay and service-zone map with weather data",
      "Demo scenarios: dry season, pump failure, pipeline leak",
    ],
    stack: ["JavaScript", "Firebase", "Firestore", "Leaflet", "Open-Meteo"],
    role: "Full-Stack Developer",
    team: ["Team Los Codigos · rSCENE 2026 Hackathon"],
    status: "Live · Hackathon build",
    url: "https://samar-agos-ic9sb.web.app/",
    image: "/projects/samar-agos.webp",
    year: "2026",
    category: "Civic Tech",
  },
  {
    slug: "siningsumpay",
    name: "SiningSumpay",
    tagline: "Art from local artists, on your wall.",
    summary:
      "An Android marketplace where collectors discover original art from local artists, preview it in their room, and pay safely.",
    problem:
      "Local artists in Samar have few safe channels to sell, and buyers hesitate to pay before seeing a piece. SiningSumpay holds payment until the artwork arrives, lets collectors preview work at real size in their room, and gives artists commissions and payouts in one app. It began as a Team Los Codigos prototype at the rSCENE 2025 Hackathon; the full system was built in 2026.",
    features: [
      "View in Room — real-size camera preview with frames",
      "Personalized feed, search and price filters",
      "Offers and commissions with deposits",
      "Escrow-style payouts via GCash, Maya, GrabPay or card",
      "Map of nearby shows, galleries and art shops",
      "Verified artist badges, stories and QR artist cards",
    ],
    stack: ["Next.js", "Supabase", "React Native", "Android"],
    role: "Full-Stack Developer",
    status: "Android · APK available",
    url: "https://siningsumpay-web.vercel.app/",
    image: "/projects/siningsumpay.webp",
    year: "2026",
    category: "Marketplace",
  },
];

export const experience = [
  {
    period: "Nov 2026",
    title: "1st Place · SSU AgriTech Innovation Pitch Fest",
    org: "Team Los Codigos · TANOM",
    body: "Built the full TANOM system — offline-first GIS Android app with ARCore, Python geospatial pipeline, Supabase backend, agriculture office dashboard and 3D web showcase — winning 1st Place and advancing to the regional competition.",
  },
  {
    period: "2026 — Now",
    title: "Capstone Project · KA-ANDAM",
    org: "Samar State University · BSIT",
    body: "Building an offline-first disaster response mobile app for citizens, CDRRMO and CSWDO — with offline maps, LoRa mesh chat and a Next.js command center for Catbalogan City.",
  },
  {
    period: "2025 — 2026",
    title: "Resource Speaker & Workshop Facilitator · Figma",
    org: "SSU Information Technology Society",
    body: "Spoke and led hands-on UI/UX and Figma workshops for SSU IT students two years running — Shape IT with Figma (Oct 2025) and Design With Figma (Sep 2026), covering interface fundamentals, interactive prototyping and digital layouts.",
  },
  {
    period: "2025 — 2026",
    title: "Hackathon & Community Developer · Team Los Codigos",
    org: "rSCENE Hackathon · Catbalogan City",
    body: "Built SAMAR-AGOS (2026) and prototyped SiningSumpay (2025) at rSCENE, then took SiningSumpay from Figma to a full Android release.",
  },
  {
    period: "2024 — Now",
    title: "Software Development",
    org: "BS Information Technology · Samar State University",
    body: "Studying IT coursework while designing and building full-stack software solutions and systems for academic and community projects.",
  },
];

export type Hackathon = {
  name: string;
  full: string;
  date: string;
  theme: string;
  where: string;
  host: string;
  team: string;
  project?: string; // must match a project name to link its case study
  stage?: string; // e.g. "prototype", shown next to the project name
  result: string;
};

const rscene = {
  name: "rSCENE Hackathon",
  full: "Regional Smart Communities Exposition & Networking Engagement",
  where: "Catbalogan City, Samar",
  host: "DOST Region VIII · City Government of Catbalogan",
  team: "Los Codigos",
  result: "Participant",
};

export const hackathons: Hackathon[] = [
  {
    name: "SSU AgriTech Pitch Fest 2026",
    full: "SSU Student AgriTech Innovation Pitch Fest 2026 · DOST–PCAARRD RAISE Phase 2",
    date: "November 10, 2026",
    theme: "AgriTech Innovation for Agriculture, Fisheries & Natural Resources",
    where: "RIC Building, Samar State University, Catbalogan City",
    host: "SSU SIGISDAC · SSU Innovation Office",
    team: "Los Codigos",
    project: "TANOM",
    result: "1st Place",
  },
  {
    ...rscene,
    name: "rSCENE Hackathon 2026",
    date: "October 6, 2026",
    theme: "The Living Tapestry — Weaving the Threads of Innovation and Heritage",
    project: "SAMAR-AGOS",
  },
  {
    ...rscene,
    name: "rSCENE Hackathon 2025",
    date: "June 16, 2025",
    theme: "Kauswagan: Harnessing Technology towards Sustainable Development",
    project: "SiningSumpay",
    stage: "prototype",
  },
];

// `icon` is a simple-icons export name; entries without one render as text chips.
export const stack: { name: string; icon?: string }[][] = [
  [
    { name: "C", icon: "siC" },
    { name: "Python", icon: "siPython" },
    { name: "JavaScript", icon: "siJavascript" },
    { name: "TypeScript", icon: "siTypescript" },
    { name: "React Native", icon: "siReact" },
    { name: "Expo", icon: "siExpo" },
    { name: "Next.js", icon: "siNextdotjs" },
    { name: "Node.js", icon: "siNodedotjs" },
    { name: "Three.js", icon: "siThreedotjs" },
    { name: "Tailwind CSS", icon: "siTailwindcss" },
    { name: "shadcn/ui", icon: "siShadcnui" },
  ],
  [
    { name: "Supabase", icon: "siSupabase" },
    { name: "PostgreSQL", icon: "siPostgresql" },
    { name: "PostGIS" },
    { name: "MySQL", icon: "siMysql" },
    { name: "WatermelonDB" },
    { name: "Firebase", icon: "siFirebase" },
    { name: "Mapbox", icon: "siMapbox" },
    { name: "Netlify", icon: "siNetlify" },
    { name: "Vercel", icon: "siVercel" },
    { name: "Figma", icon: "siFigma" },
    { name: "Canva" },
    { name: "Claude Code", icon: "siClaude" },
    { name: "Codex" },
    { name: "Cursor", icon: "siCursor" },
    { name: "Windsurf", icon: "siWindsurf" },
    { name: "Antigravity" },
    { name: "Replit", icon: "siReplit" },
  ],
];

export const stats = [
  { value: 5, suffix: "", label: "Products built" },
  { value: 23, suffix: "", label: "Tools in the stack" },
  { value: 3, suffix: "", label: "Competitions joined" },
  { value: 3, suffix: "", label: "Disciplines: Web · Mobile · UX" },
];

// "Now" section: what Manuel is focused on at the moment. Update `updated` whenever this changes.
export const now = {
  updated: "November 2026",
  items: [
    "Building KA-ANDAM, my BSIT capstone project for Catbalogan City's disaster response.",
    "Advancing TANOM to the regional AgriTech competition after winning 1st Place at SSU AgriTech Pitch Fest 2026.",
    "Deepening full-stack web, mobile and geospatial development across community projects.",
    "Open to internships and freelance opportunities.",
  ],
};

// "Uses" page. Each group renders only if it has items.
export type UsesGroup = { group: string; items: { name: string; note: string; icon?: string }[] };
export const uses: UsesGroup[] = [
  {
    group: "AI tools",
    items: [
      { name: "Claude Code", note: "Agentic coding in the terminal, from planning to shipping.", icon: "siClaude" },
      { name: "Codex", note: "A second AI pair programmer for code generation and review." },
      { name: "Cursor", note: "AI code editor for day-to-day building and refactors.", icon: "siCursor" },
      { name: "Windsurf", note: "AI code editor with agentic multi-file edits.", icon: "siWindsurf" },
      { name: "Antigravity", note: "Agent-first IDE for planning and running larger changes." },
      { name: "Replit", note: "Quick prototypes and hosted demos in the browser.", icon: "siReplit" },
      { name: "Google Gemini", note: "Powers the AI assistant on this site.", icon: "siGooglegemini" },
    ],
  },
  {
    group: "Languages & frameworks",
    items: [
      { name: "Next.js", note: "Web apps and landing pages, including this portfolio.", icon: "siNextdotjs" },
      { name: "React Native", note: "Android apps like KA-ANDAM, TANOM, SyneED and SiningSumpay.", icon: "siReact" },
      { name: "Expo", note: "Builds, navigation and over-the-air updates for React Native.", icon: "siExpo" },
      { name: "TypeScript & JavaScript", note: "The language behind most of my projects.", icon: "siTypescript" },
      { name: "Node.js", note: "APIs and server-side work.", icon: "siNodedotjs" },
      { name: "Python & C", note: "Geospatial data pipelines, scripting and coursework.", icon: "siPython" },
      { name: "Tailwind CSS & shadcn/ui", note: "Styling and accessible UI building blocks.", icon: "siTailwindcss" },
      { name: "Three.js", note: "3D on the web, like the hero on this site.", icon: "siThreedotjs" },
    ],
  },
  {
    group: "Data & backend",
    items: [
      { name: "Supabase", note: "Postgres, auth and storage for most of my apps.", icon: "siSupabase" },
      { name: "Firebase & Firestore", note: "Auth and realtime data for SAMAR-AGOS.", icon: "siFirebase" },
      { name: "PostgreSQL, PostGIS & MySQL", note: "Relational and geospatial databases, including PostGIS for KA-ANDAM.", icon: "siPostgresql" },
      { name: "Mapbox", note: "Interactive and offline-ready maps for KA-ANDAM and TANOM.", icon: "siMapbox" },
      { name: "SQLite", note: "On-device offline storage for TANOM's 2,817-block suitability grid.", icon: "siSqlite" },
      { name: "WatermelonDB", note: "Offline-first local database for React Native." },
    ],
  },
  {
    group: "Design & deploy",
    items: [
      { name: "Figma", note: "Wireframes, UI design and prototypes.", icon: "siFigma" },
      { name: "Canva", note: "Pitch decks, posters and social graphics." },
      { name: "Vercel", note: "Hosting for Next.js apps, including this site.", icon: "siVercel" },
      { name: "Netlify", note: "Static sites and quick deploys.", icon: "siNetlify" },
    ],
  },
  // TODO: add a "Hardware" group (laptop, phone, peripherals) and an "Editor & terminal" group.
];

export const nav = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "stack", label: "Stack" },
  { id: "contact", label: "Contact" },
];
