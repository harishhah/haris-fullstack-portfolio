export const personalInfo = {
  name: "Syed Muhammad Haris Shah",
  title: "MERN Stack Developer",
  experience: "3+ years",
  location: "Pakistan",
  phone: "+92 342 4231806",
  email: "engrharisshah1122@gmail.com",
  github: "https://github.com/HarisShah1122",
  linkedin: "https://www.linkedin.com/in/haris-shah-582794280",
  tagline: "Building scalable web applications with modern technologies",
  typingTexts: [
    "MERN Stack Developer",
    "React Specialist",
    "Node.js Engineer",
    "Full Stack Developer"
  ]
};

export const aboutContent = {
  summary: "Passionate MERN Stack Developer with 3+ years of experience building scalable web applications. Specialized in React.js, Node.js, and MongoDB with a strong focus on creating exceptional user experiences and robust backend systems.",
  achievements: [
    "Developed 15+ production-ready applications",
    "Served 500+ happy users worldwide",
    "Maintained 99.9% uptime on critical systems",
    "Reduced page load times by 60%",
    "Implemented modern CI/CD pipelines"
  ]
};

export const skills = {
  frontend: [
    { name: "React.js", level: 90 },
    { name: "Next.js", level: 85 },
    { name: "Tailwind CSS", level: 95 },
    { name: "TypeScript", level: 80 },
    { name: "JavaScript", level: 95 }
  ],
  backend: [
    { name: "Node.js", level: 90 },
    { name: "Express.js", level: 95 },
    { name: "REST APIs", level: 90 },
    { name: "GraphQL", level: 75 }
  ],
  database: [
    { name: "MongoDB", level: 90 },
    { name: "PostgreSQL", level: 80 },
    { name: "MySQL", level: 75 },
    { name: "Redis", level: 70 }
  ],
  tools: [
    { name: "Git", level: 95 },
    { name: "Docker", level: 80 },
    { name: "Postman", level: 90 },
    { name: "Jira", level: 85 },
    { name: "AWS", level: 75 }
  ]
};

export const projects = [
  {
    id: 1,
    name: "ISP Management System",
    description: "Comprehensive ISP management platform with billing, customer management, and network monitoring",
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "Socket.io"],
    liveUrl: "http://pacetelecomktg.cloud/",
    githubUrl: "https://github.com/HarisShah1122/isp-management",
    featured: true
  },
  {
    id: 2,
    name: "Pharmacy Inventory System",
    description: "Real-time inventory management system for pharmacies with automated stock alerts and reporting",
    techStack: ["React.js", "Express.js", "PostgreSQL", "Tailwind CSS"],
    liveUrl: "https://uat-pharmacyapp.medblocx.com/",
    githubUrl: "https://github.com/HarisShah1122/pharmacy-inventory",
    featured: true
  },
  {
    id: 3,
    name: "Hospitality Web Application",
    description: "Modern booking platform for hotels and restaurants with real-time availability and payment integration",
    techStack: ["Next.js", "Node.js", "MongoDB", "Stripe API"],
    liveUrl: "https://apaleo.com/",
    githubUrl: "https://github.com/HarisShah1122/hospitality-app",
    featured: false
  },
  {
    id: 4,
    name: "Kiosk Desktop App",
    description: "Cross-platform kiosk application for self-service ordering and payment processing",
    techStack: ["Electron.js", "React.js", "Node.js", "SQLite"],
    liveUrl: "https://kiosk.com/",
    githubUrl: "https://github.com/HarisShah1122/kiosk-app",
    featured: false
  },
  {
    id: 5,
    name: "E-commerce Platform",
    description: "Full-featured e-commerce solution with cart, wishlist, and admin dashboard",
    techStack: ["React.js", "Express.js", "MongoDB", "JWT"],
    liveUrl: "https://www.halalworlddepot.com/?srsltid=AfmBOoryfWLhCg0LETWWygX3-Pt0G4-1FKDxSytLQ85sb08wZ33IuJZ7",
    githubUrl: "https://github.com/HarisShah1122/ecommerce-platform",
    featured: false
  },
  {
    id: 6,
    name: "Hydro Seal Insulation Works",
    description: "A comprehensive, modern website project for Hydro Seal Insulation Works, featuring a Next.js application and static documentation. This project highlights our insulation services, waterproofing solutions, completed projects, and company profile.",
    techStack: ["Next.js", "React.js", "Tailwind CSS", "Node.js"],
    liveUrl: "https://hydrosealinsulation.ae/",
    githubUrl: "https://github.com/HarisShah1122/hydroseal-insulation",
    featured: false
  }
];

export const experience = [
  {
    id: 1,
    company: "eRx Solutions",
    position: "MERN Stack Developer",
    duration: "2022 - Present",
    location: "Remote",
    achievements: [
      "Led development of pharmacy management system serving 50+ pharmacies",
      "Implemented real-time inventory tracking reducing stock errors by 40%",
      "Built responsive admin dashboard with advanced analytics",
      "Optimized database queries improving performance by 60%"
    ]
  },
  {
    id: 2,
    company: "NODE Agency",
    position: "Web Developer",
    duration: "2021 - 2022",
    location: "Karachi, Pakistan",
    achievements: [
      "Developed 10+ client websites using modern web technologies",
      "Implemented custom CMS solutions for 5+ clients",
      "Collaborated with design team to create pixel-perfect implementations",
      "Maintained 99.9% uptime for all deployed applications"
    ]
  }
];

export const socialLinks = [
  {
    name: "GitHub",
    url: personalInfo.github,
    icon: "FaGithub"
  },
  {
    name: "LinkedIn",
    url: personalInfo.linkedin,
    icon: "FaLinkedin"
  },
  {
    name: "Email",
    url: `mailto:${personalInfo.email}`,
    icon: "FaEnvelope"
  }
];
