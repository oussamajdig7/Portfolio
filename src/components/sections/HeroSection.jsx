import { Link } from "react-router-dom";
import { m, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Briefcase, Code2, FolderGit2, MapPin } from "lucide-react";
import { portfolio } from "@/data/portfolio";

const CORE_STACK = ["React", "Laravel", "PHP", "JavaScript", "MySQL", "MongoDB"];

export function HeroSection() {
  const reduce = useReducedMotion();

  return (
    <section id="hero" className="scroll-mt-24">
      <div className="mx-auto max-w-6xl container-px py-12 sm:py-16 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <m.div
            className="lg:col-span-7"
            initial={reduce ? false : { y: 12 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-xs text-[hsl(var(--text-muted))]"
              style={{
                borderColor: "hsl(var(--border))",
                backgroundColor: "hsl(var(--surface))",
              }}
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ background: "hsl(var(--status-ok))" }}
                aria-hidden="true"
              />
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{portfolio.location}</span>
            </div>

            <h1 className="mt-6 text-[clamp(2.5rem,5vw,4rem)] font-bold leading-[1.05] tracking-[-0.035em] text-[hsl(var(--text))]">
              {portfolio.name.split(" ").map((word, i, arr) => (
                <m.span
                  key={word}
                  className="mr-3 inline-block"
                  initial={reduce ? false : { y: 10 }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.05, ease: "easeOut" }}
                >
                  {word}
                  {i < arr.length - 1 ? <span className="sr-only"> </span> : null}
                </m.span>
              ))}
            </h1>

            <div className="mt-4 flex items-center gap-3">
              <span
                className="h-[2px] w-8 rounded-full"
                style={{ background: "hsl(var(--accent))" }}
                aria-hidden="true"
              />
              <h2 className="font-mono text-sm font-medium uppercase leading-[1.4] tracking-[0.06em] text-[hsl(var(--accent))] sm:text-base">
                {portfolio.title}
              </h2>
            </div>

            <p className="mt-6 max-w-[60ch] text-[1.0625rem] leading-[1.65] text-[hsl(var(--text-muted))]">
              {portfolio.intro}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link to="/projects" className="btn btn-primary">
                View Projects <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link to="/contact" className="btn btn-secondary">
                Contact Me <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-2.5">
              {portfolio.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={s.href.startsWith("mailto:") ? undefined : (s.rel ?? "noreferrer")}
                  className="inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-medium text-[hsl(var(--text-muted))] transition hover:border-[hsl(var(--accent)/0.45)] hover:text-[hsl(var(--text))]"
                  style={{
                    borderColor: "hsl(var(--border))",
                    backgroundColor: "hsl(var(--surface))",
                  }}
                >
                  <s.Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{s.label}</span>
                </a>
              ))}
            </div>
          </m.div>

          {/* Right Architectural Portrait Frame */}
          <m.div
            className="lg:col-span-5"
            initial={reduce ? false : { scale: 0.97 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <div className="arch-card relative mx-auto max-w-sm overflow-hidden p-3 lg:ml-auto lg:mr-0">
              {/* Top Spec Header */}
              <div
                className="mb-3 flex items-center justify-between border-b pb-2.5 font-mono text-xs uppercase leading-[1.4] tracking-[0.06em] text-[hsl(var(--text-muted))]"
                style={{ borderColor: "hsl(var(--border))" }}
              >
                <span>PROFILE // 01</span>
                <span>AGADIR, MA</span>
              </div>

              {/* Portrait Container */}
              <div
                className="relative overflow-hidden rounded-xl border"
                style={{ borderColor: "hsl(var(--border))" }}
              >
                <picture>
                  <source
                    type="image/webp"
                    srcSet={`${portfolio.profileImage400} 400w, ${portfolio.profileImage800} 800w`}
                    sizes="(max-width: 640px) calc(100vw - 3rem), 384px"
                  />
                  <img
                    src={portfolio.profileImageFallback}
                    alt="Oussama Jdig — Full Stack Developer in Agadir, Morocco"
                    width={400}
                    height={532}
                    fetchpriority="high"
                    decoding="sync"
                    className="aspect-[4/5] w-full object-cover"
                  />
                </picture>
              </div>

              {/* Core Stack Strip */}
              <div className="mt-3 pt-1">
                <div className="mb-2 font-mono text-xs uppercase leading-[1.4] tracking-[0.06em] text-[hsl(var(--text-muted))]">
                  Core Stack
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {CORE_STACK.map((tech) => (
                    <span key={tech} className="arch-chip">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </m.div>
        </div>

        {/* Below-the-Fold Selected Highlights Strip */}
        <div
          className="mt-14 border-t pt-12"
          style={{ borderColor: "hsl(var(--border))" }}
        >
          <div className="grid gap-4 md:grid-cols-3">
            <Link to="/projects" className="arch-card-hover group flex flex-col justify-between p-6">
              <div>
                <div className="flex items-center justify-between font-mono text-xs text-[hsl(var(--text-muted))]">
                  <span>01 / SELECTED WORK</span>
                  <FolderGit2 className="h-4 w-4 text-[hsl(var(--accent))]" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-lg font-semibold leading-[1.35] tracking-[-0.015em] text-[hsl(var(--text))] sm:text-xl">
                  {portfolio.projects.length} Full Stack Projects
                </h3>
                <p className="mt-2 text-sm leading-[1.6] text-[hsl(var(--text-muted))]">
                  SyndicFlow, Chambre Artisana, and UniPortal built with React, Laravel, and SQL databases.
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[hsl(var(--accent))]">
                Explore projects
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </Link>

            <Link to="/skills" className="arch-card-hover group flex flex-col justify-between p-6">
              <div>
                <div className="flex items-center justify-between font-mono text-xs text-[hsl(var(--text-muted))]">
                  <span>02 / CAPABILITIES</span>
                  <Code2 className="h-4 w-4 text-[hsl(var(--accent))]" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-lg font-semibold leading-[1.35] tracking-[-0.015em] text-[hsl(var(--text))] sm:text-xl">
                  Frontend, Backend &amp; Tooling
                </h3>
                <p className="mt-2 text-sm leading-[1.6] text-[hsl(var(--text-muted))]">
                  Structured full-stack workflow spanning React, JavaScript, Laravel, PHP, MySQL, PostgreSQL, and MongoDB.
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[hsl(var(--accent))]">
                View skills matrix
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </Link>

            <Link to="/timeline" className="arch-card-hover group flex flex-col justify-between p-6">
              <div>
                <div className="flex items-center justify-between font-mono text-xs text-[hsl(var(--text-muted))]">
                  <span>03 / EXPERIENCE</span>
                  <Briefcase className="h-4 w-4 text-[hsl(var(--accent))]" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-lg font-semibold leading-[1.35] tracking-[-0.015em] text-[hsl(var(--text))] sm:text-xl">
                  Optiza Work &amp; OFPPT
                </h3>
                <p className="mt-2 text-sm leading-[1.6] text-[hsl(var(--text-muted))]">
                  Full Stack Developer internship experience and specialized digital development training in Morocco.
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[hsl(var(--accent))]">
                View timeline
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
