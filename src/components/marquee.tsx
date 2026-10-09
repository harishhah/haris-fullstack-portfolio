import { marqueeItems } from "@/lib/data";

export function Marquee() {
  const items = [...marqueeItems, ...marqueeItems];

  return (
    <div
      aria-hidden="true"
      className="marquee mask-fade-x relative overflow-hidden border-y border-border bg-surface/40 py-4"
    >
      <div className="marquee-track flex w-max items-center gap-10">
        {items.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="flex items-center gap-10 font-mono text-[11px] uppercase tracking-[0.22em] text-muted"
          >
            {item}
            <span className="size-1 rounded-full bg-accent/70" />
          </span>
        ))}
      </div>
    </div>
  );
}
