import { Link } from "react-router-dom";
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
  const github = portfolio.socials.find((s) => s.label === "GitHub");

  return (
    <footer className="border-t py-10" style={{ borderColor: "hsl(var(--border))" }}>
      <div className="container mx-auto container-px flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="text-sm text-[hsl(var(--text-muted))]">
          © {year} {portfolio.name} · {portfolio.title} · {portfolio.location}.
        </div>

        <nav className="flex flex-wrap items-center gap-4 text-sm text-[hsl(var(--text-muted))]" aria-label="Footer navigation">
          {FOOTER_LINKS.map((item) => (
            <Link key={item.to} to={item.to} className="transition hover:text-[hsl(var(--text))]">
              {item.label}
            </Link>
          ))}
          {github ? (
            <a
              href={github.href}
              target="_blank"
              rel="me noreferrer"
              className="transition hover:text-[hsl(var(--text))]"
            >
              GitHub
            </a>
          ) : null}
        </nav>
      </div>
    </footer>
  );
}
