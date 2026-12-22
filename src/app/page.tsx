import Image from "next/image";
import { Mail, MapPin, Rocket, ShieldCheck, Sparkles } from "lucide-react";
import { Badge } from "@/components/badge";
import { Card } from "@/components/card";
import { DigitalTwinChat } from "@/components/digital-twin-chat";
import { Section } from "@/components/section";
import { profile } from "@/lib/profile";

export default function Home() {
  return (
    <div className="py-12 sm:py-16">
      <Hero />
      <About />
      <Journey />
      <Projects />
      <Skills />
      <Education />
      <DigitalTwin />
      <Contact />
    </div>
  );
}

function Hero() {
  return (
    <section className="pb-14 sm:pb-16">
      <div className="grid items-center gap-10 lg:grid-cols-[1.3fr,0.7fr]">
        <div className="animate-enter">
          <div className="flex flex-wrap items-center gap-2">
            <Badge>
              <Sparkles className="mr-2 h-3.5 w-3.5" />
              Enterprise meets cute
            </Badge>
            <Badge className="bg-[linear-gradient(135deg,rgba(255,95,162,0.14),rgba(120,124,255,0.12))]">
              Open to AI engineering conversations
            </Badge>
          </div>

          <h1 className="mt-5 text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
            {profile.name}
          </h1>
          <p className="mt-3 text-pretty text-lg leading-8 text-foreground/75 sm:text-xl">
            {profile.title}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-foreground/70">
            <span className="inline-flex items-center rounded-full border border-border/60 bg-card/50 px-3 py-1 text-xs font-semibold text-foreground/70">
              {profile.pronouns}
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              {profile.location}
            </span>
            <span className="hidden h-1 w-1 rounded-full bg-foreground/30 sm:inline-block" />
            <a
              className="inline-flex items-center gap-2 hover:text-foreground"
              href={`mailto:${profile.email}`}
            >
              <Mail className="h-4 w-4" />
              {profile.email}
            </a>
          </div>

          <p className="mt-7 max-w-2xl text-pretty text-base leading-7 text-foreground/75">
            {profile.summary[0]}{" "}
            <span className="text-foreground/85">{profile.summary[1]}</span>
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#contact"
              className="inline-flex h-12 items-center justify-center rounded-full bg-foreground px-6 text-sm font-semibold text-background transition hover:bg-foreground/90"
            >
              Let’s build something
            </a>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-12 items-center justify-center rounded-full border border-border/60 bg-card/50 px-6 text-sm font-semibold text-foreground/85 backdrop-blur-sm transition hover:bg-card/80"
            >
              LinkedIn
            </a>
            <a
              href="/resume.pdf"
              className="inline-flex h-12 items-center justify-center rounded-full border border-border/60 bg-card/50 px-6 text-sm font-semibold text-foreground/85 backdrop-blur-sm transition hover:bg-card/80"
            >
              Download resume
            </a>
          </div>

          <div className="mt-10 grid gap-3 sm:grid-cols-3">
            {profile.highlights.map((h) => (
              <Card key={h.label} className="p-5">
                <p className="text-xs font-semibold text-foreground/60">
                  {h.label}
                </p>
                <p className="mt-1 text-lg font-semibold tracking-tight">
                  {h.value}
                </p>
              </Card>
            ))}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
          <div className="absolute -inset-6 -z-10 rounded-[2.25rem] bg-[radial-gradient(circle_at_30%_20%,rgba(255,95,162,0.22),rgba(255,95,162,0)_55%),radial-gradient(circle_at_70%_70%,rgba(120,124,255,0.18),rgba(120,124,255,0)_58%)] blur-xl" />
          <Card className="p-7">
            <div className="flex items-center gap-4">
              <Image
                src="/avatar.svg"
                alt="Illustration avatar"
                width={72}
                height={72}
                className="h-16 w-16 rounded-2xl ring-1 ring-border/60"
                priority
              />
              <div>
                <p className="text-sm font-semibold text-foreground/90">
                  Snapshot
                </p>
                <p className="mt-1 text-sm text-foreground/65">
                  Enterprise workflows + agentic systems with guardrails.
                </p>
              </div>
            </div>

            <div className="mt-6 grid gap-3">
              <MiniCallout
                icon={<Rocket className="h-4 w-4" />}
                title="Builder mindset"
                body="From SAP Commerce checkout logic to GCP-deployed agents."
              />
              <MiniCallout
                icon={<ShieldCheck className="h-4 w-4" />}
                title="Guardrails first"
                body="Deterministic risk gates around LLM decisions."
              />
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}

function MiniCallout({
  icon,
  title,
  body,
}: {
  icon: React.ReactNode;
  title: string;
  body: string;
}) {
  return (
    <div className="flex items-start gap-3 rounded-2xl border border-border/60 bg-background/40 p-4">
      <div className="mt-0.5 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[linear-gradient(135deg,rgba(255,95,162,0.18),rgba(120,124,255,0.14))] ring-1 ring-border/60">
        {icon}
      </div>
      <div>
        <p className="text-sm font-semibold">{title}</p>
        <p className="mt-1 text-sm text-foreground/65">{body}</p>
      </div>
    </div>
  );
}

function About() {
  return (
    <Section
      id="about"
      eyebrow="About"
      title="A calm operator for messy systems"
      subtitle="I like enterprise complexity when it’s tamed — and I like AI systems when they’re safe."
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <p className="text-base leading-7 text-foreground/75">
            {profile.summary[2]}
          </p>
          <p className="mt-4 text-base leading-7 text-foreground/75">
            I enjoy building end-to-end systems: clear APIs, reliable data flows,
            and UI that makes complex workflows feel effortless.
          </p>
        </Card>
        <Card>
          <p className="text-sm font-semibold text-foreground/70">
            Core stack
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {profile.coreStack.map((s) => (
              <Badge key={s} className="bg-background/40">
                {s}
              </Badge>
            ))}
          </div>
          <p className="mt-5 text-sm text-foreground/65">
            Top skills: {profile.topSkills.join(" · ")}
          </p>
        </Card>
      </div>
    </Section>
  );
}

function Journey() {
  return (
    <Section
      id="journey"
      eyebrow="Career journey"
      title="From internships to enterprise ownership"
      subtitle="A timeline of roles where I shipped, learned, and leveled up."
    >
      <div className="grid gap-4">
        {profile.experience.map((role) => (
          <Card key={`${role.company}-${role.role}`} className="p-6">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-base font-semibold tracking-tight">
                  {role.role}
                </p>
                <p className="mt-1 text-sm text-foreground/70">
                  {role.company} · {role.location}
                </p>
              </div>
              <p className="text-sm font-semibold text-foreground/60">
                {role.dates}
              </p>
            </div>

            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-foreground/75">
              {role.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap gap-2">
              {role.tech.map((t) => (
                <Badge key={t} className="bg-background/40">
                  {t}
                </Badge>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
}

function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="Agentic builds with real constraints"
      subtitle="I like projects that mix autonomy with accountability."
    >
      <div className="grid gap-4 lg:grid-cols-2">
        {profile.projects.map((p) => (
          <Card key={p.name} className="flex h-full flex-col">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-base font-semibold tracking-tight">
                  {p.name}
                </p>
                <p className="mt-1 text-sm font-semibold text-foreground/60">
                  {p.when}
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-6 text-foreground/75">
              {p.description}
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-foreground/75">
              {p.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap gap-2">
              {p.stack.map((s) => (
                <Badge key={s} className="bg-background/40">
                  {s}
                </Badge>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
}

function Skills() {
  const groups: Array<{ label: string; items: readonly string[] }> = [
    { label: "Top skills", items: profile.topSkills },
    { label: "Core stack", items: profile.coreStack },
  ];

  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title="Technical range, practical depth"
      subtitle="Comfortable across enterprise backends, cloud, and modern web — with a growing focus on AI agent systems."
    >
      <div className="grid gap-4 lg:grid-cols-2">
        {groups.map((g) => (
          <Card key={g.label}>
            <p className="text-sm font-semibold text-foreground/70">{g.label}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {g.items.map((s) => (
                <Badge key={s} className="bg-background/40">
                  {s}
                </Badge>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
}

function Education() {
  return (
    <Section
      eyebrow="Education + extras"
      title="Learning that compounds"
      subtitle="Formal education plus certifications, community, and recognition."
    >
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <p className="text-sm font-semibold text-foreground/70">Education</p>
          <div className="mt-4 space-y-5">
            {profile.education.map((e) => (
              <div key={e.school} className="rounded-2xl bg-background/40 p-4">
                <p className="text-base font-semibold tracking-tight">
                  {e.school}
                </p>
                <p className="mt-1 text-sm text-foreground/70">{e.degree}</p>
                <p className="mt-1 text-sm font-semibold text-foreground/55">
                  {e.dates}
                </p>
                {e.notes?.length ? (
                  <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-6 text-foreground/75">
                    {e.notes.map((n) => (
                      <li key={n}>{n}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            ))}
          </div>
        </Card>

        <div className="grid gap-4">
          <Card>
            <p className="text-sm font-semibold text-foreground/70">
              Certifications
            </p>
            <ul className="mt-4 space-y-2 text-sm leading-6 text-foreground/75">
              {profile.certifications.map((c) => (
                <li key={c} className="rounded-xl bg-background/40 p-3">
                  {c}
                </li>
              ))}
            </ul>
          </Card>

          <Card>
            <p className="text-sm font-semibold text-foreground/70">
              Volunteering + awards
            </p>
            <div className="mt-4 space-y-3">
              {profile.volunteering.map((v) => (
                <div key={`${v.org}-${v.role}`} className="rounded-xl bg-background/40 p-3">
                  <p className="text-sm font-semibold">{v.role}</p>
                  <p className="text-sm text-foreground/70">{v.org}</p>
                  <p className="mt-1 text-xs font-semibold text-foreground/55">
                    {v.dates}
                  </p>
                </div>
              ))}
              <div className="flex flex-wrap gap-2 pt-1">
                {profile.awards.map((a) => (
                  <Badge key={a} className="bg-background/40">
                    {a}
                  </Badge>
                ))}
              </div>
            </div>
          </Card>
        </div>
      </div>
    </Section>
  );
}

function Contact() {
  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Want to build something ambitious?"
      subtitle="If you’re working on agentic systems, enterprise platforms, or anything in between, I’d love to chat."
    >
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <p className="text-base font-semibold tracking-tight">
            Say hi — I’ll reply
          </p>
          <p className="mt-2 text-sm leading-6 text-foreground/70">
            The fastest way: email. If you prefer LinkedIn, that works too.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex h-12 items-center justify-center rounded-full bg-foreground px-6 text-sm font-semibold text-background transition hover:bg-foreground/90"
            >
              Email me
            </a>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-12 items-center justify-center rounded-full border border-border/60 bg-card/50 px-6 text-sm font-semibold text-foreground/85 backdrop-blur-sm transition hover:bg-card/80"
            >
              Message on LinkedIn
            </a>
          </div>
        </Card>

        <Card>
          <p className="text-sm font-semibold text-foreground/70">
            Quick links
          </p>
          <div className="mt-4 space-y-3 text-sm">
            <a
              className="block rounded-xl bg-background/40 p-3 font-semibold text-foreground/80 hover:text-foreground"
              href="/resume.pdf"
            >
              Resume (PDF)
            </a>
            <a
              className="block rounded-xl bg-background/40 p-3 font-semibold text-foreground/80 hover:text-foreground"
              href={profile.links.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
            <a
              className="block rounded-xl bg-background/40 p-3 font-semibold text-foreground/80 hover:text-foreground"
              href={profile.links.portfolio}
              target="_blank"
              rel="noreferrer"
            >
              Older portfolio
            </a>
          </div>
        </Card>
      </div>
    </Section>
  );
}

function DigitalTwin() {
  return (
    <Section
      id="twin"
      eyebrow="Digital twin"
      title="Chat with my career twin"
      subtitle="Ask questions like ‘What did you build at TCS?’ or ‘Tell me about your AI agents work.’"
    >
      <DigitalTwinChat />
    </Section>
  );
}
