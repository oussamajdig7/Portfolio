import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { m, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowRight, ExternalLink, Eye, Github, Lock, X } from "lucide-react";
import { MotionReveal } from "@/components/motion/MotionReveal";
import { SectionShell } from "@/components/site/SectionShell";
import { portfolio } from "@/data/portfolio";

function TechBadge({ label }) {
  return <span className="arch-chip">{label}</span>;
}

function ProjectActions({ project, onPreview }) {
  const hasRepo = Boolean(project.repoUrl && project.repoUrl !== "#");
  const hasDemo = Boolean(project.demoUrl && project.demoUrl !== "#");

  return (
    <div
      className="mt-6 flex flex-wrap items-center gap-2.5 border-t pt-5"
      style={{ borderColor: "hsl(var(--border))" }}
    >
      {hasRepo ? (
        <a
          className="btn btn-secondary flex-1 min-w-[120px] py-2 text-xs"
          href={project.repoUrl}
          target="_blank"
          rel="noreferrer"
        >
          <Github className="h-3.5 w-3.5" aria-hidden="true" />
          Source Repo
        </a>
      ) : (
        <span
          className="inline-flex flex-1 min-w-[120px] items-center justify-center gap-1.5 rounded-xl border px-3 py-2 font-mono text-[11px] text-[hsl(var(--text-muted))]"
          style={{
            borderColor: "hsl(var(--border))",
            backgroundColor: "hsl(var(--surface-subtle))",
          }}
        >
          <Lock className="h-3 w-3" aria-hidden="true" />
          Private Repo
        </span>
      )}

      {hasDemo ? (
        <a
          className="btn btn-primary flex-1 min-w-[120px] py-2 text-xs"
          href={project.demoUrl}
          target="_blank"
          rel="noreferrer"
        >
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          Live Demo
        </a>
      ) : (
        <button
          type="button"
          onClick={(e) => onPreview(e.currentTarget)}
          className="btn btn-primary flex-1 min-w-[120px] py-2 text-xs"
        >
          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
          Preview UI
        </button>
      )}
    </div>
  );
}

function FeaturedProjectCard({ project, onOpenPreview }) {
  return (
    <article className="arch-card-hover overflow-hidden">
      <div className="grid lg:grid-cols-12">
        <div
          className="border-b p-4 sm:p-6 lg:col-span-6 lg:border-b-0 lg:border-r"
          style={{
            borderColor: "hsl(var(--border))",
            backgroundColor: "hsl(var(--surface-subtle))",
          }}
        >
          <button
            type="button"
            onClick={(e) => onOpenPreview(project, e.currentTarget)}
            aria-label={`Open full preview of ${project.title}`}
            className="group relative block w-full overflow-hidden rounded-xl border text-left focus-visible:outline-none"
            style={{ borderColor: "hsl(var(--border))" }}
          >
            <img
              src={project.imageCardSrc}
              srcSet={`${project.imageCardSrc} 640w, ${project.imageSrc} 1280w`}
              sizes="(max-width: 1023px) calc(100vw - 4rem), 520px"
              alt={`${project.title} cover`}
              width={project.imageWidth}
              height={project.imageHeight}
              loading="eager"
              decoding="async"
              className="aspect-square w-full object-cover object-top transition duration-300 group-hover:scale-[1.02]"
            />
            <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-lg bg-black/75 px-2.5 py-1 font-mono text-[11px] text-white backdrop-blur-sm">
              <Eye className="h-3 w-3" aria-hidden="true" />
              Inspect
            </span>
          </button>
        </div>

        <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6">
          <div>
            <div className="flex items-center justify-between font-mono text-xs text-[hsl(var(--accent))]">
              <span>01 / FEATURED PROJECT</span>
              <span className="text-[hsl(var(--text-muted))]">SAAS PLATFORM</span>
            </div>
            <h2 className="mt-4 text-xl font-bold tracking-tight text-[hsl(var(--text))] sm:text-2xl">
              {project.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[hsl(var(--text-muted))] sm:text-base">
              {project.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <TechBadge key={t} label={t} />
              ))}
            </div>
          </div>

          <ProjectActions
            project={project}
            onPreview={(el) => onOpenPreview(project, el)}
          />
        </div>
      </div>
    </article>
  );
}

function StandardProjectCard({ project, index, onOpenPreview }) {
  const num = `0${index + 1}`;
  return (
    <article className="arch-card-hover flex h-full flex-col overflow-hidden">
      {/* Browser Frame Header */}
      <div
        className="flex items-center justify-between border-b px-4 py-2.5"
        style={{
          borderColor: "hsl(var(--border))",
          backgroundColor: "hsl(var(--surface-subtle))",
        }}
      >
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-black/15 dark:bg-white/20" />
          <span className="h-2 w-2 rounded-full bg-black/15 dark:bg-white/20" />
          <span className="h-2 w-2 rounded-full bg-black/15 dark:bg-white/20" />
        </div>
        <span className="font-mono text-[11px] text-[hsl(var(--text-muted))]">
          {num} / WEB APP
        </span>
      </div>

      <button
        type="button"
        onClick={(e) => onOpenPreview(project, e.currentTarget)}
        aria-label={`Open full preview of ${project.title}`}
        className="group relative block w-full overflow-hidden border-b text-left"
        style={{ borderColor: "hsl(var(--border))" }}
      >
        <img
          src={project.imageCardSrc}
          srcSet={`${project.imageCardSrc} 640w, ${project.imageSrc} 1280w`}
          sizes="(max-width: 767px) calc(100vw - 2rem), 540px"
          alt={`${project.title} cover`}
          width={project.imageWidth}
          height={project.imageHeight}
          loading="lazy"
          decoding="async"
          className="aspect-[16/9] w-full object-cover object-top transition duration-300 group-hover:scale-[1.03]"
        />
        <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-lg bg-black/75 px-2.5 py-1 font-mono text-[11px] text-white backdrop-blur-sm">
          <Eye className="h-3 w-3" aria-hidden="true" />
          Inspect
        </span>
      </button>

      <div className="flex flex-grow flex-col p-6">
        <h2 className="text-lg font-semibold tracking-tight text-[hsl(var(--text))]">
          {project.title}
        </h2>
        <p className="mt-2.5 flex-grow text-sm leading-relaxed text-[hsl(var(--text-muted))]">
          {project.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <TechBadge key={t} label={t} />
          ))}
        </div>

        <ProjectActions
          project={project}
          onPreview={(el) => onOpenPreview(project, el)}
        />
      </div>
    </article>
  );
}

export function ProjectsSection() {
  const [previewProject, setPreviewProject] = useState(null);
  const triggerRef = useRef(null);
  const closeBtnRef = useRef(null);
  const reduce = useReducedMotion();

  const [featured, ...restProjects] = portfolio.projects;

  const openPreview = (project, triggerEl) => {
    triggerRef.current = triggerEl;
    setPreviewProject(project);
  };

  const closePreview = () => {
    setPreviewProject(null);
    triggerRef.current?.focus();
  };

  useEffect(() => {
    if (!previewProject) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setPreviewProject(null);
        triggerRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [previewProject]);

  return (
    <SectionShell
      id="projects"
      index="03"
      title={`Projects — ${portfolio.name}`}
      eyebrow="Selected work"
      subtitle="Full Stack web applications built with React, Laravel, PHP, MySQL, PostgreSQL, and Tailwind CSS."
    >
      <div className="space-y-8">
        {featured ? (
          <MotionReveal>
            <FeaturedProjectCard project={featured} onOpenPreview={openPreview} />
          </MotionReveal>
        ) : null}

        <div className="grid gap-6 md:grid-cols-2">
          {restProjects.map((p, idx) => (
            <MotionReveal key={p.title} delay={idx * 0.05}>
              <StandardProjectCard
                project={p}
                index={idx + 1}
                onOpenPreview={openPreview}
              />
            </MotionReveal>
          ))}
        </div>
      </div>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link to="/skills" className="btn btn-secondary">
          Explore Skills
        </Link>
        <Link to="/contact" className="btn btn-primary">
          Contact {portfolio.name} <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <Link to="/timeline" className="btn btn-secondary">
          View Experience
        </Link>
      </div>

      {/* Accessible Interactive Preview Modal */}
      <AnimatePresence>
        {previewProject ? (
          <m.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="preview-modal-title"
            initial={reduce ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
          >
            <div
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
              onClick={closePreview}
              aria-hidden="true"
            />
            <m.div
              initial={reduce ? false : { scale: 0.96, y: 8 }}
              animate={{ scale: 1, y: 0 }}
              exit={reduce ? undefined : { scale: 0.96, y: 8 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="arch-card relative z-10 w-full max-w-4xl overflow-hidden shadow-2xl"
            >
              <div
                className="flex items-center justify-between border-b px-4 py-3 sm:px-6"
                style={{ borderColor: "hsl(var(--border))" }}
              >
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-wider text-[hsl(var(--text-muted))]">
                    Project Preview
                  </div>
                  <h3 id="preview-modal-title" className="text-sm font-semibold text-[hsl(var(--text))] sm:text-base">
                    {previewProject.title}
                  </h3>
                </div>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={closePreview}
                  aria-label="Close project preview"
                  className="btn-icon"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <div className="max-h-[75vh] overflow-auto p-3 sm:p-4" style={{ backgroundColor: "hsl(var(--surface-subtle))" }}>
                <img
                  src={previewProject.imageSrc}
                  alt={`${previewProject.title} full preview`}
                  width={previewProject.fullWidth}
                  height={previewProject.fullHeight}
                  decoding="async"
                  className="mx-auto max-h-[68vh] w-auto rounded-xl border object-contain"
                  style={{ borderColor: "hsl(var(--border))" }}
                />
              </div>
            </m.div>
          </m.div>
        ) : null}
      </AnimatePresence>
    </SectionShell>
  );
}
