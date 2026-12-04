import { Link } from "react-router-dom";
import { m, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { portfolio } from "@/data/portfolio";

export function HeroSection() {
  const reduce = useReducedMotion();

  return (
    <section id="hero" className="scroll-mt-28">
      <div className="container mx-auto container-px">
        <div className="py-16 sm:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <m.div
              initial={reduce ? false : { y: 12 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            >
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border bg-white/60 px-3 py-1 text-xs text-[hsl(var(--text-muted))] backdrop-blur dark:bg-white/5">
                  <span className="h-2 w-2 rounded-full" style={{ background: "hsl(var(--accent))" }} />
                  <span>{portfolio.location}</span>
                </div>

                <h1 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
                  {portfolio.name.split(" ").map((word, i, arr) => (
                    <m.span
                      key={word}
                      className="inline-block mr-3"
                      initial={reduce ? false : { y: 10 }}
                      animate={{ y: 0 }}
                      transition={{ duration: 0.3, delay: i * 0.05, ease: "easeOut" }}
                    >
                      {word}
                      {i < arr.length - 1 ? <span className="sr-only"> </span> : null}
                    </m.span>
                  ))}
                </h1>
                <h2 className="mt-3 text-lg font-normal text-[hsl(var(--text-muted))] sm:text-xl">
                  {portfolio.title}
                </h2>

                <p className="mt-6 max-w-xl text-[hsl(var(--text-muted))]">
                  {portfolio.intro}
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Link to="/projects" className="btn btn-primary">
                    View Projects <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link to="/contact" className="btn btn-secondary">
                    Contact <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  {portfolio.socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target={s.href.startsWith("mailto:") ? undefined : "_blank"}
                      rel={s.href.startsWith("mailto:") ? undefined : (s.rel ?? "noreferrer")}
                      className="inline-flex items-center gap-2 rounded-xl border bg-white/60 px-3 py-2 text-sm text-[hsl(var(--text-muted))] transition hover:bg-black/5 hover:text-[hsl(var(--text))] dark:bg-white/5 dark:hover:bg-white/10"
                      style={{ borderColor: "hsl(var(--border))" }}
                    >
                      <s.Icon className="h-4 w-4" aria-hidden="true" />
                      {s.label}
                    </a>
                  ))}
                </div>
              </div>
            </m.div>

            <m.div
              className="relative flex items-center justify-center py-10"
              initial={reduce ? false : { scale: 0.96 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              {/* Background Glow Layers (CSS compositor-animated) */}
              <div
                aria-hidden="true"
                className="animate-hero-glow-primary pointer-events-none absolute -inset-10 rounded-full bg-[hsl(var(--accent))]/20 blur-[80px]"
              />
              <div
                aria-hidden="true"
                className="animate-hero-glow-secondary pointer-events-none absolute -inset-10 rounded-full bg-cyan-500/10 blur-[60px]"
              />

              {/* Main Container */}
              <div className="relative z-10 w-full max-w-sm">
                <div className="surface relative overflow-hidden rounded-[32px] p-2 shadow-2xl">
                  <div className="overflow-hidden rounded-[24px]">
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
                </div>
              </div>
            </m.div>
          </div>
        </div>
      </div>
    </section>
  );
}
