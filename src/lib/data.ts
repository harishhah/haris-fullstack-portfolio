export const site = {
  name: "Muhammad Haris Shah",
  shortName: "Haris Shah",
  initials: "HS",
  title: "Full Stack Developer & Backend Engineer",
  url: "https://haris-fullstack-portfolio.vercel.app",
  email: "engrharisshah1122@gmail.com",
  phoneDisplay: "+966 55 054 1731",
  phoneHref: "tel:+966550541731",
  whatsapp: "https://wa.me/966550541731",
  linkedin: "https://www.linkedin.com/in/haris-shah-582794280",
  github: "https://github.com/HarisShah1122",
  cv: "/Haris_Shah_CV.pdf",
  location: "Dammam, Saudi Arabia",
  currentRole: "CMS Support at Square Root Logistics",
  timezone: "GMT+3 (Arabia Standard Time)",
} as const;

export const navItems = [
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Work", href: "#work" },
  { name: "Experience", href: "#experience" },
  { name: "Skills", href: "#skills" },
  { name: "Contact", href: "#contact" },
];

export const hero = {
  availability: "Open to Full Stack / Backend opportunities (on-site, hybrid & remote)",
  locationLine: "Based in Dammam, Saudi Arabia · Currently CMS Support at Square Root Logistics",
  headlineLead: "I turn complex business problems into",
  headlineAccent: "production software",
  headlineTail: "that scales.",
  subheadline:
    "3+ years of experience building SaaS platforms, backend systems, APIs, microservices, and AI-integrated applications for healthcare, hospitality, HR, and enterprise clients.",
  snapshot: [
    { label: "API uptime", value: "99.9%", detail: "500+ daily transactions" },
    { label: "Deployment errors", value: "−40%", detail: "Dockerized CI/CD on AWS" },
    { label: "Response time", value: "−40%", detail: "gRPC + Redis tuning" },
    { label: "Release cadence", value: "Zero-downtime", detail: "GitHub Actions pipelines" },
  ],
  snapshotFooter: "Dammam, Saudi Arabia · GMT+3",
} as const;

export const stats = [
  { value: "3+", label: "Years shipping production software" },
  { value: "15+", label: "Full-stack applications delivered" },
  { value: "99.9%", label: "API uptime in production" },
  { value: "24h", label: "Typical response time" },
];

export const marqueeItems = [
  "TypeScript",
  "Node.js",
  "React",
  "Next.js",
  "PostgreSQL",
  "MongoDB",
  "Redis",
  "Docker",
  "AWS",
  "FastAPI",
  "gRPC",
  "NestJS",
  "n8n",
  "LLM APIs",
  "BullMQ",
  "GraphQL",
  "GitHub Actions",
  "TanStack Query",
];

export const about = {
  label: "About",
  title: "Engineering-led, business-minded.",
  paragraphs: [
    "I'm Muhammad Haris Shah — a full-stack developer and backend engineer based in Dammam, Saudi Arabia. For 3+ years I've designed, shipped, and operated production software: SaaS platforms, REST APIs, microservices, and AI-integrated tools used by teams across healthcare, hospitality, HR, and logistics.",
    "Currently, I work as CMS Support at Square Root Logistics, where I keep content management systems and internal platforms running — day-to-day CMS operations, troubleshooting, content updates, and system support for logistics operations. In parallel, I'm actively open to Full Stack Developer and Backend Engineer roles (on-site, hybrid, and remote) where I can own features end to end.",
    "I care about the parts of software that decide whether a product survives contact with real users: reliability, clear architecture, measurable outcomes, and support that doesn't stop at launch.",
  ],
  highlights: [
    {
      title: "Production reliability",
      text: "APIs handling 500+ daily transactions at 99.9% uptime, with zero-downtime releases.",
    },
    {
      title: "Business problem solving",
      text: "Features measured in outcomes — 40% fewer deployment errors, 30% less manual work.",
    },
    {
      title: "AI & automation",
      text: "LLM integrations and n8n workflows that cut agent and operations workload.",
    },
    {
      title: "International teams",
      text: "Shipped for clients in Germany and enterprise accounts across time zones.",
    },
    {
      title: "CMS & system support",
      text: "Hands-on platform operations, troubleshooting, and content system ownership.",
    },
  ],
  facts: [
    { label: "Location", value: "Dammam, Saudi Arabia" },
    { label: "Current role", value: "CMS Support · Square Root Logistics" },
    { label: "Open to", value: "Full Stack / Backend · on-site, hybrid, remote" },
    { label: "Work authorization", value: "Authorized to work in Saudi Arabia · valid transferable Iqama" },
    { label: "Languages", value: "English (professional) · Urdu (native)" },
    { label: "Response time", value: "Typically within 24 hours" },
  ],
} as const;

export const services = [
  {
    index: "01",
    icon: "layers",
    title: "SaaS Platforms",
    text: "Multi-user products built around real business workflows — HR, payroll, healthcare, and hospitality — with authentication, dashboards, and billing that hold up in production.",
  },
  {
    index: "02",
    icon: "server",
    title: "Backend & APIs / Microservices",
    text: "REST APIs, gRPC services, event-driven job queues, and business logic designed for throughput, observability, and 99.9% uptime.",
  },
  {
    index: "03",
    icon: "sparkles",
    title: "AI-Integrated Applications",
    text: "LLM-powered features — content generation, intelligent responses, and AI-assisted workflows — wired into real products, not demos.",
  },
  {
    index: "04",
    icon: "workflow",
    title: "Business Automation (n8n + LLM)",
    text: "n8n workflows and integrations that connect systems, remove repetitive work, and cut manual configuration overhead across operations.",
  },
  {
    index: "05",
    icon: "monitor",
    title: "Desktop Apps & Hardware Integration",
    text: "Electron applications that drive printers, card encoders, and payment terminals — offline-capable and built to run unattended.",
  },
  {
    index: "06",
    icon: "life-buoy",
    title: "CMS & System Support / Operations",
    text: "Day-to-day CMS operations, troubleshooting, content updates, and platform support that keep content and internal systems available.",
  },
];

export type Project = {
  slug: string;
  index: string;
  name: string;
  tagline: string;
  category: string;
  description: string;
  problem: string;
  solution: string;
  outcomes: string[];
  tech: string[];
  links: { label: string; href: string; external?: boolean }[];
  meta?: string;
  featured: boolean;
};

export const projects: Project[] = [
  {
    slug: "enterprise-hospitality-platform",
    index: "01",
    name: "Enterprise Hospitality Platform",
    tagline: "End-to-end hotel operations, from booking to checkout",
    category: "SaaS · Hospitality",
    description:
      "A full-stack hospitality management system covering bookings, guest data, inventory, and staff workflows — with smart room-lock and payment-gateway integration.",
    problem:
      "Hotel operations ran across disconnected tools. Reservations, check-ins, room status, and payments never spoke to each other, so front-desk staff re-entered data and lost time on every shift.",
    solution:
      "Built a unified platform with real-time operational dashboards, smart room-lock integration, automated guest email workflows, and payment processing — containerized and deployed on-premise in production.",
    outcomes: ["−30% manual front-desk tasks", "On-premise production", "Real-time room & booking state"],
    tech: ["Node.js", "Express.js", "PostgreSQL", "Docker", "TanStack Query", "React.js"],
    links: [{ label: "Code", href: "https://github.com/HarisShah1122", external: true }],
    featured: true,
  },
  {
    slug: "kiosk-hospitality-desktop-app",
    index: "02",
    name: "Kiosk Hospitality Desktop App",
    tagline: "Self-service check-in that runs unattended",
    category: "Desktop · Electron",
    description:
      "A cross-platform Electron application for hotel self-service kiosks — check-in, reservations, payments, and physical hardware integration in one stable interface.",
    problem:
      "Hotels needed reliable self-service check-in that could take payments and drive card encoders, receipt printers, and payment terminals without any staff intervention.",
    solution:
      "Shipped an offline-capable Electron + React application with a local database and hardware integration through Koffi — deployed across hospitality sites in Germany.",
    outcomes: ["Production in Germany", "Zero reported stability issues", "Hundreds of guests / month"],
    tech: ["Electron", "React.js", "Koffi", "Node.js", "SQLite"],
    links: [{ label: "Code", href: "https://github.com/HarisShah1122", external: true }],
    featured: true,
  },
  {
    slug: "pharmacy-inventory-billing",
    index: "03",
    name: "Pharmacy Inventory & Billing System",
    tagline: "Inventory, billing, and analytics at scale",
    category: "SaaS · Healthcare",
    description:
      "Inventory tracking, billing, invoicing, and analytics with integrated payment gateways — serving 50+ pharmacies and multiple businesses from one platform.",
    problem:
      "Pharmacies needed one reliable system for stock, invoices, payments, and business insight across locations — without spreadsheets or manual reconciliation.",
    solution:
      "Delivered a MERN platform with real-time stock alerts, invoice generation, payment integration, and analytics dashboards, shipped through a Docker + GitHub Actions CI/CD pipeline.",
    outcomes: ["200+ invoices / month", "Real-time stock alerts", "CI/CD with GitHub Actions"],
    tech: ["React.js", "Node.js", "Express.js", "PostgreSQL", "Docker", "GitHub Actions"],
    links: [{ label: "Code", href: "https://github.com/HarisShah1122", external: true }],
    featured: false,
  },
  {
    slug: "empleado-hr-payroll",
    index: "04",
    name: "Empleado — HR & Payroll SaaS",
    tagline: "Payroll automation for distributed workforces",
    category: "SaaS · HR-Tech",
    description:
      "Core payroll-automation features for a cloud HR & payroll platform, serving 3+ distributed client workforces with compliance-ready calculations.",
    problem:
      "HR teams were processing payroll manually across distributed workforces, with every cycle costing days of admin time and inviting avoidable errors.",
    solution:
      "Delivered payroll automation features with Node.js, Express.js, and NestJS — deterministic calculations, audit-friendly workflows, and interfaces HR teams actually use.",
    outcomes: ["−25% manual HR admin time", "3+ client workforces", "Services with NestJS"],
    tech: ["Node.js", "Express.js", "NestJS", "PostgreSQL", "React.js"],
    links: [],
    meta: "Private client work · Veevo Tech",
    featured: false,
  },
  {
    slug: "spext-voice-sms-platform",
    index: "05",
    name: "SPEXT — Voice & SMS Platform",
    tagline: "AI-assisted messaging at enterprise scale",
    category: "Platform · AI + n8n",
    description:
      "A voice and SMS communication platform with scheduled messaging on BullMQ, customizable templates, WebSocket delivery analytics, and LLM-generated responses.",
    problem:
      "Enterprise teams configured campaigns by hand, agents drafted every response manually, and no one had live visibility into message delivery.",
    solution:
      "Built scheduled messaging with a BullMQ job queue, template management, WebSocket-driven delivery analytics, n8n orchestration, and LLM APIs for auto-generated templates and routine replies.",
    outcomes: ["−30% manual configuration", "−20% agent workload", "Multi-account rollout"],
    tech: ["Node.js", "BullMQ", "WebSockets", "n8n", "LLM APIs", "PostgreSQL"],
    links: [],
    meta: "Private client work · Veevo Tech",
    featured: false,
  },
  {
    slug: "client-websites",
    index: "06",
    name: "Halal World Depot & Hydro Seal Insulation",
    tagline: "Client websites, shipped and live",
    category: "Web · Client work",
    description:
      "A full e-commerce storefront with cart, wishlist, checkout, and admin dashboard — plus a corporate Next.js site with SSR, services, and project showcases.",
    problem:
      "Two international clients needed a professional, fast web presence that could sell products and win trust — not a template that looked like everyone else's.",
    solution:
      "Shipped a React + Express storefront with JWT auth and order management, and an SEO-optimized Next.js corporate site with responsive, performance-focused rendering.",
    outcomes: ["Both live in production", "SEO-optimized SSR", "Mobile-first UX"],
    tech: ["Next.js", "React.js", "Express.js", "MongoDB", "Tailwind CSS"],
    links: [
      { label: "Halal World Depot", href: "https://www.halalworlddepot.com/", external: true },
      { label: "Hydro Seal Insulation", href: "https://hydrosealinsulation.ae/", external: true },
    ],
    featured: false,
  },
];

export type Role = {
  company: string;
  position: string;
  location: string;
  duration: string;
  current?: boolean;
  summary: string;
  achievements: string[];
  tech: string[];
};

export const experience: Role[] = [
  {
    company: "Square Root Logistics",
    position: "CMS Support",
    location: "Dammam, Saudi Arabia",
    duration: "Current",
    current: true,
    summary: "Keeping content management systems and internal platforms reliable for logistics operations.",
    achievements: [
      "Support and maintain content management systems and internal platforms used across day-to-day logistics operations.",
      "Handle CMS operations end to end — content updates, troubleshooting, and system support — with a focus on accuracy and availability.",
      "Investigate and resolve platform issues quickly so internal teams stay productive and content workflows stay on schedule.",
      "Act as a reliable point of contact between operational teams and platform requirements.",
    ],
    tech: ["CMS Platforms", "System Support", "Troubleshooting", "Content Operations"],
  },
  {
    company: "Veevo Tech",
    position: "Full Stack Developer",
    location: "Islamabad, Pakistan · Remote",
    duration: "Apr 2026 – Present",
    summary: "Building enterprise SaaS platforms and AI-integrated communication products.",
    achievements: [
      "Delivered core payroll-automation features for Empleado, a cloud HR & payroll platform, across 3+ distributed client workforces — cutting manual HR admin time by roughly 25%.",
      "Developed SPEXT, a voice & SMS communication platform with BullMQ-backed scheduled messaging, customizable templates, and WebSocket delivery-status analytics adopted across multiple enterprise accounts.",
      "Designed n8n workflow automation for SPEXT's scheduled messaging and event-driven triggers — reducing manual configuration overhead by 30%.",
      "Integrated LLM APIs into SPEXT to auto-generate message templates and handle routine responses — reducing agent workload by roughly 20% and improving turnaround time.",
    ],
    tech: ["Node.js", "NestJS", "PostgreSQL", "BullMQ", "n8n", "LLM APIs"],
  },
  {
    company: "eRx.Solutions",
    position: "MERN Stack Developer",
    location: "Peshawar, Pakistan",
    duration: "Jul 2024 – Mar 2026",
    summary: "Built healthcare and B2B SaaS products on a microservices architecture.",
    achievements: [
      "Built and maintained RESTful APIs supporting 500+ daily transactions at 99.9% uptime, fully documented in Postman for cross-team and client integration.",
      "Connected FastAPI microservices with Node.js over gRPC for high-throughput processing — reducing average response times by approximately 40% on critical endpoints.",
      "Optimized Redis caching for high-traffic data paths, lowering database load and improving response times across 5+ core platform services.",
      "Containerized services with Docker and automated AWS deployments via GitHub Actions CI/CD — cutting deployment errors by 40% and enabling zero-downtime releases.",
      "Implemented JWT authentication and RBAC for 200+ users, passing three consecutive industry security audits with zero critical findings.",
      "Shipped 15+ full-stack applications on schedule across client engagements, maintaining a 100% on-time delivery record.",
    ],
    tech: ["Node.js", "FastAPI", "React.js", "Redis", "Docker", "AWS", "gRPC"],
  },
  {
    company: "NODE Agency",
    position: "Web Developer",
    location: "Islamabad, Pakistan",
    duration: "Jun 2023 – Jul 2024",
    summary: "Delivered client websites and web applications across industries.",
    achievements: [
      "Developed and maintained 20+ web pages across 13+ client projects, improving user engagement by 25% through UX and performance optimization.",
      "Delivered responsive, mobile-first websites with Bootstrap and Sass, increasing mobile traffic by 35% across client sites.",
      "Created a reusable component library of 30+ UI modules, reducing average feature development time by 15% for the team.",
    ],
    tech: ["React.js", "Node.js", "Bootstrap", "Sass", "MongoDB"],
  },
];

export type SkillGroup = {
  title: string;
  accent?: boolean;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Languages",
    accent: true,
    items: ["JavaScript (ES6+)", "TypeScript", "Python", "SQL"],
  },
  {
    title: "Frontend",
    items: ["React.js", "Next.js", "TypeScript", "TanStack Query", "Zustand", "Tailwind CSS", "Bootstrap", "Sass"],
  },
  {
    title: "Backend & APIs",
    items: [
      "Node.js",
      "Express.js",
      "NestJS",
      "REST API Design",
      "Microservices",
      "gRPC",
      "FastAPI",
      "WebSockets / Socket.IO",
      "Sequelize ORM",
      "RabbitMQ / BullMQ",
    ],
  },
  {
    title: "Databases",
    items: ["PostgreSQL", "MongoDB", "MySQL", "Redis"],
  },
  {
    title: "Cloud & DevOps",
    items: ["AWS (EC2)", "Docker", "GitHub Actions", "CI/CD", "Event-Driven Architecture"],
  },
  {
    title: "AI & Automation",
    items: ["LLM / AI API Integration", "n8n Workflow Automation", "AI-Powered Workflows"],
  },
  {
    title: "Security",
    items: ["JWT", "RBAC", "OAuth 2.0", "API Security"],
  },
  {
    title: "CMS & Support",
    items: ["CMS Platforms", "Content Operations", "System Troubleshooting", "Platform Maintenance"],
  },
  {
    title: "Tools & Testing",
    items: ["Git / GitHub", "Postman", "Jest", "Supertest", "Jira"],
  },
];

export const processSteps = [
  {
    number: "01",
    title: "Understand",
    text: "I start with the business, the users, and the actual problem — not the tech stack.",
  },
  {
    number: "02",
    title: "Plan",
    text: "Architecture, scope, priorities, and trade-offs agreed before a single line of code.",
  },
  {
    number: "03",
    title: "Build",
    text: "Clean, tested, maintainable code shipped in small, reviewable increments.",
  },
  {
    number: "04",
    title: "Integrate",
    text: "APIs, databases, third-party services, LLM capabilities, and automation wired together.",
  },
  {
    number: "05",
    title: "Deploy",
    text: "Containerized, CI/CD-driven releases with monitoring — zero-downtime by default.",
  },
  {
    number: "06",
    title: "Improve",
    text: "Measure real usage, tune performance, fix issues, and keep the product moving forward.",
  },
];

export const contact = {
  label: "Contact",
  title: "Let's build something that lasts.",
  description:
    "Available for new Full Stack / Backend opportunities · Typically responds within 24 hours.",
  note: "Open to on-site, hybrid, and remote roles — Dammam, Saudi Arabia and the wider GCC, plus international remote.",
  channels: [
    { type: "phone", label: "Phone", value: "+966 55 054 1731", href: "tel:+966550541731" },
    { type: "whatsapp", label: "WhatsApp", value: "Chat on WhatsApp", href: "https://wa.me/966550541731" },
    { type: "email", label: "Email", value: "engrharisshah1122@gmail.com", href: "mailto:engrharisshah1122@gmail.com" },
    { type: "linkedin", label: "LinkedIn", value: "haris-shah-582794280", href: "https://www.linkedin.com/in/haris-shah-582794280" },
    { type: "github", label: "GitHub", value: "HarisShah1122", href: "https://github.com/HarisShah1122" },
    { type: "pin", label: "Location", value: "Dammam, Saudi Arabia", href: undefined },
  ],
} as const;

