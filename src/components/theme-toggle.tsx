"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "@/components/ui/icons";

export function ThemeToggle({ className }: { className?: string }) {
  const [isDark, setIsDark] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  function toggle() {
    const next = !isDark;
    setIsDark(next);
    const root = document.documentElement;
    root.classList.toggle("dark", next);
    root.style.colorScheme = next ? "dark" : "light";
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      /* storage unavailable */
    }
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", next ? "#080a0f" : "#f4f6f8");
  }

  const label = mounted && isDark ? "Switch to light mode" : "Switch to dark mode";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className={
        className ??
        "inline-flex size-9 items-center justify-center rounded-full border border-border bg-surface/70 text-muted transition-all duration-200 hover:border-accent/50 hover:text-foreground"
      }
    >
      <span className="sr-only">{label}</span>
      {isDark ? <Sun className="size-4" /> : <Moon className="size-4" />}
    </button>
  );
}
