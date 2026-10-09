import { navItems, site } from "@/lib/data";
import { Container, Monogram } from "@/components/ui/kit";
import { ArrowUpRight, Download, Github, Linkedin, Mail, MapPin, Phone } from "@/components/ui/icons";

const socials = [
  { label: "GitHub", href: site.github, Icon: Github },
  { label: "LinkedIn", href: site.linkedin, Icon: Linkedin },
  { label: "Email", href: `mailto:${site.email}`, Icon: Mail },
  { label: "Phone", href: site.phoneHref, Icon: Phone },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface/40">
      <Container className="py-14 md:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a href="#top" className="inline-flex items-center gap-2.5" aria-label={`${site.name} — back to top`}>
              <Monogram />
              <span className="text-sm font-medium tracking-tight">{site.name}</span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              Full Stack Developer &amp; Backend Engineer based in Dammam, Saudi Arabia — building
              production SaaS platforms, APIs, microservices, and AI-integrated systems.
            </p>
            <div className="mt-6 flex items-center gap-2">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={label}
                  title={label}
                  className="inline-flex size-9 items-center justify-center rounded-full border border-border bg-surface/70 text-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/50 hover:text-foreground"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Footer navigation" className="md:col-span-3">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">Navigate</h2>
            <ul className="mt-4 space-y-2.5">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-muted transition-colors hover:text-foreground"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">Contact</h2>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href={site.phoneHref}
                  className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
                >
                  <Phone className="size-3.5 text-accent" />
                  {site.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex items-center gap-2 break-all text-sm text-muted transition-colors hover:text-foreground"
                >
                  <Mail className="size-3.5 shrink-0 text-accent" />
                  {site.email}
                </a>
              </li>
              <li>
                <span className="inline-flex items-center gap-2 text-sm text-muted">
                  <MapPin className="size-3.5 text-accent" />
                  {site.location}
                </span>
              </li>
              <li>
                <a
                  href={site.cv}
                  download
                  className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
                >
                  <Download className="size-3.5 text-accent" />
                  Download CV
                  <ArrowUpRight className="size-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted">
            © {year} {site.name}. All rights reserved.
          </p>
          <p className="text-xs text-muted">
            Open to Full Stack / Backend opportunities · Typically responds within 24 hours
          </p>
        </div>
      </Container>
    </footer>
  );
}
