"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { navItems, site } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Button, Container, Monogram } from "@/components/ui/kit";
import { Close, Download, Menu } from "@/components/ui/icons";
import { ThemeToggle } from "@/components/theme-toggle";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("top");
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 130, damping: 30, mass: 0.25 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = ["top", ...navItems.map((n) => n.href.slice(1))];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveId(visible.target.id);
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: [0, 0.25, 0.5, 1] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 transition-all duration-300">
        <Container className={cn("transition-all duration-300", scrolled ? "pt-3" : "pt-5")}>
          <motion.nav
            aria-label="Main navigation"
            className={cn(
              "relative flex items-center justify-between gap-3 rounded-2xl border px-3 py-2.5 transition-all duration-300 sm:px-4",
              scrolled
                ? "border-border bg-surface/85 shadow-[0_20px_50px_-35px_rgba(0,0,0,0.9)] backdrop-blur-xl"
                : "border-transparent bg-transparent",
            )}
          >
            <a
              href="#top"
              className="flex items-center gap-2.5 rounded-full py-1 pr-2"
              aria-label={`${site.name} — back to top`}
            >
              <Monogram />
              <span className="hidden text-sm font-medium tracking-tight sm:block">{site.name}</span>
            </a>

            <ul className="hidden items-center gap-1 lg:flex">
              {navItems.map((item) => {
                const isActive = activeId === item.href.slice(1);
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      aria-current={isActive ? "true" : undefined}
                      className={cn(
                        "relative rounded-full px-3 py-2 text-sm transition-colors duration-200",
                        isActive ? "text-foreground" : "text-muted hover:text-foreground",
                      )}
                    >
                      {item.name}
                      {isActive ? (
                        <motion.span
                          layoutId="nav-active"
                          className="absolute inset-x-2 -bottom-0.5 h-px bg-accent"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        />
                      ) : null}
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center gap-2">
              <ThemeToggle />
              <Button href="#contact" size="sm" className="hidden sm:inline-flex">
                Let&apos;s talk
              </Button>
              <button
                type="button"
                onClick={() => setOpen(true)}
                aria-label="Open menu"
                aria-expanded={open}
                className="inline-flex size-9 items-center justify-center rounded-full border border-border bg-surface/70 text-foreground transition-colors hover:border-accent/50 lg:hidden"
              >
                <Menu className="size-4" />
              </button>
            </div>

            <motion.div
              aria-hidden="true"
              style={{ scaleX: progress }}
              className="absolute inset-x-4 -bottom-px h-px origin-left bg-accent"
            />
          </motion.nav>
        </Container>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="fixed inset-0 z-[60] flex flex-col bg-background lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
          >
            <Container className="flex h-full flex-col">
              <div className="flex items-center justify-between py-5">
                <span className="flex items-center gap-2.5">
                  <Monogram />
                  <span className="text-sm font-medium tracking-tight">{site.name}</span>
                </span>
                <div className="flex items-center gap-2">
                  <ThemeToggle />
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label="Close menu"
                    className="inline-flex size-9 items-center justify-center rounded-full border border-border bg-surface/70 text-foreground"
                  >
                    <Close className="size-4" />
                  </button>
                </div>
              </div>

              <nav aria-label="Mobile navigation" className="flex-1 overflow-y-auto py-6">
                <ul className="flex flex-col gap-1">
                  {navItems.map((item, i) => (
                    <motion.li
                      key={item.href}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.05 + i * 0.05, duration: 0.4 }}
                    >
                      <a
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className="flex items-center justify-between border-b border-border py-4 text-2xl font-medium tracking-tight"
                      >
                        {item.name}
                        <span className="font-mono text-xs text-muted">0{i + 1}</span>
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </nav>

              <div className="flex flex-col gap-3 pb-8">
                <Button href="#contact" size="lg" className="w-full" onClick={() => setOpen(false)}>
                  Let&apos;s work together
                </Button>
                <Button href={site.cv} variant="secondary" size="lg" className="w-full" download>
                  Download CV
                  <Download className="size-4" />
                </Button>
                <a
                  href={site.phoneHref}
                  className="pt-1 text-center font-mono text-sm text-muted"
                  onClick={() => setOpen(false)}
                >
                  {site.phoneDisplay} · {site.location}
                </a>
              </div>
            </Container>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
