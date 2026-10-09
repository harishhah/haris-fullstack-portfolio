import { skillGroups } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Section } from "@/components/ui/kit";
import { Stagger, StaggerItem } from "@/components/ui/reveal";

export function Skills() {
  return (
    <Section
      id="skills"
      label="Skills"
      title="The stack I work with."
      description="Chosen for production realities — not résumé padding."
      className="border-y border-border bg-surface/30"
    >
      <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group) => (
          <StaggerItem key={group.title} className="h-full">
            <div
              className={cn(
                "h-full rounded-3xl border p-6 transition-colors duration-300",
                group.accent
                  ? "border-accent/35 bg-accent/[0.07]"
                  : "border-border bg-surface/50 hover:border-accent/40",
              )}
            >
              <div className="flex items-center justify-between gap-3">
                <h3
                  className={cn(
                    "font-mono text-[11px] uppercase tracking-[0.2em]",
                    group.accent ? "text-accent" : "text-muted",
                  )}
                >
                  {group.title}
                </h3>
                <span className="font-mono text-[10px] text-muted">
                  {String(group.items.length).padStart(2, "0")}
                </span>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className={cn(
                      "inline-flex items-center rounded-lg border px-2.5 py-1.5 text-[13px] tracking-tight",
                      group.accent
                        ? "border-accent/30 bg-surface/60 text-foreground"
                        : "border-border bg-surface-2/60 text-foreground/90",
                    )}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
