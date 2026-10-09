"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { projects, site, type Project } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Section, TechTag } from "@/components/ui/kit";
import { Reveal } from "@/components/ui/reveal";
import { ArrowUpRight, Check, ChevronDown, ExternalLink } from "@/components/ui/icons";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Projects() {
  const featured = projects.filter((p) => p.featured);
  const standard = projects.filter((p) => !p.featured);
  const [openSlug, setOpenSlug] = useState<string | null>(null);

  return (
    <Section
      id="work"
      label="Selected Work"
      title="Case studies from production."
      description="Real systems, real constraints, measurable outcomes — the work I'd point to in any interview."
      aside={
        <a
          href={site.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface/70 px-3 py-1.5 text-xs text-muted transition-colors hover:border-accent/50 hover:text-foreground"
        >
          More on GitHub
          <ArrowUpRight className="size-3.5" />
        </a>
      }
    >
      <div className="space-y-5">
        {featured.map((project, i) => (
          <Reveal key={project.slug} delay={i * 0.05}>
            <FeaturedCard
              project={project}
              open={openSlug === project.slug}
              onToggle={() => setOpenSlug(openSlug === project.slug ? null : project.slug)}
            />
          </Reveal>
        ))}
      </div>

      <div className="mt-5 grid gap-5 md:grid-cols-2">
        {standard.map((project, i) => (
          <Reveal key={project.slug} delay={i * 0.05} className="h-full">
            <StandardCard
              project={project}
              open={openSlug === project.slug}
              onToggle={() => setOpenSlug(openSlug === project.slug ? null : project.slug)}
            />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function OutcomeList({ project }: { project: Project }) {
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-2">
      {project.outcomes.map((outcome) => (
        <li key={outcome} className="flex items-center gap-2 text-[13px] text-foreground/85">
          <Check className="size-3.5 shrink-0 text-accent" />
          {outcome}
        </li>
      ))}
    </ul>
  );
}

function Links({ project }: { project: Project }) {
  if (project.links.length === 0) {
    return project.meta ? (
      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">{project.meta}</span>
    ) : null;
  }

  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
      {project.links.map((link) => (
        <a
          key={link.href + link.label}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="group/link inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-accent"
        >
          {link.label}
          <ExternalLink className="size-3.5 transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
        </a>
      ))}
    </div>
  );
}

function CaseStudyToggle({
  open,
  onToggle,
  id,
}: {
  open: boolean;
  onToggle: () => void;
  id: string;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={open}
      aria-controls={`${id}-case`}
      className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-2/60 px-3.5 py-2 text-[13px] font-medium text-muted transition-colors hover:border-accent/50 hover:text-foreground"
    >
      Case study
      <ChevronDown className={cn("size-4 transition-transform duration-300", open && "rotate-180")} />
    </button>
  );
}

function CaseStudyBody({ project, open }: { project: Project; open: boolean }) {
  return (
    <AnimatePresence initial={false}>
      {open ? (
        <motion.div
          id={`${project.slug}-case`}
          key="case"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.4, ease: EASE }}
          className="overflow-hidden"
        >
          <div className="mt-6 grid gap-6 border-t border-border pt-6 sm:grid-cols-2">
            <div>
              <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">Problem</h4>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">{project.problem}</p>
            </div>
            <div>
              <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">Solution</h4>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">{project.solution}</p>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function FeaturedCard({
  project,
  open,
  onToggle,
}: {
  project: Project;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <article className="group relative overflow-hidden rounded-3xl border border-border bg-surface/50 transition-all duration-300 hover:border-accent/40">
      <div className="grid lg:grid-cols-5">
        <div className="p-6 sm:p-8 lg:col-span-3">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
              {project.category}
            </span>
            <span className="h-px flex-1 bg-border" />
            <span className="font-mono text-[11px] text-muted">{project.index}</span>
          </div>

          <h3 className="mt-5 text-2xl font-medium tracking-[-0.02em] md:text-[1.75rem]">
            {project.name}
          </h3>
          <p className="mt-1.5 text-sm text-muted">{project.tagline}</p>
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted">{project.description}</p>

          <div className="mt-6">
            <OutcomeList project={project} />
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.tech.map((tech) => (
              <TechTag key={tech}>{tech}</TechTag>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
            <div className="flex flex-wrap items-center gap-4">
              <CaseStudyToggle open={open} onToggle={onToggle} id={project.slug} />
              <Links project={project} />
            </div>
          </div>

          <CaseStudyBody project={project} open={open} />
        </div>

        <div className="relative min-h-[220px] overflow-hidden border-t border-border bg-surface-2/40 lg:col-span-2 lg:border-l lg:border-t-0">
          <div
            aria-hidden="true"
            className="bg-grid absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_center,black,transparent)]"
          />
          <div
            aria-hidden="true"
            className="absolute -right-20 -top-20 size-64 rounded-full bg-accent/10 blur-3xl"
          />
          <div className="relative flex h-full flex-col justify-between p-6 sm:p-8">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
              {project.slug}
            </span>
            <span
              aria-hidden="true"
              className="-mb-4 select-none font-mono text-[8rem] font-medium leading-none text-transparent"
              style={{ WebkitTextStroke: "1px var(--border-strong)" }}
            >
              {project.index}
            </span>
            <div className="flex flex-wrap gap-2">
              {project.tech.slice(0, 4).map((tech) => (
                <TechTag key={tech}>{tech}</TechTag>
              ))}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

function StandardCard({
  project,
  open,
  onToggle,
}: {
  project: Project;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-surface/50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 sm:p-7">
      <div className="flex flex-wrap items-center gap-3">
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
          {project.category}
        </span>
        <span className="h-px flex-1 bg-border" />
        <span className="font-mono text-[11px] text-muted">{project.index}</span>
      </div>

      <h3 className="mt-5 text-xl font-medium tracking-[-0.02em]">{project.name}</h3>
      <p className="mt-1.5 text-sm text-muted">{project.tagline}</p>
      <p className="mt-4 text-[15px] leading-relaxed text-muted">{project.description}</p>

      <div className="mt-5">
        <OutcomeList project={project} />
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {project.tech.map((tech) => (
          <TechTag key={tech}>{tech}</TechTag>
        ))}
      </div>

      <div className="grow" />

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
        <div className="flex flex-wrap items-center gap-4">
          <CaseStudyToggle open={open} onToggle={onToggle} id={project.slug} />
          <Links project={project} />
        </div>
      </div>

      <CaseStudyBody project={project} open={open} />
    </article>
  );
}
