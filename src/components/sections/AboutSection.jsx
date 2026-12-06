import { Link } from "react-router-dom";
import { Accessibility, ArrowRight, Blocks, Gauge, Sparkles } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { MotionReveal } from "@/components/motion/MotionReveal";
import { SectionShell } from "@/components/site/SectionShell";

const PRINCIPLES = [
  {
    code: "01",
    label: "Accessible, semantic UI",
    Icon: Accessibility,
  },
  {
    code: "02",
    label: "Component-driven architecture",
    Icon: Blocks,
  },
  {
    code: "03",
    label: "Performance & DX focus",
    Icon: Gauge,
  },
  {
    code: "04",
    label: "Polished motion design",
    Icon: Sparkles,
  },
];

export function AboutSection() {
  return (
    <SectionShell
      id="about"
      index="01"
      title={`About ${portfolio.name}`}
      eyebrow="Background"
      subtitle={`${portfolio.title} based in ${portfolio.location} building reliable web experiences with React, Laravel, PHP, JavaScript, MySQL, and MongoDB.`}
    >
      <div className="grid gap-8 lg:grid-cols-12">
        <MotionReveal className="lg:col-span-7">
          <div className="arch-card p-6 sm:p-8">
            <div className="space-y-4 text-base leading-[1.6] text-[hsl(var(--text-muted))]">
              <p>
                I’m <span className="font-semibold text-[hsl(var(--text))]">{portfolio.name}</span>, a{" "}
                {portfolio.title} based in {portfolio.location} who enjoys turning complex problems
                into simple, elegant interfaces. My work focuses on building responsive components,
                clean UX flows, and performance-first experiences.
              </p>
              <p>
                I specialize in modern web development using React, Laravel, PHP, JavaScript, MySQL,
                and MongoDB, combining clean backend architecture with fast and accessible frontend
                interfaces.
              </p>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {PRINCIPLES.map(({ code, label, Icon }) => (
                <div
                  key={label}
                  className="rounded-xl border p-4 transition hover:border-[hsl(var(--accent)/0.45)]"
                  style={{
                    borderColor: "hsl(var(--border))",
                    backgroundColor: "hsl(var(--surface-subtle))",
                  }}
                >
                  <div className="flex items-center justify-between font-mono text-xs text-[hsl(var(--accent))]">
                    <span>{code}</span>
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="mt-2 text-sm font-medium text-[hsl(var(--text))]">{label}</div>
                </div>
              ))}
            </div>

            <div
              className="mt-8 flex flex-wrap gap-3 border-t pt-6"
              style={{ borderColor: "hsl(var(--border))" }}
            >
              <Link to="/projects" className="btn btn-primary">
                View Projects <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link to="/skills" className="btn btn-secondary">
                Explore Skills
              </Link>
              <Link to="/timeline" className="btn btn-secondary">
                Experience Timeline
              </Link>
              <Link to="/contact" className="btn btn-secondary">
                Contact
              </Link>
            </div>
          </div>
        </MotionReveal>

        <MotionReveal delay={0.05} className="lg:col-span-5">
          <div className="arch-card p-6 sm:p-8">
            <div className="font-mono text-xs uppercase tracking-wider text-[hsl(var(--accent))]">
              Profile Spec
            </div>
            <h2 className="mt-1 text-lg font-semibold leading-[1.35] tracking-[-0.015em] text-[hsl(var(--text))] sm:text-xl">
              Quick facts
            </h2>

            <dl
              className="mt-6 divide-y text-sm"
              style={{ borderColor: "hsl(var(--border))" }}
            >
              <div className="flex items-center justify-between gap-3 py-3" style={{ borderColor: "hsl(var(--border))" }}>
                <dt className="font-mono text-xs text-[hsl(var(--text-muted))]">NAME</dt>
                <dd className="font-medium text-[hsl(var(--text))]">{portfolio.name}</dd>
              </div>
              <div className="flex items-center justify-between gap-3 py-3" style={{ borderColor: "hsl(var(--border))" }}>
                <dt className="font-mono text-xs text-[hsl(var(--text-muted))]">ROLE</dt>
                <dd className="font-medium text-[hsl(var(--text))]">{portfolio.title}</dd>
              </div>
              <div className="flex items-center justify-between gap-3 py-3" style={{ borderColor: "hsl(var(--border))" }}>
                <dt className="font-mono text-xs text-[hsl(var(--text-muted))]">LOCATION</dt>
                <dd className="font-medium text-[hsl(var(--text))]">{portfolio.location}</dd>
              </div>
              <div className="flex items-center justify-between gap-3 py-3" style={{ borderColor: "hsl(var(--border))" }}>
                <dt className="font-mono text-xs text-[hsl(var(--text-muted))]">EDUCATION</dt>
                <dd className="font-medium text-[hsl(var(--text))]">OFPPT (2024 — 2026)</dd>
              </div>
              <div className="flex items-center justify-between gap-3 py-3" style={{ borderColor: "hsl(var(--border))" }}>
                <dt className="font-mono text-xs text-[hsl(var(--text-muted))]">GITHUB</dt>
                <dd>
                  <a
                    href="https://github.com/oussamajdig7"
                    target="_blank"
                    rel="me noreferrer"
                    className="font-mono text-xs font-medium text-[hsl(var(--accent))] hover:underline"
                  >
                    @oussamajdig7
                  </a>
                </dd>
              </div>
              <div className="flex items-center justify-between gap-3 py-3" style={{ borderColor: "hsl(var(--border))" }}>
                <dt className="font-mono text-xs text-[hsl(var(--text-muted))]">EMAIL</dt>
                <dd>
                  <a
                    className="font-medium text-[hsl(var(--accent))] hover:underline"
                    href={`mailto:${portfolio.email}`}
                  >
                    {portfolio.email}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </MotionReveal>
      </div>
    </SectionShell>
  );
}
