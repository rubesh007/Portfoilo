// Single source of truth for portfolio content — mirrors the latest resume.
// Edit this file to update the site; components just render it.

export const profile = {
  name: "Rubesh Kumar S",
  handle: "RUBESH",
  title: "Full-Stack Engineer",
  company: "NeoAistriq",
  yearsExperience: 2.4,
  location: "Vellore, Tamil Nadu, India",
  email: "rubeshkumardev@gmail.com",
  phone: "+91 63837 47961",
  phoneHref: "tel:+916383747961",
  linkedin: "https://www.linkedin.com/in/rubesh-kumar-s-674804384",
  github: "https://github.com/rubesh007",
  portfolio: "https://rubeshkumar-portfolio.vercel.app",
  resume: "/Rubesh_Kumar_Resume.pdf",
  summary:
    "Full-stack engineer with 2.4 years of hands-on experience building web products with React, TypeScript, Node.js and PostgreSQL, plus Angular 16 to 19 front-end experience. ElevenLabs ElevenAgents certified Partner Deployment Engineer. Currently shipping LatticePro at NeoAistriq — an esports coaching and team-management platform — owning backend APIs, real-time features and the production launch.",
  objective:
    "To grow as a full-stack and AI engineer in a product-focused organization that values ownership — building reliable, user-friendly products that use LLM-based agents and automation to solve real problems.",
  learning: "AI agents & Agentic AI",
  roles: ["FULL-STACK ENGINEER", "BACKEND & API BUILDER", "REAL-TIME SYSTEMS DEV", "AI AGENTS APPRENTICE"],
};

export const heroStats = [
  { value: 222, label: "PRs merged", sub: "246 raised · largest contributor · 9 months" },
  { value: 12, label: "Security issues fixed", sub: "own audit · all merged", suffix: "/12" },
  { value: 19, label: "Jira tickets closed", sub: "all assigned · ~1 week", suffix: "/19" },
  { value: 6, label: "RBAC user roles", sub: "access control shipped" },
];

export const characterSheet = [
  { k: "CLASS", v: "Full-Stack Engineer" },
  { k: "GUILD", v: "NeoAistriq" },
  { k: "ACTIVE QUEST", v: "LatticePro (live)" },
  { k: "BASE CAMP", v: "Vellore, Tamil Nadu" },
  { k: "MAIN WEAPONS", v: "React · TypeScript · Node.js · PostgreSQL" },
];

export const education = [
  {
    title: "ElevenAgents Certified Partner Deployment Engineer",
    place: "ElevenLabs",
    meta: "Nov 2026 · Production voice agent, reviewed by an ElevenLabs engineer",
  },
  {
    title: "B.Tech — Information Technology",
    place: "Kingston Engineering College, Tamil Nadu",
    meta: "CGPA 7.9 · Class of 2023",
  },
  {
    title: "MERN Full Stack — Grade “A”",
    place: "SLA Institute, Chennai",
    meta: "Aug 2025 · Cert. ID SLA2025815714",
  },
  {
    title: "JavaScript Certification",
    place: "United Latino Students Association",
    meta: "Certified",
  },
];

export const languages = ["English", "Tamil", "Telugu", "Kannada", "Hindi"];

// `core` = the bold "main stack" from the resume (shown as EQUIPPED).
export const skillGroups = [
  {
    id: "frontend",
    name: "Front End",
    tier: "EPIC",
    items: [
      { n: "React", core: true },
      { n: "TypeScript", core: true },
      { n: "JavaScript (ES6+)" },
      { n: "Vite" },
      { n: "HTML5" },
      { n: "CSS3" },
      { n: "Tailwind CSS" },
      { n: "Bootstrap" },
      { n: "TanStack Query" },
      { n: "React Router" },
      { n: "i18next" },
      { n: "Next.js" },
      { n: "Context API" },
      { n: "Angular 16–19" },
      { n: "Angular Material" },
    ],
  },
  {
    id: "backend",
    name: "Back End",
    tier: "LEGENDARY",
    items: [
      { n: "Node.js", core: true },
      { n: "Express", core: true },
      { n: "Prisma ORM", core: true },
      { n: "REST APIs" },
      { n: "Zod" },
      { n: "JWT" },
      { n: "BullMQ" },
      { n: "Socket.IO" },
    ],
  },
  {
    id: "db",
    name: "Databases",
    tier: "RARE",
    items: [{ n: "PostgreSQL", core: true }, { n: "MongoDB" }, { n: "MySQL" }, { n: "Redis" }],
  },
  {
    id: "cloud",
    name: "Cloud & DevOps",
    tier: "RARE",
    items: [
      { n: "Google Cloud Run" },
      { n: "Cloud Storage" },
      { n: "Docker" },
      { n: "nginx" },
      { n: "GitHub Actions" },
      { n: "Cloudflare Workers" },
      { n: "Vercel" },
      { n: "Git / GitHub" },
    ],
  },
  {
    id: "testing",
    name: "Testing",
    tier: "UNCOMMON",
    items: [{ n: "Playwright" }, { n: "Jest" }, { n: "Supertest" }, { n: "Vitest" }, { n: "ESLint" }, { n: "Postman" }],
  },
  {
    id: "ai",
    name: "AI & Data",
    tier: "EPIC",
    items: [
      { n: "ElevenLabs ElevenAgents", core: true },
      { n: "Gemini API" },
      { n: "Claude Code" },
      { n: "GitHub Copilot" },
      { n: "Antigravity" },
      { n: "AI video analysis integration" },
      { n: "OCR stat extraction" },
    ],
  },
];

export const quests = [
  {
    id: "neoaistriq",
    status: "ACTIVE",
    role: "Software Engineer",
    company: "NeoAistriq",
    date: "Feb 2026 — Present",
    place: "Vellore, Tamil Nadu (Remote)",
    blurb: "Core team of LatticePro, from the early days through the production launch.",
    bullets: [
      "Largest contributor on the team: 246 PRs raised, 222 merged in 9 months (about 80 features, 120+ bug fixes).",
      "Built the invitations, organizations, teams, scheduling and notifications backend — then the coach dashboard, coach assessments, subscription plans and parent dashboard.",
      "Ran an internal security audit: confirmed 12 real issues, fixed and merged all 12.",
      "Kept production running: fixed the migration job, moved email to Microsoft Graph, serialised deployments and cut wasted CI runs.",
      "Led the QA and certification fix cycles before launch; took features from ticket to confirmed working on the live site.",
    ],
    loot: ["222 PRs merged", "12/12 security fixes", "19/19 tickets"],
  },
  {
    id: "cognitive",
    status: "COMPLETE",
    role: "Full Stack Developer",
    company: "Cognitive Mobile Technology Pvt. Ltd.",
    date: "Aug 2025 — Feb 2026",
    place: "Chennai (Hybrid)",
    blurb: "Full-stack delivery across React.js, Angular and Node.js projects.",
    bullets: [
      "Contributed to full-stack projects using React.js, Node.js and modern frameworks with efficient server-side logic.",
      "Implemented role-based authentication and RESTful API integration.",
      "Deployed a Management App on Vercel with smooth CI/CD workflows.",
      "Built responsive, production-ready UI screens for the Cybot product using Angular 16 to 19, TypeScript, SCSS and Angular Material.",
      "Migrated the entire dashboard from Angular 16 to Angular 19 with no breaking changes, and fixed mobile responsiveness issues across all breakpoints.",
      "Improved load times and rendering performance by optimizing change detection and reducing unnecessary DOM operations.",
    ],
    loot: ["Angular 16→19", "RBAC", "REST APIs", "Vercel CI/CD"],
  },
  {
    id: "vizionsys",
    status: "COMPLETE",
    role: "Developer",
    company: "Vizionsys",
    date: "Jul 2023 — Jul 2024",
    place: "Bengaluru, Karnataka",
    blurb: "Front-end focused role — responsive UI and performance.",
    bullets: [
      "Delivered responsive UI components using React.js, Tailwind CSS and Bootstrap.",
      "Optimized React components and cut load times by about 30%.",
      "Implemented dark/light mode to improve accessibility.",
    ],
    loot: ["−30% load time", "Dark / light mode"],
  },
];

export const featuredProject = {
  title: "LatticePro",
  tag: "FLAGSHIP · LIVE IN PRODUCTION",
  role: "Software Engineer · NeoAistriq",
  description:
    "An esports coaching and team-management platform. I own large parts of the backend APIs, the real-time layer and the production launch — plus the coach, player and parent experiences on top.",
  features: [
    { t: "Role-based access control", d: "Organizations, invitations, teams, scheduling, notifications and subscription plans — secured across 6 user roles." },
    { t: "Real-time live updates", d: "Socket.IO with Redis so dashboards refresh instantly without a page reload." },
    { t: "Security hardening", d: "CSRF protection, Redis-backed rate limiting and JWT blacklisting." },
    { t: "Game Skills", d: "OCR stat extraction from screenshot-based games, role-aware scoring and team PDF export." },
    { t: "AI video analysis", d: "Integrated an AI video analysis service with identity-token auth, progress tracking and plan gating." },
    { t: "Parental-consent flow", d: "Parent dashboard and country-aware rules for minor players." },
    { t: "Design system & i18n", d: "Reusable UI component library with design tokens, fully translated with i18next, responsive on mobile and tablet." },
    { t: "CI/CD & testing", d: "Google Cloud Run + GitHub Actions, production DB bootstrap, revived Playwright E2E suite plus Jest and Supertest API tests." },
  ],
  stack: ["React", "TypeScript", "Node.js", "Express", "Prisma", "PostgreSQL", "Redis", "Socket.IO", "BullMQ", "Cloud Run", "Playwright"],
};

export const sideProjects = [
  {
    title: "Speech to Text",
    role: "Full-Stack Developer · Personal project",
    description:
      "Real-time multilingual transcription: speak in Hindi, English or a mix and the transcript streams onto the screen as you talk. The browser streams 16 kHz mic audio over a WebSocket to a Node backend that proxies the Gemini Live API (so the key never reaches the client), with a PostgreSQL-backed history dashboard (create, search, edit, delete) and a keyless demo mode.",
    tags: ["React", "Node.js", "WebSocket", "Gemini Live API", "PostgreSQL"],
    github: "https://github.com/rubeshkumardev007/speech-to-text",
    live: "https://speech-to-text-rubesh.onrender.com/",
  },
  {
    title: "N.V. Furniture Quotations",
    role: "Full-Stack Developer · Client project",
    description:
      "Quotation manager for a chair sales and repair business: create, edit and duplicate quotations with GST on/off, auto-numbering, and A4 PDF export with preview, print and WhatsApp share. Runs fully in the browser with localStorage, JSON backup/restore and a responsive layout, covered by unit tests for the calculation engine.",
    tags: ["React", "Vite", "Tailwind CSS", "jsPDF", "Vercel"],
    live: "https://nvfurniture.vercel.app/",
  },
  {
    title: "NovaMart Voice Agent",
    role: "Voice AI Developer · ElevenLabs certification project",
    description:
      "Customer-support voice agent embedded as a web widget on a demo storefront. Server tools look up orders, verify the caller's identity (account number + postcode) and only then update a shipping address; multi-language support and a reviewed, approved agent config. Built for the ElevenAgents Partner Deployment Engineer certification.",
    tags: ["ElevenLabs ElevenAgents", "Node.js", "Serverless APIs", "JavaScript"],
    live: "https://novamart-widget-beta.vercel.app/",
  },
  {
    title: "KVB Software Solutions",
    role: "Front-End Developer · Company website",
    description:
      "Marketing website rebuilt from a single static page into Next.js (App Router) and Tailwind CSS v4: Framer Motion scroll reveals, tilt and magnetic-button micro-interactions, light/dark theme, SEO metadata with JSON-LD business schema, and a section-per-component structure.",
    tags: ["Next.js", "Tailwind CSS", "Framer Motion", "SEO"],
    live: "https://kvb-software-solutions.vercel.app/",
  },
  {
    title: "Blueslate",
    role: "Full-Stack Developer · Personal project",
    description:
      "AI receptionist platform for businesses, piloted with a youth esports franchise (XP League Frisco). \"Sage\" answers questions about pricing, programs and schedules by phone, browser mic or text chat, and saves captured leads and call logs to a dashboard. Built on a Vapi voice agent, Claude-powered responses and Supabase, with a live voice demo on the landing page. Deployed on Vercel.",
    tags: ["Next.js", "TypeScript", "Supabase", "Vapi", "Claude API", "Voice AI"],
    github: "https://github.com/rubeshneo/blueslate",
    live: "https://blueslate.vercel.app",
  },
  {
    title: "AI Note-Taking App",
    role: "Full-Stack Developer · Personal project",
    description:
      "Note-taking app with login/registration, a dashboard and profile, and AI assistance through the Gemini API. Built on Next.js with a typed Drizzle ORM + libSQL data layer, Zod-validated APIs and a Radix UI component set.",
    tags: ["Next.js", "TypeScript", "Gemini API", "Drizzle ORM", "Tailwind CSS"],
    github: "https://github.com/rubesh007/AI-NoteTaking-App",
    live: "https://smartnotes-rubesh.vercel.app",
  },
  {
    title: "Discord SSO Login",
    role: "Full-Stack Developer · Personal project",
    description:
      "React login page with Discord OAuth2 single sign-on, backed by an Express server that handles the authorization-code exchange and fetches the user profile. Deployed on Vercel.",
    tags: ["React", "Node.js", "Express", "OAuth2"],
    github: "https://github.com/rubesh007/Authenticate-via-Discord-SSO-on-React-Login-Page",
    live: "https://authenticate-via-discord-sso-on-rea.vercel.app",
  },
  {
    title: "Management System",
    role: "React Developer · Personal project",
    description:
      "Training-institute management app with separate Admin, Trainer and Student dashboards: batches, courses, trainers, students, enrollments, attendance, mock interviews, internships, projects and tests. Role-based login and routing, reusable UI components and a responsive layout; data is stored in the browser. Demo login: admin@gmail.com / admin. Deployed on Vercel.",
    tags: ["React", "Vite", "Tailwind CSS", "React Router", "Role-based access"],
    image: "/images/management_system.png",
    github: "https://github.com/rubesh007/ManageMent-System",
    live: "https://manage-ment-system.vercel.app/",
  },
  {
    title: "Cricket Bat Selector",
    role: "Next.js Developer · Personal project",
    description:
      "Bat selection app with secure authentication, an interactive comparison tool and recommendation logic to guide buying choices. React Context for state management and a polished, responsive UI.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Context API"],
    image: "/images/cricket_bat_app.png",
    github: "https://github.com/rubesh007/BatSelector",
  },
];

// Corporate projects: no public GitHub repo, so no code link.
export const officeProjects = [
  {
    title: "Servo Desk",
    role: "Front-End Developer · Vizionsys",
    description:
      "Service-management solution built with React, Tailwind CSS and Bootstrap: modular components with Hooks, RESTful API integration, role-based authentication, a custom dark/light mode toggle and accessibility-minded performance work.",
    tags: ["React", "Tailwind CSS", "Bootstrap", "REST APIs"],
    image: "/images/servodesk_ui.png",
  },
  {
    title: "Cybot Dashboard",
    role: "Full Stack Developer · Cognitive Mobile Technology",
    description:
      "Responsive production UI screens for the Cybot product in Angular, TypeScript, SCSS and Angular Material. Migrated the entire dashboard from Angular 16 to Angular 19 with no breaking changes, fixed mobile responsiveness across all breakpoints and improved rendering performance by optimizing change detection.",
    tags: ["Angular 16–19", "TypeScript", "SCSS", "Angular Material"],
  },
];

export const achievements = [
  {
    icon: "trophy",
    rarity: "LEGENDARY",
    title: "ElevenAgents Certified",
    text: "Earned the ElevenLabs ElevenAgents Partner Deployment Engineer certification (Nov 2026) by building a NovaMart voice agent as a web widget, reviewed line by line by an ElevenLabs engineer. Gated address changes behind a verified Subagent with an attempt limit and lockout; 16 of 16 tests passed.",
  },
  {
    icon: "bug",
    rarity: "LEGENDARY",
    title: "Bug Slayer",
    text: "Closed all 19 Jira tickets assigned to me (2 Highest, 5 High priority) in a roughly 1-week QA push — and fixed 31 more defects from internal QA reports.",
  },
  {
    icon: "trophy",
    rarity: "LEGENDARY",
    title: "Top Contributor",
    text: "Largest contributor of merged PRs on the LatticePro core team — 222 merged PRs in 9 months.",
  },
  {
    icon: "gamepad",
    rarity: "EPIC",
    title: "India Gaming Show 2026",
    text: "Represented NeoAistriq and Fractal KX at India Gaming Show 2026, presenting products to visitors and partners.",
  },
  {
    icon: "users",
    rarity: "EPIC",
    title: "Party Leader",
    text: "Led a 3-member team to deliver MERN applications on time.",
  },
  {
    icon: "zap",
    rarity: "RARE",
    title: "Speed Run",
    text: "Optimized React components and reduced load times by about 30%.",
  },
  {
    icon: "rocket",
    rarity: "RARE",
    title: "Shipped It",
    text: "Owned CI/CD on Google Cloud Run with GitHub Actions and took LatticePro from early days to production launch.",
  },
];

export const lockedAchievement = {
  title: "???  Agent Whisperer",
  text: "Ship an LLM-based AI agent to production. Progress: learning AI agents and Agentic AI right now.",
};
