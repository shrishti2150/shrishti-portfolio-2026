import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    template: "%s · Shrishti Srivastava",
    default: "Shrishti Srivastava · Software Engineer",
  },
  description:
    "Software Engineer at TCS (Honeywell B2B e‑commerce). I build enterprise systems and AI agents — from SAP Commerce workflows to agentic trading and RAG search.",
  keywords: [
    "Shrishti Srivastava",
    "Software Engineer",
    "TCS",
    "Honeywell",
    "SAP Commerce",
    "Hybris",
    "Java",
    "Spring Boot",
    "AI agents",
    "RAG",
    "MCP",
    "Next.js",
  ],
  authors: [{ name: "Shrishti Srivastava" }],
  metadataBase: new URL("http://localhost:3000"),
  openGraph: {
    title: "Shrishti Srivastava · Software Engineer",
    description:
      "Enterprise meets cute: a polished portfolio with career journey, projects, and contact.",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-dvh bg-background text-foreground">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <div className="relative min-h-dvh">
            {/* Background wash */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
            >
              <div className="absolute -top-48 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(255,95,162,0.22),rgba(255,95,162,0)_65%)] blur-2xl" />
              <div className="absolute top-12 left-8 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle_at_center,rgba(120,124,255,0.20),rgba(120,124,255,0)_65%)] blur-2xl" />
              <div className="absolute bottom-0 right-0 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle_at_center,rgba(60,220,190,0.16),rgba(60,220,190,0)_60%)] blur-2xl" />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.75),rgba(255,255,255,0)_55%)] dark:bg-[radial-gradient(ellipse_at_top,rgba(10,10,10,0.82),rgba(10,10,10,0)_55%)]" />
            </div>

            <Navbar />
            <main className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
              {children}
            </main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
