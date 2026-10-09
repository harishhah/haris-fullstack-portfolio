import Image from "next/image";
import { about, site } from "@/lib/data";
import { Section } from "@/components/ui/kit";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/reveal";
import { Check, MapPin } from "@/components/ui/icons";

export function About() {
  return (
    <Section
      id="about"
      label="About"
      title={about.title}
      description="A quick picture of who I am, what I'm doing now, and the kind of work I do best."
      aside={
        <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/70 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
          <MapPin className="size-3.5 text-accent" />
          {site.location}
        </span>
      }
    >
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <Reveal>
            <figure className="relative">
              <div className="overflow-hidden rounded-3xl border border-border bg-surface-2">
                <Image
                  src="/haris-shah.png"
                  alt={`Professional portrait of ${site.name}, Full Stack Developer based in Dammam, Saudi Arabia`}
                  width={682}
                  height={693}
                  priority={false}
                  className="h-auto w-full object-cover"
                />
              </div>
              <figcaption className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-2xl border border-border bg-background/80 px-4 py-3 backdrop-blur-xl">
                <span>
                  <span className="block text-sm font-medium tracking-tight">{site.name}</span>
                  <span className="mt-0.5 block text-xs text-muted">{site.title}</span>
                </span>
                <span className="dot-pulse size-2 shrink-0 rounded-full bg-accent text-accent" />
              </figcaption>
            </figure>
          </Reveal>

          <Reveal delay={0.1}>
            <dl className="mt-6 rounded-3xl border border-border bg-surface/60 p-5 sm:grid sm:grid-cols-2 sm:gap-x-6 sm:gap-y-5">
              {about.facts.map((fact) => (
                <div key={fact.label} className="border-b border-border py-3 last:border-b-0 sm:border-b-0 sm:py-0">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                    {fact.label}
                  </dt>
                  <dd className="mt-1 text-sm leading-snug text-foreground">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <Reveal delay={0.08}>
            <div className="space-y-5 text-[15px] leading-relaxed text-muted md:text-base">
              {about.paragraphs.map((paragraph, i) => (
                <p key={i} className={i === 0 ? "text-foreground" : undefined}>
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>

          <Stagger className="mt-9 grid gap-4 sm:grid-cols-2">
            {about.highlights.map((item) => (
              <StaggerItem key={item.title} className="h-full">
                <article className="h-full rounded-2xl border border-border bg-surface/50 p-4 transition-colors duration-300 hover:border-accent/40">
                  <h3 className="flex items-center gap-2 text-sm font-medium tracking-tight">
                    <Check className="size-4 shrink-0 text-accent" />
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-muted">{item.text}</p>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </Section>
  );
}
