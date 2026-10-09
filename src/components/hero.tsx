"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { hero, site, stats } from "@/lib/data";
import { Button, Container, Pill } from "@/components/ui/kit";
import { Download, MapPin, Terminal } from "@/components/ui/icons";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const reduce = useReducedMotion();

  const Rise = ({ children, delay, className }: { children: ReactNode; delay: number; className?: string }) =>
    reduce ? (
      <div className={className}>{children}</div>
    ) : (
      <motion.div
        className={className}
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease: EASE, delay }}
      >
        {children}
      </motion.div>
    );

  return (
    <section id="top" className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="bg-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_0%,black,transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-48 left-1/2 h-[540px] w-[860px] -translate-x-1/2 rounded-full bg-accent/10 blur-[130px]"
      />

      <Container className="relative pt-32 pb-14 md:pt-44 md:pb-20">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <Rise delay={0.05}>
              <Pill tone="accent" className="max-w-full">
                <span className="dot-pulse size-1.5 shrink-0 rounded-full bg-accent text-accent" />
                <span className="text-left leading-snug">{hero.availability}</span>
              </Pill>
            </Rise>

            <Rise delay={0.12}>
              <h1 className="mt-7 text-4xl font-semibold leading-[1.06] tracking-[-0.035em] sm:text-5xl xl:text-[3.7rem]">
                {hero.headlineLead}{" "}
                <span className="text-gradient">{hero.headlineAccent}</span> {hero.headlineTail}
              </h1>
            </Rise>

            <Rise delay={0.2}>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted md:text-[17px]">
                {hero.subheadline}
              </p>
            </Rise>

            <Rise delay={0.28}>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Button href="#contact" size="lg">
                  Let&apos;s Work Together
                </Button>
                <Button href="#work" variant="secondary" size="lg">
                  View Projects
                </Button>
                <Button href={site.cv} variant="ghost" size="lg" download>
                  Download CV
                  <Download className="size-4" />
                </Button>
              </div>
            </Rise>

            <Rise delay={0.36}>
              <p className="mt-8 flex items-start gap-2 text-sm text-muted">
                <MapPin className="mt-0.5 size-4 shrink-0 text-accent" />
                <span>{hero.locationLine}</span>
              </p>
            </Rise>
          </div>

          <div className="lg:col-span-5">
            <Rise delay={0.4}>
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="rounded-3xl border border-border bg-surface/80 p-5 shadow-[0_50px_90px_-60px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:p-6">
                  <div className="flex items-center justify-between gap-3 border-b border-border pb-4">
                    <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                      <Terminal className="size-3.5 text-accent" />
                      production-status
                    </span>
                    <span className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                      <span className="dot-pulse size-1.5 rounded-full bg-accent text-accent" />
                      live
                    </span>
                  </div>

                  <dl className="divide-y divide-border">
                    {hero.snapshot.map((row) => (
                      <div key={row.label} className="flex items-center justify-between gap-4 py-4">
                        <dt>
                          <span className="block text-sm font-medium tracking-tight">{row.label}</span>
                          <span className="mt-0.5 block text-xs text-muted">{row.detail}</span>
                        </dt>
                        <dd className="shrink-0 font-mono text-[15px] font-medium text-accent">
                          {row.value}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <div className="flex items-center justify-between border-t border-border pt-4 font-mono text-[11px] text-muted">
                    <span>{hero.snapshotFooter}</span>
                    <span>{site.title}</span>
                  </div>
                </div>

                {!reduce ? (
                  <motion.div
                    aria-hidden="true"
                    className="absolute -bottom-6 -left-4 hidden rounded-2xl border border-border bg-surface px-4 py-3 shadow-[0_30px_60px_-40px_rgba(0,0,0,0.9)] sm:block"
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                      3+ years
                    </p>
                    <p className="mt-0.5 text-xs text-muted">shipping production systems</p>
                  </motion.div>
                ) : null}
              </div>
            </Rise>
          </div>
        </div>

        <Rise delay={0.5}>
          <dl className="mt-16 grid grid-cols-2 gap-8 border-t border-border pt-10 md:mt-20 md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span className="block text-3xl font-semibold tracking-[-0.03em] text-foreground md:text-4xl">
                    {stat.value}
                  </span>
                  <span className="mt-2 block text-[13px] leading-snug text-muted">{stat.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </Rise>
      </Container>
    </section>
  );
}
