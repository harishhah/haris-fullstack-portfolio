import { experience } from "@/lib/data";
import { Pill, Section, TechTag } from "@/components/ui/kit";
import { Reveal } from "@/components/ui/reveal";
import { MapPin } from "@/components/ui/icons";

export function Experience() {
  return (
    <Section
      id="experience"
      label="Experience"
      title="Where I've made an impact."
      description="Four roles, one throughline: shipping software that teams and businesses depend on."
    >
      <div className="space-y-5">
        {experience.map((role, i) => (
          <Reveal key={role.company} delay={i * 0.05}>
            <article className="group grid gap-5 rounded-3xl border border-border bg-surface/50 p-6 transition-colors duration-300 hover:border-accent/40 md:grid-cols-[11rem_1fr] md:gap-8 md:p-7">
              <div className="flex flex-row items-center justify-between gap-3 md:flex-col md:items-start md:gap-3">
                <span className="font-mono text-xs tracking-tight text-muted">{role.duration}</span>
                {role.current ? (
                  <Pill tone="accent">
                    <span className="dot-pulse size-1.5 rounded-full bg-accent text-accent" />
                    Now
                  </Pill>
                ) : null}
              </div>

              <div>
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h3 className="text-lg font-medium tracking-[-0.01em] md:text-xl">{role.position}</h3>
                  <span className="text-sm font-medium text-accent">{role.company}</span>
                </div>

                <p className="mt-2 flex items-center gap-1.5 text-xs text-muted">
                  <MapPin className="size-3.5" />
                  {role.location}
                </p>

                <p className="mt-4 text-sm text-muted">{role.summary}</p>

                <ul className="mt-4 space-y-2.5">
                  {role.achievements.map((achievement) => (
                    <li key={achievement} className="flex gap-3 text-sm leading-relaxed text-muted">
                      <span
                        aria-hidden="true"
                        className="mt-2 size-1 shrink-0 rounded-full bg-accent"
                      />
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {role.tech.map((tech) => (
                    <TechTag key={tech}>{tech}</TechTag>
                  ))}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
