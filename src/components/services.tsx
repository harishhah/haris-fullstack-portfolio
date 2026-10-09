import type { ComponentType } from "react";
import { services } from "@/lib/data";
import { Section } from "@/components/ui/kit";
import { Stagger, StaggerItem } from "@/components/ui/reveal";
import {
  Layers,
  LifeBuoy,
  Monitor,
  Server,
  Sparkles,
  Workflow,
} from "@/components/ui/icons";

const icons: Record<string, ComponentType<{ className?: string }>> = {
  layers: Layers,
  server: Server,
  sparkles: Sparkles,
  workflow: Workflow,
  monitor: Monitor,
  "life-buoy": LifeBuoy,
};

export function Services() {
  return (
    <Section
      id="services"
      label="What I Build"
      title="Software that earns its place in production."
      description="From multi-tenant SaaS to hardware-connected desktop apps — designed, built, and kept running."
    >
      <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => {
          const Icon = icons[service.icon] ?? Layers;
          return (
            <StaggerItem key={service.title} className="h-full">
              <article className="group relative h-full overflow-hidden rounded-3xl border border-border bg-surface/50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:bg-surface">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 size-40 rounded-full bg-accent/0 blur-3xl transition-colors duration-500 group-hover:bg-accent/10"
                />
                <div className="relative flex items-start justify-between gap-4">
                  <span className="inline-flex size-12 items-center justify-center rounded-2xl border border-border bg-surface-2/70 text-accent transition-colors duration-300 group-hover:border-accent/40 group-hover:bg-accent/10">
                    <Icon className="size-5" />
                  </span>
                  <span className="font-mono text-xs text-muted">{service.index}</span>
                </div>
                <h3 className="relative mt-5 text-base font-medium tracking-tight md:text-lg">
                  {service.title}
                </h3>
                <p className="relative mt-2.5 text-sm leading-relaxed text-muted">{service.text}</p>
              </article>
            </StaggerItem>
          );
        })}
      </Stagger>
    </Section>
  );
}

