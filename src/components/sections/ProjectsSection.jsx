import { useState } from "react";
import { Link } from "react-router-dom";
import { m, AnimatePresence } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { MotionReveal } from "@/components/motion/MotionReveal";
import { SectionShell } from "@/components/site/SectionShell";
import { portfolio } from "@/data/portfolio";
import { cn } from "@/lib/utils";

function TechBadge({ label }) {
  return (
    <span
      className="rounded-full border bg-white/60 px-2.5 py-1 text-xs text-[hsl(var(--text-muted))] dark:bg-white/5"
      style={{ borderColor: "hsl(var(--border))" }}
    >
      {label}
    </span>
  );
}

function ProjectCard({ project, onHoverImage }) {
  return (
    <m.article
      whileHover={{
        y: -10,
        transition: { type: "spring", stiffness: 400, damping: 10 },
      }}
      className="surface group overflow-hidden flex flex-col h-full transition-shadow hover:shadow-2xl hover:shadow-[hsl(var(--accent))]/10"
      style={{
        perspective: "1000px",
      }}
    >
      <div
        className="relative overflow-hidden cursor-zoom-in"
        onMouseEnter={() =>
          onHoverImage({
            src: project.imageSrc,
            alt: `${project.title} preview`,
            width: project.fullWidth,
            height: project.fullHeight,
          })
        }
        onMouseLeave={() => onHoverImage(null)}
      >
        <m.div
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.6, ease: [0.33, 1, 0.68, 1] }}
        >
          <img
            src={project.imageCardSrc}
            srcSet={`${project.imageCardSrc} 640w, ${project.imageSrc} 1280w`}
            sizes="(max-width: 767px) calc(100vw - 3rem), (max-width: 1279px) 45vw, 380px"
            alt={`${project.title} cover`}
            width={project.imageWidth}
            height={project.imageHeight}
            loading="lazy"
            decoding="async"
            className="h-44 w-full object-cover sm:h-52"
          />
        </m.div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 transition-opacity group-hover:opacity-100 flex items-end p-4">
          <span className="text-white text-xs font-medium backdrop-blur-sm bg-white/10 px-2 py-1 rounded-lg">
            Quick Preview
          </span>
        </div>
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <h2 className="text-base font-semibold">{project.title}</h2>
        <p className="mt-2 text-sm text-[hsl(var(--text-muted))] flex-grow">
          {project.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <TechBadge key={t} label={t} />
          ))}
        </div>

        <div className="mt-6 flex gap-3 pt-4 border-t" style={{ borderColor: "hsl(var(--border))" }}>
          <a
            className={cn(
              "flex-1 inline-flex items-center justify-center gap-2 rounded-xl border bg-white/50 px-3 py-2 text-xs font-medium transition hover:bg-black/5 dark:bg-white/5 dark:hover:bg-white/10",
            )}
            style={{ borderColor: "hsl(var(--border))" }}
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer"
          >
            <Github className="h-4 w-4" aria-hidden="true" /> Repo
          </a>
          <a
            className={cn(
              "flex-1 inline-flex items-center justify-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-white transition hover:opacity-90",
            )}
            style={{ background: "hsl(var(--accent-btn, var(--accent)))" }}
            href={project.demoUrl}
            target="_blank"
            rel="noreferrer"
          >
            <ExternalLink className="h-4 w-4" aria-hidden="true" /> Demo
          </a>
        </div>
      </div>
    </m.article>
  );
}

export function ProjectsSection() {
  const [hoveredImage, setHoveredImage] = useState(null);

  return (
    <SectionShell
      id="projects"
      title={`Projects — ${portfolio.name}`}
      eyebrow="Selected work"
      subtitle="Full Stack web applications built with React, Laravel, PHP, MySQL, PostgreSQL, and Tailwind CSS."
    >
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {portfolio.projects.map((p, idx) => (
          <MotionReveal key={p.title} delay={idx * 0.03}>
            <ProjectCard project={p} onHoverImage={setHoveredImage} />
          </MotionReveal>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link to="/skills" className="btn btn-secondary">
          Explore Skills
        </Link>
        <Link to="/contact" className="btn btn-primary">
          Contact {portfolio.name}
        </Link>
        <Link to="/timeline" className="btn btn-secondary">
          View Experience
        </Link>
      </div>

      {/* Full-screen (75%) Hover Preview */}
      <AnimatePresence>
        {hoveredImage && (
          <m.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed inset-0 z-[100] flex items-center justify-center pointer-events-none p-4"
          >
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
            <div className="relative w-full max-w-[75vw] aspect-video overflow-hidden rounded-3xl border-4 border-white/20 shadow-2xl">
              <img
                src={hoveredImage.src}
                alt={hoveredImage.alt}
                width={hoveredImage.width}
                height={hoveredImage.height}
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </SectionShell>
  );
}
