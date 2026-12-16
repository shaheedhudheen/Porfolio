import type {
  ContactLink,
  Experience,
  Fact,
  NavItem,
  Project,
  RichTextPart,
  SiteInfo,
  Slogan,
  StackCategory,
  Stat,
} from "./types";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Site-wide metadata — single source of truth for identity and links. */
export const SITE: SiteInfo = {
  name: "Ahammed Shaheedhudheen",
  domain: "shaheedhudheen.dev",
  role: "Full Stack Developer",
  location: "Dubai, UAE",
  email: "shaheedhudheenpambalath@gmail.com",
  github: "https://github.com/shaheedhudheen",
  linkedin: "https://www.linkedin.com/in/ahammed-shaheedhudheen",
  resumeUrl: `${basePath}/resume.pdf`,
};

/** Primary navigation targets, in display order. */
export const NAV_LINKS: NavItem[] = [
  { label: "about", href: "#about" },
  { label: "projects", href: "#work" },
  { label: "stack", href: "#stack" },
  { label: "experience", href: "#experience" },
  { label: "contact", href: "#contact" },
];

export const HERO: {
  eyebrow: string;
  line1: string;
  slogans: Slogan[];
  paragraph: RichTextPart[];
  stats: Stat[];
} = {
  eyebrow: "// full stack developer · dubai, uae",
  line1: "Ahammed Shaheedhudheen",
  slogans: [
    { plain1: "builds", accent: "products", plain2: "people rely on." },
    { plain1: "turns", accent: "ideas", plain2: "into Products." },
    { plain1: "builds", accent: "apps", plain2: "from zero to production." },
    { plain1: "builds", accent: "software", plain2: "people use." },
    { plain1: "turns", accent: "code", plain2: "into real products." },
    { plain1: "solves", accent: "hard", plain2: "problems with code." },
    { plain1: "designs & ships", accent: "modern", plain2: "apps." },
  ],
  paragraph: [
    { text: "I'm a " },
    { text: "Software Engineer & Full Stack Developer", bold: true },
    { text: " with 3+ years of experience building " },
    { text: "scalable web, mobile, and cloud applications", bold: true },
    { text: ". Shipping across React, Next.js, Flutter, Node.js, and FastAPI — from " },
    { text: "GKE microservices", bold: true },
    { text: " to real-time AI features." },
  ],
  stats: [
    { label: "Experience", valueAccent: "3+", valueSuffix: " years" },
    { label: "Platforms", valuePrefix: "Web · ", valueAccent: "Mobile" },
    { label: "Core Stack", valuePrefix: "React · ", valueAccent: "Node" },
    { label: "Based in", valuePrefix: "Dubai, ", valueAccent: "UAE" },
  ],
};

export const ABOUT: {
  facts: Fact[];
  headingPlain1: string;
  headingAccent: string;
  headingPlain2: string;
  paragraphs: RichTextPart[][];
} = {
  facts: [
    { label: "Based in", value: "Dubai, UAE" },
    { label: "Role", value: "Full Stack Developer" },
    { label: "Focus", value: "Web · Mobile · AI" },
    { label: "Frontend", value: "React · Next.js · Flutter" },
    { label: "Backend", value: "Node.js · FastAPI · SQL" },
    { label: "Cloud", value: "GCP (GKE) · AWS · Docker" },
    { label: "Status", value: "Available immediately", accent: true },
  ],
  headingPlain1: "Turning",
  headingAccent: "complex",
  headingPlain2: "engineering problems into scalable software.",
  paragraphs: [
    [
      { text: "Software Engineer and Full Stack Developer with " },
      { text: "over 3 years of experience", bold: true },
      { text: " designing, building, and shipping scalable web, mobile, and cloud applications across the full software development life cycle." },
    ],
    [
      { text: "At " },
      { text: "Inskade Technologies Pvt. Ltd.", bold: true },
      { text: ", I architected " },
      { text: "RESTful APIs and containerized microservices", bold: true },
      { text: " (Node.js, Python/FastAPI) on Google Kubernetes Engine, engineered sub-second search with " },
      { text: "Elasticsearch and PostgreSQL/PostGIS", bold: true },
      { text: ", and shipped 60fps cross-platform Flutter apps with 95%+ test coverage." },
    ],
    [
      { text: "My work spans " },
      { text: "LLM integrations (Claude, Gemini)", bold: true },
      { text: ", real-time systems (" },
      { text: "WebSockets, WebRTC", bold: true },
      { text: "), and secure authentication flows (OAuth2/OIDC, Keycloak, JWT, RBAC) — alongside independent products like " },
      { text: "DoItTogether", bold: true },
      { text: " and published browser extensions." },
    ],
  ],
};

export const PROJECTS: Project[] = [
  {
    index: "01",
    badge: "React 19 · TypeScript",
    titlePlain: "System",
    titleAccent: "Craft",
    category: "Interactive System Design Platform",
    meta: [
      { label: "Stack", value: "React 19 · TypeScript · Vite · Tailwind CSS v4" },
      { label: "Modules", value: "Traffic Simulator · Capacity Estimator · Rate Limiter" },
    ],
    description:
      "Interactive system design mastery platform featuring a live animated traffic simulator (DNS → CDN → ALB → Redis → Primary/Replica DB with failover & surge chaos), back-of-the-envelope capacity estimator, Token/Leaky Bucket rate-limit playground, and spaced-repetition flashcards.",
    highlight:
      "Includes a Human-Scale Latency Visualizer that scales 0.5 ns L1 cache access to 1 second so RAM, NVMe, HDD, and transatlantic round-trips become intuitive.",
    links: [
      {
        label: "GitHub",
        href: "https://github.com/shaheedhudheen/system-design-platform",
        external: true,
        icon: "github",
      },
    ],
  },
  {
    index: "02",
    badge: "Socket.IO · Real-Time",
    titlePlain: "SyncPlay",
    titleAccent: "Web",
    category: "Low-Latency Watch Party · WebSockets",
    meta: [
      { label: "Stack", value: "React 19 · TypeScript · Node.js / Express · Socket.IO" },
      { label: "Engine", value: "YouTube IFrame API · HTML5 Video · Drift Sync" },
    ],
    description:
      "Low-latency synchronized video watch-party app keeping playback, seeks, collaborative queues, live chat, and floating reactions locked in sync across remote browsers with automated loopback suppression.",
    highlight:
      "Built drift compensation, in-app YouTube search, persistent rooms, saved playlists, and 3-second auto-advance transitions across shared queues.",
    links: [
      {
        label: "GitHub",
        href: "https://github.com/shaheedhudheen/syncplay-web",
        external: true,
        icon: "github",
      },
    ],
  },
  {
    index: "03",
    badge: "0 MB Idle RAM · ~35 KB",
    titlePlain: "Vol",
    titleAccent: "Lite",
    category: "Native Android · Systems Utility",
    meta: [
      { label: "Platform", value: "Android 8.0+ (API 26–34)" },
      { label: "Stack", value: "Pure Android Framework Java · Zero Dependencies" },
    ],
    description:
      "Ultra-lightweight (~35 KB) hardware volume button replacement engineered for 0 MB idle RAM, 0% idle CPU, and zero Accessibility permissions across five surfaces: Notification Shade bar, Quick Settings tiles, 4×1 widget, home shortcuts, and an optional floating edge pill.",
    highlight:
      "Avoids battery-draining Accessibility services by combining NotificationManager, TileService, static broadcast widgets, and smart Call vs. Media stream routing.",
    links: [
      {
        label: "GitHub",
        href: "https://github.com/shaheedhudheen/VolLite",
        external: true,
        icon: "github",
      },
    ],
  },
  {
    index: "04",
    badge: "Firefox · Gemini + Gemma 4",
    titlePlain: "Quick",
    titleAccent: "Pad",
    category: "Browser Extension · Voice AI",
    meta: [
      { label: "Platform", value: "Firefox 142+ (WebExtensions Sidebar)" },
      { label: "Pipeline", value: "Gemini 3.8 Flash (ASR) → Gemma 4 26B / 31B" },
    ],
    description:
      "Local-first Firefox sidebar notepad built with zero framework overhead, context-menu snippet capture, and an opt-in multilingual voice pipeline that transcribes speech across 26+ UI languages and rewrites it into clear English notes while keeping the original transcript visible.",
    highlight:
      "Zero background timers, zero telemetry, and isolated AI request builders in plain HTML/CSS/JavaScript so notes stay privately inside the local Firefox profile.",
    links: [
      {
        label: "GitHub",
        href: "https://github.com/shaheedhudheen/quickpad",
        external: true,
        icon: "github",
      },
    ],
  },
  {
    index: "05",
    mostRecent: true,
    wide: true,
    badge: "TypeScript Monorepo",
    titlePlain: "DoIt",
    titleAccent: "Together",
    category: "Real-Time Shared Productivity · Web + Mobile",
    meta: [
      { label: "Clients", value: "React 18 · React Native (Expo) · Zustand · TanStack Query" },
      { label: "Backend", value: "Node.js / Express · Prisma · PostgreSQL · Socket.IO · Docker" },
    ],
    description:
      "Mobile-first shared productivity platform built around a two-person partnership model — syncing daily routines, 5-daily prayer tracking, shared bucket-list cards, role-scoped todos, and a monthly activity calendar live over WebSockets.",
    highlight:
      "Structured as an npm workspaces TypeScript monorepo sharing Zod schemas across Express/Prisma, React web, and Expo mobile with 6-character invite pairing and rotating JWT refresh tokens.",
    links: [
      {
        label: "GitHub",
        href: "https://github.com/shaheedhudheen/DoItTogether",
        external: true,
        icon: "github",
      },
    ],
  },
];

export const PROJECTS_CALLOUT: {
  prefix: string;
  strong1: string;
  middle: string;
  strong2: string;
  stat: string;
} = {
  prefix: "Open-source & shipped projects across ",
  strong1: "full-stack web, mobile, browser extensions",
  middle: " and ",
  strong2: "native Android",
  stat: "79 public repos",
};

export const STACK: StackCategory[] = [
  {
    label: "Programming Languages",
    items: ["TypeScript", "JavaScript", "Java", "Python", "SQL"],
  },
  {
    label: "Frontend & Mobile",
    items: [
      "React · Next.js",
      "Flutter · React Native",
      "Tailwind CSS · Responsive Design",
      "React Hooks · Redux",
      "REST / GraphQL Integration",
    ],
  },
  {
    label: "Backend",
    items: [
      "Node.js · Spring Boot",
      "RESTful APIs · GraphQL · gRPC",
      "Socket.io · WebSockets",
      "OAuth · JWT",
      "API Rate Limiting · Encryption",
    ],
  },
  {
    label: "Databases",
    items: ["PostgreSQL", "MySQL · SQL Server", "MongoDB", "Redis", "Supabase"],
  },
  {
    label: "DevOps & Cloud",
    items: [
      "Git · GitHub · GitLab",
      "GitHub Actions · GitLab CI · Jenkins",
      "Docker · Kubernetes",
      "AWS · Azure · GCP",
      "Vercel · Linux",
    ],
  },
  {
    label: "Testing & Observability",
    items: ["Jest", "Cypress", "Playwright", "PyTest", "Postman"],
  },
  {
    label: "AI",
    items: [
      "Claude · ChatGPT · Codex",
      "Opencode · Antigravity",
      "Deepseek · Qwen · GLM",
      "Prompt Engineering",
      "AI Output Validation · Workflow Integration",
    ],
  },
];

export const EXPERIENCE: Experience[] = [
  {
    period: "Jun 2023 — Apr 2026",
    role: "Full Stack Developer",
    company: "Inskade Technologies Pvt. Ltd. — Kochi, India",
    description:
      "Designed and delivered scalable web and mobile applications with Next.js, React Native, Flutter, Node.js/Express, and Python/FastAPI on Google Kubernetes Engine (GKE). Engineered sub-second search with Elasticsearch and PostgreSQL/PostGIS, integrated Claude/Gemini LLM pipelines over Socket.IO, built enterprise Keycloak (OAuth2/OIDC) and ERP API gateways, added WebRTC media capture for computer vision, and shipped 60fps Flutter apps backed by CI/CD pipelines with 95%+ test coverage.",
  },
  {
    period: "Jul 2022 — May 2023",
    role: "Freelance Web Developer",
    company: "Self-Employed — Remote",
    description:
      "Delivered custom web applications end-to-end using React.js, Vue.js, and Svelte with 100% on-time delivery. Configured domain infrastructure, DNS records (A, CNAME, MX), SSL certificates, and hosting environments, while providing ongoing maintenance, automated backups, and technical handover documentation for long-term retainer clients.",
  },
];

export const EDUCATION: Experience[] = [
  {
    period: "2022",
    role: "B.Tech — Computer Science & Engineering",
    company: "Cochin University of Science and Technology (CUSAT)",
    description: "Graduated First Class (CGPA 7.0 / 10) in Kochi, India.",
  },
];

export const CONTACT: {
  headingLine1: string;
  headingPlain: string;
  headingAccent: string;
  location: string;
  links: ContactLink[];
} = {
  headingLine1: "Got a product",
  headingPlain: "worth",
  headingAccent: "building?",
  location: "DUBAI, UAE",
  links: [
    { label: "GitHub", href: SITE.github, external: true },
    { label: "LinkedIn", href: SITE.linkedin, external: true },
    { label: "Email", href: `mailto:${SITE.email}`, external: false },
    { label: "Resume", href: SITE.resumeUrl, download: true },
  ],
};
