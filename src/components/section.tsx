import * as React from "react";
import { cn } from "@/lib/utils";

export function Section({
  id,
  eyebrow,
  title,
  subtitle,
  children,
  className,
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={cn("py-14 sm:py-16", className)}>
      <header className="mb-8 sm:mb-10">
        {eyebrow ? (
          <p className="mb-2 inline-flex items-center rounded-full border border-border/60 bg-card/50 px-3 py-1 text-xs font-semibold tracking-wide text-foreground/70">
            {eyebrow}
          </p>
        ) : null}
        <h2 className="text-balance text-2xl font-semibold tracking-tight sm:text-3xl">
          {title}
        </h2>
        {subtitle ? (
          <p className="mt-2 max-w-2xl text-pretty text-base leading-7 text-foreground/70">
            {subtitle}
          </p>
        ) : null}
      </header>
      {children}
    </section>
  );
}

