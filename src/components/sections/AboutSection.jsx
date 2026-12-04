import { Link } from "react-router-dom";
import { portfolio } from "@/data/portfolio";
import { MotionReveal } from "@/components/motion/MotionReveal";
import { SectionShell } from "@/components/site/SectionShell";

export function AboutSection() {
  return (
    <SectionShell
      id="about"
      title={`About ${portfolio.name}`}
      eyebrow="Background"
      subtitle={`${portfolio.title} based in ${portfolio.location} building reliable web experiences with React, Laravel, PHP, JavaScript, MySQL, and MongoDB.`}
    >
      <div className="grid gap-8 lg:grid-cols-3">
        <MotionReveal className="lg:col-span-2">
          <div className="surface p-6 sm:p-8">
            <p className="text-[hsl(var(--text-muted))]">
              I’m {portfolio.name}, a {portfolio.title} based in {portfolio.location} who enjoys turning
              complex problems into simple, elegant interfaces. My work focuses on building responsive
              components, clean UX flows, and performance-first experiences.
            </p>
            <p className="mt-4 text-[hsl(var(--text-muted))]">
              I specialize in modern web development using React, Laravel, PHP, JavaScript, MySQL, and
              MongoDB, combining clean backend architecture with fast and accessible frontend interfaces.
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                "Accessible, semantic UI",
                "Component-driven architecture",
                "Performance & DX focus",
                "Polished motion design",
              ].map((t) => (
                <div
                  key={t}
                  className="rounded-2xl border bg-white/60 px-4 py-3 text-sm text-[hsl(var(--text-muted))] dark:bg-white/5"
                  style={{ borderColor: "hsl(var(--border))" }}
                >
                  {t}
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-3 pt-4 border-t text-sm" style={{ borderColor: "hsl(var(--border))" }}>
              <Link to="/skills" className="btn btn-secondary">
                Explore Skills
              </Link>
              <Link to="/projects" className="btn btn-primary">
                View Projects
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

        <MotionReveal delay={0.05}>
          <div className="surface p-6 sm:p-8">
            <h2 className="text-sm font-semibold">Quick facts</h2>
            <div className="mt-4 space-y-3 text-sm text-[hsl(var(--text-muted))]">
              <div className="flex items-center justify-between gap-3">
                <span>Name</span>
                <span className="font-medium text-[hsl(var(--text))]">{portfolio.name}</span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span>Location</span>
                <span className="font-medium text-[hsl(var(--text))]">{portfolio.location}</span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span>Role</span>
                <span className="font-medium text-[hsl(var(--text))]">{portfolio.title}</span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span>Contact</span>
                <a
                  className="font-medium"
                  href={`mailto:${portfolio.email}`}
                  style={{ color: "hsl(var(--accent))" }}>
                  {portfolio.email}
                </a>
              </div>
            </div>
          </div>
        </MotionReveal>
      </div>
    </SectionShell>
  );
}
