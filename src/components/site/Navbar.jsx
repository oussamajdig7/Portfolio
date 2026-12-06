import { useEffect, useMemo, useRef, useState } from "react";
import { Menu, X, Volume2, VolumeX } from "lucide-react";
import { NavLink, Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/site/ThemeToggle";

export function Navbar({
  brand,
  items,
  isDark,
  onToggleTheme,
  nextColor,
  accentName,
  isMuted,
  onToggleMute,
}) {
  const [open, setOpen] = useState(false);
  const toggleBtnRef = useRef(null);
  const ordered = useMemo(() => items, [items]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header
      className="sticky top-0 z-50 border-b backdrop-blur-md"
      style={{
        borderColor: "hsl(var(--border))",
        backgroundColor: "hsl(var(--bg) / 0.85)",
      }}
    >
      <div className="mx-auto max-w-6xl container-px">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2.5 rounded-lg py-1 pr-2 transition hover:opacity-85"
            onClick={() => setOpen(false)}
          >
            <span
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg font-mono text-xs font-semibold text-white shadow-sm"
              style={{ background: "hsl(var(--accent-btn, var(--accent)))" }}
              aria-hidden="true"
            >
              &lt;/&gt;
            </span>
            <span className="text-sm font-semibold tracking-tight text-[hsl(var(--text))]">
              {brand}
            </span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary navigation">
            {ordered.map((it) => (
              <NavLink
                key={it.id}
                to={it.id}
                end={it.id === "/"}
                className={({ isActive }) =>
                  cn(
                    "relative rounded-lg px-3 py-1.5 text-sm transition",
                    isActive
                      ? "bg-[hsl(var(--surface-subtle))] font-medium text-[hsl(var(--text))]"
                      : "text-[hsl(var(--text-muted))] hover:bg-[hsl(var(--surface-subtle)/0.6)] hover:text-[hsl(var(--text))]",
                  )
                }
              >
                {({ isActive }) => (
                  <span className="inline-flex items-center gap-1.5">
                    {isActive ? (
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ background: "hsl(var(--accent))" }}
                        aria-hidden="true"
                      />
                    ) : null}
                    {it.label}
                  </span>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              className="btn-icon"
              aria-label={`Change theme accent (current: ${accentName})`}
              title={`Accent: ${accentName}`}
              onClick={nextColor}
            >
              <span
                className="h-4 w-4 rounded-full border border-black/15 dark:border-white/25"
                style={{ background: "hsl(var(--accent))" }}
                aria-hidden="true"
              />
            </button>
            <button
              type="button"
              className="btn-icon"
              aria-label={isMuted ? "Unmute sound effects" : "Mute sound effects"}
              title={isMuted ? "Unmute" : "Mute"}
              onClick={onToggleMute}
            >
              {isMuted ? (
                <VolumeX className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Volume2 className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
            <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
            <button
              ref={toggleBtnRef}
              type="button"
              className="btn-icon md:hidden"
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={open}
              aria-controls="mobile-nav-menu"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="h-4 w-4" aria-hidden="true" /> : <Menu className="h-4 w-4" aria-hidden="true" />}
            </button>
          </div>
        </div>

        {open ? (
          <nav
            id="mobile-nav-menu"
            aria-label="Mobile navigation"
            className="border-t py-3 md:hidden"
            style={{ borderColor: "hsl(var(--border))" }}
          >
            <div className="grid gap-1">
              {ordered.map((it, idx) => (
                <NavLink
                  key={it.id}
                  to={it.id}
                  end={it.id === "/"}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      "flex items-center justify-between rounded-xl px-3 py-2.5 text-sm transition",
                      isActive
                        ? "bg-[hsl(var(--surface-subtle))] font-medium text-[hsl(var(--text))]"
                        : "text-[hsl(var(--text-muted))] hover:bg-[hsl(var(--surface-subtle)/0.6)] hover:text-[hsl(var(--text))]",
                    )
                  }
                >
                  <span>{it.label}</span>
                  <span className="font-mono text-xs text-[hsl(var(--text-muted))]">
                    0{idx + 1}
                  </span>
                </NavLink>
              ))}
            </div>
          </nav>
        ) : null}
      </div>
    </header>
  );
}
