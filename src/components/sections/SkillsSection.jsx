import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { MotionReveal } from "@/components/motion/MotionReveal";
import { SectionShell } from "@/components/site/SectionShell";
import { portfolio } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const CORE_VERIFIED = ["React", "Laravel", "PHP", "JavaScript", "MySQL", "MongoDB", "PostgreSQL"];

export function SkillsSection() {
  const [activeGroup, setActiveGroup] = useState("All");
  const categories = ["All", ...portfolio.skills.map((g) => g.title)];

  const visibleGroups =
    activeGroup === "All"
      ? portfolio.skills
      : portfolio.skills.filter((g) => g.title === activeGroup);

  return (
    <SectionShell
      id="skills"
      index="02"
      title={`Skills — ${portfolio.name}`}
      eyebrow="Engineering Stack"
      subtitle="Core frontend, backend, and tooling technologies including React, Laravel, PHP, JavaScript, MySQL, and MongoDB."
    >
      {/* Category Filter Tabs */}
      <div className="mb-8 flex flex-wrap items-center gap-2" role="group" aria-label="Filter skills by category">
        {categories.map((cat) => {
          const isSelected = activeGroup === cat;
          return (
            <button
              key={cat}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setActiveGroup(cat)}
              className={cn(
                "rounded-xl border px-3.5 py-2 font-mono text-xs font-medium transition",
                isSelected
                  ? "text-white"
                  : "text-[hsl(var(--text-muted))] hover:text-[hsl(var(--text))]",
              )}
              style={
                isSelected
                  ? {
                      borderColor: "transparent",
                      background: "hsl(var(--accent-btn, var(--accent)))",
                    }
                  : {
                      borderColor: "hsl(var(--border))",
                      backgroundColor: "hsl(var(--surface))",
                    }
              }
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Skills Matrix */}
      <div
        className={cn(
          "grid gap-6",
          visibleGroups.length === 1 ? "max-w-xl" : "lg:grid-cols-3",
        )}
      >
        {visibleGroups.map((group) => {
          const originalIndex = portfolio.skills.findIndex((g) => g.title === group.title);
          return (
            <MotionReveal key={group.title} delay={originalIndex * 0.04}>
              <div className="arch-card-hover h-full p-6 sm:p-7">
                <div
                  className="flex items-center justify-between border-b pb-4"
                  style={{ borderColor: "hsl(var(--border))" }}
                >
                  <div>
                    <div className="font-mono text-xs uppercase leading-[1.4] tracking-[0.06em] text-[hsl(var(--accent))]">
                      0{originalIndex + 1} / DOMAIN
                    </div>
                    <h2 className="mt-1 text-lg font-semibold leading-[1.35] tracking-[-0.015em] text-[hsl(var(--text))] sm:text-xl">
                      {group.title}
                    </h2>
                  </div>
                  <span className="arch-chip">{group.items.length} skills</span>
                </div>

                <div className="mt-6 space-y-5">
                  {group.items.map((s) => (
                    <div key={s.name}>
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-medium text-[hsl(var(--text))]">{s.name}</span>
                        <span className="font-mono text-xs tabular-nums text-[hsl(var(--text-muted))]">
                          {s.level}%
                        </span>
                      </div>
                      <div
                        className="mt-2 h-2 overflow-hidden rounded-full"
                        style={{ backgroundColor: "hsl(var(--surface-subtle))" }}
                        role="progressbar"
                        aria-valuenow={s.level}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-label={`${s.name} proficiency`}
                      >
                        <div
                          className="h-full rounded-full transition-all duration-300"
                          style={{
                            width: `${s.level}%`,
                            background: "hsl(var(--accent-btn, var(--accent)))",
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </MotionReveal>
          );
        })}
      </div>

      {/* Core Stack Strip */}
      <div className="arch-card mt-8 p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="font-mono text-xs uppercase tracking-wider text-[hsl(var(--text-muted))]">
              Primary Full Stack Technologies
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {CORE_VERIFIED.map((tech) => (
                <span key={tech} className="arch-chip">
                  {tech}
                </span>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap gap-2.5 sm:shrink-0">
            <Link to="/projects" className="btn btn-primary">
              See Projects <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link to="/about" className="btn btn-secondary">
              About {portfolio.name}
            </Link>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
