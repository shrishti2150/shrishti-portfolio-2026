import Link from "next/link";
import { Sparkles } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";

const nav = [
  { href: "#about", label: "About" },
  { href: "#journey", label: "Journey" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#twin", label: "Digital Twin" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/50 bg-background/60 backdrop-blur supports-[backdrop-filter]:bg-background/40">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group inline-flex items-center gap-2 font-semibold tracking-tight"
        >
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[linear-gradient(135deg,rgba(255,95,162,0.22),rgba(120,124,255,0.18))] ring-1 ring-border/50 transition group-hover:scale-[1.02]">
            <Sparkles className="h-4 w-4 text-foreground/80" />
          </span>
          <span className="hidden sm:inline">Shrishti Srivastava</span>
          <span className="sm:hidden">Shrishti</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-full px-3 py-2 text-sm font-medium text-foreground/75 transition hover:text-foreground hover:bg-card/60",
              )}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="/resume.pdf"
            className="hidden rounded-full border border-border/60 bg-card/60 px-4 py-2 text-sm font-semibold text-foreground/90 backdrop-blur-sm transition hover:bg-card/80 sm:inline-flex"
          >
            Resume
          </a>
          <a
            href="#contact"
            className="inline-flex items-center rounded-full bg-foreground px-4 py-2 text-sm font-semibold text-background transition hover:bg-foreground/90"
          >
            Let’s talk
          </a>
          <ThemeToggle className="ml-1" />
        </div>
      </div>
    </header>
  );
}

