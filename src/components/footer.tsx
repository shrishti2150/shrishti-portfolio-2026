export function Footer() {
  return (
    <footer className="mx-auto w-full max-w-6xl px-4 pb-10 pt-16 sm:px-6 lg:px-8">
      <div className="flex flex-col items-start justify-between gap-6 border-t border-border/60 pt-8 sm:flex-row sm:items-center">
        <p className="text-sm text-foreground/60">
          © Shrishti Srivastava. Built with Next.js.
        </p>
        <div className="flex items-center gap-4 text-sm">
          <a
            className="text-foreground/70 hover:text-foreground"
            href="mailto:shrishtisrivastavas.s@gmail.com"
          >
            Email
          </a>
          <a
            className="text-foreground/70 hover:text-foreground"
            href="https://www.linkedin.com/in/shrishti-s-srivastava"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}

