import { Link } from "react-router-dom";
import { ArrowRight, Briefcase, GraduationCap } from "lucide-react";
import { MotionReveal } from "@/components/motion/MotionReveal";
import { SectionShell } from "@/components/site/SectionShell";
import { portfolio } from "@/data/portfolio";

function TimelineCard({ item, index }) {
  const isWork = item.org === "Optiza Work";
  const Icon = isWork ? Briefcase : GraduationCap;

  return (
    <div className="arch-card-hover relative p-6 sm:p-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-3">
          <span
            className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border text-[hsl(var(--accent))]"
            style={{
              borderColor: "hsl(var(--border))",
              backgroundColor: "hsl(var(--surface-subtle))",
            }}
            aria-hidden="true"
          >
            <Icon className="h-4 w-4" />
          </span>
          <div>
            <div className="font-mono text-xs uppercase leading-[1.4] tracking-[0.06em] text-[hsl(var(--text-muted))]">
              0{index + 1} / {isWork ? "EXPERIENCE" : "EDUCATION"}
            </div>
            <h2 className="mt-1 text-lg font-semibold leading-[1.35] tracking-[-0.015em] text-[hsl(var(--text))] sm:text-xl">
              {item.title}
            </h2>
            <div className="mt-0.5 text-sm font-medium text-[hsl(var(--accent))]">{item.org}</div>
          </div>
        </div>

        <span className="arch-chip self-start tabular-nums">{item.period}</span>
      </div>

      <ul className="mt-5 space-y-2.5 border-t pt-5 text-sm leading-[1.6] text-[hsl(var(--text-muted))]" style={{ borderColor: "hsl(var(--border))" }}>
        {item.bullets.map((b) => (
          <li key={b} className="flex items-start gap-2.5">
            <span
              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
              style={{ background: "hsl(var(--accent))" }}
              aria-hidden="true"
            />
            <span>{b}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function TimelineSection() {
  return (
    <SectionShell
      id="timeline"
      index="04"
      title={`Experience — ${portfolio.name}`}
      eyebrow="Timeline"
      subtitle={`Professional internship and technical training as a ${portfolio.title} in Morocco.`}
    >
      <div className="relative">
        <div
          className="absolute bottom-2 left-4 top-2 hidden w-px sm:block"
          style={{ background: "hsl(var(--border))" }}
          aria-hidden="true"
        />

        <div className="space-y-6">
          {portfolio.timeline.map((t, idx) => (
            <MotionReveal key={`${t.title}-${t.period}`} delay={idx * 0.04}>
              <div className="sm:pl-12">
                <div className="relative">
                  <div
                    className="absolute -left-[37px] top-8 hidden h-3 w-3 rounded-full border-2 sm:block"
                    style={{
                      backgroundColor: "hsl(var(--surface))",
                      borderColor: "hsl(var(--accent))",
                    }}
                    aria-hidden="true"
                  />
                  <TimelineCard item={t} index={idx} />
                </div>
              </div>
            </MotionReveal>
          ))}
        </div>
      </div>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link to="/projects" className="btn btn-primary">
          View Projects <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <Link to="/about" className="btn btn-secondary">
          About {portfolio.name}
        </Link>
        <Link to="/contact" className="btn btn-secondary">
          Contact
        </Link>
      </div>
    </SectionShell>
  );
}
