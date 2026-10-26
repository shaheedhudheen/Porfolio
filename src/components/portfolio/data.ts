export const SITE = {
  name: "Ahammed Shaheedhudheen",
  domain: "shaheedhudheen.dev",
  role: "Software Developer",
  location: "Kochi, India",
  email: "shaheedhudheenpambalath@gmail.com",
  github: "https://github.com/shaheedhudheen",
  linkedin: "https://linkedin.com/in/Ahammed",
};

export const NAV_LINKS = [
  { label: "about", href: "#about" },
  { label: "projects", href: "#projects" },
  { label: "stack", href: "#stack" },
  { label: "experience", href: "#experience" },
  { label: "contact", href: "#contact" },
];

export const HERO = {
  eyebrow: "// software developer · kochi, india",
  titlePlain1: "Ahammed Shaheedhudheen",
  titlePlain2: "crafts",
  titleAccent: "clean",
  titlePlain3: "digital experiences.",
  paragraph: [
    { text: "I'm a " },
    { text: "full-stack software developer", bold: true },
    { text: " focused on crafting clean, user-focused digital experiences. With a B.Tech in Computer Science, I build across " },
    { text: "web, mobile and geospatial products", bold: true },
    { text: " — turning complex problems into " },
    { text: "shipped, production-ready software", bold: true },
    { text: "." },
  ],
  stats: [
    { label: "Experience", value: "2+ years" },
    { label: "Education", value: "B.Tech · ", accent: "CSE" },
    { label: "Core stack", value: "React · ", accent: "Flutter" },
    { label: "Based in", value: "Kochi · ", accent: "India" },
  ],
};

export const ABOUT = {
  facts: [
    { label: "Based in", value: "Kochi, India" },
    { label: "Role", value: "Software Developer" },
    { label: "Focus", value: "Full-stack · Mobile" },
    { label: "Frontend", value: "React · Next.js · Flutter" },
    { label: "Backend", value: "Node.js · PostgreSQL" },
    { label: "Education", value: "B.Tech · CUSAT" },
    { label: "Status", value: "Open to work", accent: true },
  ],
  headingPlain1: "Turning",
  headingAccent: "complex",
  headingPlain2: "problems into clean, user-focused software.",
  paragraphs: [
    [
      { text: "Detail-oriented developer with a " },
      { text: "B.Tech in Computer Science", bold: true },
      { text: " and hands-on experience across the full software development lifecycle — from " },
      { text: "analyzing complex problems", bold: true },
      { text: " to streamlining processes and delivering " },
      { text: "user-focused solutions", bold: true },
      { text: "." },
    ],
    [
      { text: "I combine strong " },
      { text: "technical proficiency", bold: true },
      { text: " with project coordination and documentation skills, and I've delivered in roles spanning " },
      { text: "full-stack web platforms, mobile-first apps and geospatial data", bold: true },
      { text: " — always translating requirements into tangible outcomes." },
    ],
    [
      { text: "Currently building a " },
      { text: "P2P marketplace", bold: true },
      { text: " at Cybersapient Technologies. Adaptable and committed to " },
      { text: "continuous learning", bold: true },
      { text: ", with a proven ability to collaborate effectively across teams." },
    ],
  ],
};

export type Project = {
  index: string;
  mostRecent?: boolean;
  badge: string;
  titlePlain: string;
  titleAccent: string;
  category: string;
  meta: { label: string; value: string }[];
  description: string;
  highlight: string;
  links: { label: string; href: string; external: boolean }[];
  wide?: boolean;
};

export const PROJECTS: Project[] = [
  {
    index: "01",
    badge: "React Native",
    titlePlain: "Location Services",
    titleAccent: "App",
    category: "Mobile · Geo services",
    meta: [
      { label: "Stack", value: "React Native · Express · Maps API" },
      { label: "Data", value: "PostgreSQL · PostGIS" },
    ],
    description:
      "Mobile-first application providing location-based services, with complex mapping integrations, spatially-indexed queries and a fully responsive interface built for real-world conditions.",
    highlight:
      "Complex mapping integrations on a mobile-first foundation — responsive down to the last pixel.",
    links: [{ label: "GitHub ↗", href: "https://github.com/shaheedhudheen", external: true }],
  },
  {
    index: "02",
    badge: "In production",
    titlePlain: "Client Web",
    titleAccent: "Portal",
    category: "Web · Production system",
    meta: [
      { label: "Stack", value: "React.js · Node.js" },
      { label: "Scope", value: "Full SDLC · UI architecture" },
    ],
    description:
      "Scalable client-facing application deployed to live production through the full SDLC — reusable responsive UI components, hardened reliability and measurably faster teams.",
    highlight:
      "20+ defects resolved, core architecture refactored, developer onboarding time cut by 20%.",
    links: [{ label: "GitHub ↗", href: "https://github.com/shaheedhudheen", external: true }],
  },
  {
    index: "03",
    mostRecent: true,
    wide: true,
    badge: "Next.js + React Native",
    titlePlain: "Peer-to-Peer",
    titleAccent: "Marketplace",
    category: "Full-stack · Web + Mobile",
    meta: [
      { label: "Stack", value: "Next.js · React Native · Node.js / Express" },
      { label: "Data", value: "PostgreSQL · PostGIS · Elasticsearch" },
    ],
    description:
      "A two-sided marketplace supporting web and mobile clients on a shared Node.js/Express backend — secure, role-based authentication for buyers and sellers, property listings powered by PostGIS geospatial queries, and Elasticsearch for instant search responsiveness.",
    highlight:
      "Geospatial listing queries, role-based auth, and search that responds before you finish typing.",
    links: [{ label: "GitHub ↗", href: "https://github.com/shaheedhudheen", external: true }],
  },
];

export const STACK = [
  {
    label: "Languages",
    items: ["JavaScript", "Dart", "SQL", "Python", "Java", "C / C++"],
  },
  {
    label: "Frontend",
    items: ["React.js", "Next.js", "Flutter", "React Native", "HTML5 · CSS3", "Tailwind CSS"],
  },
  {
    label: "Backend",
    items: ["Node.js", "Express.js", "REST APIs", "PostgreSQL", "MongoDB", "MySQL"],
  },
  {
    label: "Tools & Platforms",
    items: ["Git · GitHub", "Linux", "VS Code", "Scripting & Automation"],
  },
  {
    label: "Practices",
    items: ["Troubleshooting", "Incident Management", "Documentation", "Networking"],
  },
  {
    label: "Productivity & Data",
    items: ["MS Office Suite", "Google Workspace", "Report Generation"],
  },
];

export const EXPERIENCE = [
  {
    period: "2025 — 2026",
    role: "Full Stack Developer Intern",
    company: "Cybersapient Technologies",
    points: [
      "Built a P2P marketplace supporting web (Next.js) and mobile (React Native) clients on a shared Node.js/Express backend",
      "Streamlined onboarding with secure, role-based authentication for buyers and sellers",
      "Enabled complex location-based queries with property listings powered by PostgreSQL/PostGIS",
      "Boosted search responsiveness and data accessibility by integrating Elasticsearch",
      "Enhanced navigation and UX through interactive mapping APIs",
    ],
  },
  {
    period: "2024 — 2025",
    role: "Junior Software Developer",
    company: "Inskade Technologies Pvt. Ltd.",
    points: [
      "Deployed a scalable client-facing application to live production through the full SDLC",
      "Built responsive, reusable UI components ensuring cross-device compatibility",
      "Resolved 20+ software defects and delivered new feature modules to boost reliability",
      "Optimized system performance by refactoring core architecture and data processing logic",
      "Authored technical documentation, cutting developer onboarding time by 20%",
    ],
  },
];

export const EDUCATION = {
  label: "Education",
  degree: "B.Tech — Computer Science & Engineering",
  school: "Cochin University of Science and Technology, Kochi",
  detail: "CGPA 7.0 · First Class",
};

export const CONTACT = {
  headingPlain1: "Got an idea",
  headingPlain2: "worth",
  headingAccent: "building?",
  location: "KOCHI, INDIA",
  links: [
    { label: "GitHub", href: "https://github.com/shaheedhudheen", external: true },
    { label: "LinkedIn", href: "https://linkedin.com/in/Ahammed", external: true },
    { label: "Email", href: "mailto:shaheedhudheenpambalath@gmail.com", external: false },
  ],
};
