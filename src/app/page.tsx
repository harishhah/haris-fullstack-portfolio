import { Hero } from "@/components/hero";
import { Marquee } from "@/components/marquee";
import { About } from "@/components/about";
import { Services } from "@/components/services";
import { Projects } from "@/components/projects";
import { Experience } from "@/components/experience";
import { Skills } from "@/components/skills";
import { Process } from "@/components/process";
import { Contact } from "@/components/contact";
import { site } from "@/lib/data";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  alternateName: "Haris Shah",
  jobTitle: "Full Stack Developer & Backend Engineer",
  email: `mailto:${site.email}`,
  telephone: site.phoneDisplay,
  url: site.url,
  image: `${site.url}/haris-shah.png`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Dammam",
    addressRegion: "Eastern Province",
    addressCountry: "SA",
  },
  sameAs: [site.linkedin, site.github],
  worksFor: {
    "@type": "Organization",
    name: "Square Root Logistics",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Abdul Wali Khan University Mardan",
  },
  knowsAbout: [
    "Full Stack Development",
    "Backend Engineering",
    "Node.js",
    "React",
    "Next.js",
    "TypeScript",
    "PostgreSQL",
    "Microservices",
    "REST APIs",
    "gRPC",
    "Docker",
    "AWS",
    "AI Integration",
    "n8n Automation",
    "Cargo Management Systems",
    "Logistics Operations",
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <Marquee />
      <About />
      <Services />
      <Projects />
      <Experience />
      <Skills />
      <Process />
      <Contact />
    </>
  );
}
