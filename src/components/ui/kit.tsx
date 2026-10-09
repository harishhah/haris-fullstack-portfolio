import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/reveal";

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-6xl px-5 sm:px-6 lg:px-8", className)}>{children}</div>;
}

export function Monogram({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-accent text-[13px] font-bold tracking-tight text-accent-contrast",
        className,
      )}
    >
      HS
    </span>
  );
}

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-accent text-accent-contrast hover:brightness-110 active:brightness-95 shadow-[0_14px_40px_-18px_var(--glow)]",
  secondary:
    "border border-border-strong bg-surface/70 text-foreground hover:border-accent/60 hover:bg-surface-2",
  ghost: "text-muted hover:text-foreground hover:bg-surface-2",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-[13px]",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-[15px]",
};

export function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  className,
  external,
  download,
  type = "button",
  onClick,
  ariaLabel,
}: {
  href?: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  external?: boolean;
  download?: boolean;
  type?: "button" | "submit";
  onClick?: () => void;
  ariaLabel?: string;
}) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-tight transition-all duration-200 will-change-transform hover:-translate-y-0.5",
    variantClasses[variant],
    sizeClasses[size],
    className,
  );

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        aria-label={ariaLabel}
        onClick={onClick}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...(download ? { download: "" } : {})}
      >
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick} aria-label={ariaLabel}>
      {children}
    </button>
  );
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.24em] text-accent",
        className,
      )}
    >
      <span aria-hidden="true" className="h-px w-8 bg-accent" />
      {children}
    </p>
  );
}

export function Section({
  id,
  label,
  title,
  description,
  children,
  className,
  align = "left",
  aside,
}: {
  id: string;
  label: string;
  title: ReactNode;
  description?: string;
  children: ReactNode;
  className?: string;
  align?: "left" | "center";
  aside?: ReactNode;
}) {
  return (
    <section id={id} className={cn("relative scroll-mt-24 py-20 md:py-28", className)}>
      <Container>
        <Reveal>
          <header className={cn("mb-12 max-w-3xl md:mb-16", align === "center" && "mx-auto text-center")}>
            <div
              className={cn(
                "flex items-center gap-4",
                align === "center" && "justify-center",
              )}
            >
              <Eyebrow className={align === "center" ? "justify-center" : undefined}>{label}</Eyebrow>
              {aside ? <div className="ml-auto hidden sm:block">{aside}</div> : null}
            </div>
            <h2 className="mt-5 text-3xl font-medium leading-[1.1] tracking-[-0.02em] sm:text-4xl md:text-[2.75rem]">
              {title}
            </h2>
            {description ? (
              <p className="mt-5 text-base leading-relaxed text-muted md:text-lg">{description}</p>
            ) : null}
          </header>
        </Reveal>
        {children}
      </Container>
    </section>
  );
}

export function TechTag({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border border-border bg-surface-2/60 px-2.5 py-1 font-mono text-[11px] tracking-tight text-muted",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function Pill({
  children,
  className,
  tone = "default",
}: {
  children: ReactNode;
  className?: string;
  tone?: "default" | "accent";
}) {
  const tones = {
    default: "border-border bg-surface/70 text-muted",
    accent: "border-accent/30 bg-accent/10 text-accent",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium tracking-tight",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
