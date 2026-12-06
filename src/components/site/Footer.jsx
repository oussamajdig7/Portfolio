import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { portfolio } from "@/data/portfolio";

const FOOTER_LINKS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/skills", label: "Skills" },
  { to: "/projects", label: "Projects" },
  { to: "/timeline", label: "Timeline" },
  { to: "/contact", label: "Contact" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t py-12" style={{ borderColor: "hsl(var(--border))" }}>
      <div className="mx-auto max-w-6xl container-px">
        <div className="grid gap-8 md:grid-cols-12 md:items-start">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <span
                className="inline-flex h-7 w-7 items-center justify-center rounded-lg font-mono text-xs font-semibold text-white"
                style={{ background: "hsl(var(--accent-btn, var(--accent)))" }}
                aria-hidden="true"
              >
                &lt;/&gt;
              </span>
              <span className="text-sm font-semibold tracking-tight text-[hsl(var(--text))]">
                {portfolio.name}
              </span>
            </div>
            <p className="mt-3 max-w-sm text-sm leading-[1.6] text-[hsl(var(--text-muted))]">
              {portfolio.title} based in {portfolio.location}. Building fast, accessible web
              applications with React, Laravel, PHP, MySQL, and MongoDB.
            </p>
          </div>

          <nav className="md:col-span-4" aria-label="Footer navigation">
            <div className="font-mono text-xs uppercase tracking-wider text-[hsl(var(--text-muted))]">
              Navigation
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
              {FOOTER_LINKS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="text-[hsl(var(--text-muted))] transition hover:text-[hsl(var(--accent))]"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </nav>

          <div className="md:col-span-3">
            <div className="font-mono text-xs uppercase tracking-wider text-[hsl(var(--text-muted))]">
              Connect
            </div>
            <div className="mt-3 flex flex-col gap-2 text-sm">
              {portfolio.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={s.href.startsWith("mailto:") ? undefined : (s.rel ?? "noreferrer")}
                  className="inline-flex items-center gap-1.5 text-[hsl(var(--text-muted))] transition hover:text-[hsl(var(--accent))]"
                >
                  <s.Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{s.label}</span>
                  {!s.href.startsWith("mailto:") ? (
                    <ArrowUpRight className="h-3 w-3 opacity-60" aria-hidden="true" />
                  ) : null}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div
          className="mt-10 flex flex-col gap-2 border-t pt-6 font-mono text-xs text-[hsl(var(--text-muted))] sm:flex-row sm:items-center sm:justify-between"
          style={{ borderColor: "hsl(var(--border))" }}
        >
          <span>© {year} {portfolio.name}. Tous droits réservés.</span>
          <span>{portfolio.location} · {portfolio.title}</span>
        </div>
      </div>
    </footer>
  );
}
