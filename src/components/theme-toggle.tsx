"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";

export function ThemeToggle({ className }: { className?: string }) {
  const { setTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={() => {
        const isDark = document.documentElement.classList.contains("dark");
        setTheme(isDark ? "light" : "dark");
      }}
      className={cn(
        "inline-flex h-10 w-10 items-center justify-center rounded-full border border-border/60 bg-card/60 backdrop-blur-sm transition hover:bg-card/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
        className,
      )}
      aria-label="Toggle theme"
    >
      <span className="sr-only">Toggle theme</span>
      <Sun className="h-4 w-4 text-foreground/80 dark:hidden" />
      <Moon className="hidden h-4 w-4 text-foreground/80 dark:block" />
    </button>
  );
}

