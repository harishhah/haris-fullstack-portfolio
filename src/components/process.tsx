import { processSteps } from "@/lib/data";
import { Section } from "@/components/ui/kit";
import { Stagger, StaggerItem } from "@/components/ui/reveal";

export function Process() {
  return (
    <Section
      id="process"
      label="Process"
      title="How the work gets done."
      description="A simple, repeatable path from problem to production — and beyond."
    >
      <Stagger className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
        {processSteps.map((step) => (
          <StaggerItem key={step.number} className="h-full">
            <div className="group h-full bg-surface p-7 transition-colors duration-300 hover:bg-surface-2/70">
              <span className="font-mono text-sm text-accent">{step.number}</span>
              <h3 className="mt-4 text-lg font-medium tracking-[-0.01em]">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
