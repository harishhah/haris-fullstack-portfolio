export const personalInfo = {
  name: "Muhammad Haris Shah",
  firstName: "Haris",
  title: "Full Stack Developer",
  subtitle: "Backend Engineer",
  tertiary: "AI-Integrated Systems",
  experience: "3+ years",
  location: "Pakistan",
  phone: "+92 318 9049099",
  email: "engrharisshah1122@gmail.com",
  github: "https://github.com/HarisShah1122",
  linkedin: "https://www.linkedin.com/in/haris-shah-582794280",
  headline: "I build production-grade software systems that solve real business problems.",
  tagline: "Full Stack Developer with 3+ years of experience building SaaS platforms, backend systems, APIs, microservices, and AI-integrated applications for healthcare, hospitality, HR, and enterprise clients.",
  availability: "Available for remote work worldwide"
};

export const navItems = [
  { name: "About", href: "#about" },
  { name: "What I Build", href: "#what-i-build" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Skills", href: "#skills" },
  { name: "Contact", href: "#contact" }
];

export const whatIBuild = [
  {
    title: "SaaS Platforms",
    description: "Scalable multi-user platforms designed around real business workflows — from HR and payroll to healthcare and hospitality.",
    icon: "layers"
  },
  {
    title: "Backend & APIs",
    description: "Secure REST APIs, microservices, authentication systems, and business logic that run reliably in production.",
    icon: "server"
  },
  {
    title: "AI-Integrated Applications",
    description: "LLM integrations, intelligent content generation, AI-assisted workflows, and automation that reduce manual work.",
    icon: "brain"
  },
  {
    title: "Business Automation",
    description: "n8n workflows and API integrations that connect systems, eliminate repetitive tasks, and streamline operations.",
    icon: "workflow"
  },
  {
    title: "Enterprise Systems",
    description: "HR, payroll, pharmacy, communication, and operational platforms built for real teams and real business needs.",
    icon: "building"
  },
  {
    title: "Desktop Applications",
    description: "Cross-platform kiosk and desktop apps with hardware integrations — printers, card encoders, and payment terminals.",
    icon: "monitor"
  }
];

export const projects = [
  {
    id: 1,
    name: "Enterprise Hospitality Platform",
    tagline: "End-to-end hotel operations system",
    description: "A full-stack hospitality management platform handling bookings, guest management, inventory, staff workflows, and real-time operational updates.",
    problem: "The client needed a unified system to replace disconnected tools for hotel operations — from reservations and check-ins to room management and payment processing.",
    solution: "Built a production-grade platform with real-time operational dashboards, smart room lock integration, automated email workflows, and payment gateway processing. Deployed and actively used in production.",
    role: "Full Stack Developer",
    techStack: ["Node.js", "Express.js", "PostgreSQL", "Docker", "TanStack Query", "React.js"],
    highlights: [
      "Bookings, guest management, and inventory system",
      "Smart room lock integration with real-time status",
      "Payment gateway integration",
      "Email automation for confirmations and notifications",
      "Staff workflow management and operational dashboards",
      "Production deployment"
    ],
    liveUrl: "",
    githubUrl: "https://github.com/HarisShah1122",
    featured: true,
    type: "case-study"
  },
  {
    id: 2,
    name: "Kiosk Hospitality Desktop App",
    tagline: "Self-service check-in for hotels",
    description: "A cross-platform desktop application for hotel self-service kiosks, handling check-ins, reservations, payments, and hardware integrations.",
    problem: "Hotels needed a reliable self-service kiosk solution that could handle guest check-ins, process payments, and integrate with physical hardware — all without requiring staff intervention.",
    solution: "Developed an Electron-based desktop application with React, integrating card encoders, receipt printers, and payment terminals. Deployed in production in Germany with high stability requirements.",
    role: "Full Stack Developer",
    techStack: ["Electron", "React.js", "Koffi", "Node.js", "SQLite"],
    highlights: [
      "Self-service check-in and reservation management",
      "Payment terminal integration",
      "Hardware integration: card encoders, receipt printers",
      "Offline-capable with local database",
      "Production deployment in Germany",
      "Stability-focused architecture for unattended operation"
    ],
    liveUrl: "",
    githubUrl: "https://github.com/HarisShah1122",
    featured: true,
    type: "case-study"
  },
  {
    id: 3,
    name: "Pharmacy Inventory & Billing System",
    tagline: "Multi-business pharmacy management",
    description: "A complete pharmacy management platform with inventory tracking, billing, invoicing, analytics, and payment processing — serving multiple businesses.",
    problem: "Pharmacies needed a reliable system to manage inventory, generate invoices, process payments, and track business analytics across multiple locations.",
    solution: "Built a MERN stack application with automated stock alerts, comprehensive billing, invoice generation, and real-time analytics. Implemented CI/CD with GitHub Actions and containerized with Docker.",
    role: "Full Stack Developer",
    techStack: ["React.js", "Node.js", "Express.js", "PostgreSQL", "Docker", "GitHub Actions", "Tailwind CSS"],
    highlights: [
      "Real-time inventory management with stock alerts",
      "Billing and invoice generation",
      "Payment gateway integration",
      "Analytics dashboard for business insights",
      "Multi-business support",
      "CI/CD pipeline with GitHub Actions"
    ],
    liveUrl: "",
    githubUrl: "https://github.com/HarisShah1122",
    featured: true,
    type: "case-study"
  },
  {
    id: 4,
    name: "Hydro Seal Insulation Website",
    tagline: "Corporate website with Next.js",
    description: "A modern corporate website for an insulation and waterproofing company, built with Next.js and Tailwind CSS.",
    problem: "The company needed a professional web presence to showcase their insulation services, waterproofing solutions, and completed projects.",
    solution: "Built a fast, SEO-optimized Next.js application with responsive design and project showcase.",
    role: "Frontend Developer",
    techStack: ["Next.js", "React.js", "Tailwind CSS", "Node.js"],
    highlights: [
      "SEO-optimized with server-side rendering",
      "Responsive design across all devices",
      "Project showcase and service pages",
      "Performance-focused architecture"
    ],
    liveUrl: "https://hydrosealinsulation.ae/",
    githubUrl: "https://github.com/HarisShah1122",
    featured: false,
    type: "card"
  },
  {
    id: 5,
    name: "E-Commerce Platform",
    tagline: "Full-featured online store",
    description: "A complete e-commerce solution with product management, cart, wishlist, checkout, and an admin dashboard.",
    problem: "The client needed a full e-commerce platform to sell products online with inventory management and order processing.",
    solution: "Developed a React-based storefront with Express.js backend, JWT authentication, and admin dashboard for product and order management.",
    role: "Full Stack Developer",
    techStack: ["React.js", "Express.js", "MongoDB", "JWT", "Node.js"],
    highlights: [
      "Product catalog with search and filtering",
      "Cart, wishlist, and checkout flow",
      "JWT-based authentication",
      "Admin dashboard for product management",
      "Order processing and tracking"
    ],
    liveUrl: "https://www.halalworlddepot.com/",
    githubUrl: "https://github.com/HarisShah1122",
    featured: false,
    type: "card"
  }
];

export const experience = [
  {
    id: 1,
    company: "Veevo Tech",
    position: "Full Stack Developer",
    duration: "Apr 2025 – Present",
    location: "Remote",
    description: "Building enterprise SaaS platforms and AI-integrated systems.",
    achievements: [
      "Developing Empleado — a comprehensive HR & Payroll SaaS platform",
      "Building SPEXT — a communication platform with intelligent message generation",
      "Implementing n8n workflow automation for business process optimization",
      "Integrating LLM/AI APIs for automated response generation and content workflows",
      "Designing and building backend systems that handle real business operations"
    ],
    technologies: ["Node.js", "React.js", "n8n", "LLM APIs", "REST APIs", "PostgreSQL"]
  },
  {
    id: 2,
    company: "eRx.Solutions",
    position: "MERN Stack Developer",
    duration: "Jul 2024 – Apr 2025",
    location: "Remote",
    description: "Built healthcare and B2B SaaS products with microservices architecture.",
    achievements: [
      "Built REST APIs and microservices for healthcare SaaS platform",
      "Implemented FastAPI + Node.js services with gRPC communication",
      "Set up Redis caching for performance optimization",
      "Containerized applications with Docker and configured CI/CD with GitHub Actions",
      "Implemented JWT authentication and role-based access control",
      "Deployed and managed services on AWS infrastructure"
    ],
    technologies: ["Node.js", "FastAPI", "React.js", "Redis", "Docker", "AWS", "gRPC"]
  },
  {
    id: 3,
    company: "NODE Agency",
    position: "Web Developer",
    duration: "Jun 2023 – Jul 2024",
    location: "Karachi, Pakistan",
    description: "Developed client websites and web applications across various industries.",
    achievements: [
      "Built 10+ client websites and web applications using modern technologies",
      "Delivered responsive, performance-optimized solutions for diverse clients",
      "Collaborated with design teams to implement pixel-perfect interfaces",
      "Gained strong fundamentals in full-stack development and client communication"
    ],
    technologies: ["React.js", "Node.js", "JavaScript", "HTML/CSS", "MongoDB"]
  }
];

export const skills = {
  frontend: {
    title: "Frontend",
    items: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "Bootstrap", "Sass", "Zustand", "TanStack Query"]
  },
  backend: {
    title: "Backend",
    items: ["Node.js", "Express.js", "FastAPI", "REST APIs", "gRPC", "Microservices"]
  },
  databases: {
    title: "Databases",
    items: ["MongoDB", "PostgreSQL", "MySQL", "Redis"]
  },
  cloud: {
    title: "Cloud & DevOps",
    items: ["AWS", "Docker", "GitHub Actions", "CI/CD"]
  },
  ai: {
    title: "AI & Automation",
    items: ["LLM APIs", "AI Integrations", "n8n", "AI-powered Workflows"]
  },
  security: {
    title: "Security",
    items: ["JWT", "RBAC", "OAuth 2.0", "Authentication Systems"]
  }
};

export const processSteps = [
  {
    number: "01",
    title: "Understand",
    description: "I start by understanding the business, the users, and the actual problem that needs solving."
  },
  {
    number: "02",
    title: "Plan",
    description: "Define architecture, scope, priorities, and the technical approach before writing any code."
  },
  {
    number: "03",
    title: "Build",
    description: "Develop clean, scalable, and maintainable software with strong attention to code quality."
  },
  {
    number: "04",
    title: "Integrate",
    description: "Connect APIs, databases, third-party services, AI capabilities, and automation workflows."
  },
  {
    number: "05",
    title: "Deploy",
    description: "Containerize, deploy, and configure production infrastructure for reliability and performance."
  },
  {
    number: "06",
    title: "Improve",
    description: "Monitor, optimize, fix issues, and continuously improve the product based on real usage."
  }
];

export const socialLinks = [
  {
    name: "GitHub",
    url: "https://github.com/HarisShah1122",
    icon: "FaGithub"
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/haris-shah-582794280",
    icon: "FaLinkedin"
  },
  {
    name: "Email",
    url: "mailto:engrharisshah1122@gmail.com",
    icon: "FaEnvelope"
  },
  {
    name: "Call",
    url: "tel:+923189049099",
    icon: "FaPhone"
  }
];
