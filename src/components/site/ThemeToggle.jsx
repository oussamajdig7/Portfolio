import { Moon, Sun } from "lucide-react";

export function ThemeToggle({ isDark, onToggle }) {
  const Icon = isDark ? Sun : Moon;
  return (
    <button
      type="button"
      onClick={onToggle}
      className="btn-icon"
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Light mode" : "Dark mode"}
    >
      <Icon className="h-4 w-4" aria-hidden="true" />
    </button>
  );
}
