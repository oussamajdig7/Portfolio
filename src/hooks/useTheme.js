import { useState, useEffect } from "react";

export const ACCENT_PRESETS = [
  {
    name: "Cobalt",
    light: "201 96% 32%",
    dark: "199 89% 60%",
    btn: "201 96% 32%",
  },
  {
    name: "Emerald",
    light: "160 84% 25%",
    dark: "160 67% 52%",
    btn: "160 84% 25%",
  },
  {
    name: "Indigo",
    light: "239 74% 48%",
    dark: "234 89% 74%",
    btn: "239 74% 48%",
  },
  {
    name: "Copper",
    light: "28 84% 34%",
    dark: "36 90% 60%",
    btn: "28 84% 34%",
  },
  {
    name: "Rose",
    light: "343 79% 40%",
    dark: "347 89% 68%",
    btn: "343 79% 40%",
  },
];

export function useTheme() {
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "light" || savedTheme === "dark") return savedTheme;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });

  const [colorIndex, setColorIndex] = useState(() => {
    const savedColorIndex = localStorage.getItem("colorIndex");
    if (!savedColorIndex) return 0;
    const parsed = parseInt(savedColorIndex, 10);
    return Number.isNaN(parsed) || parsed < 0 || parsed >= ACCENT_PRESETS.length ? 0 : parsed;
  });

  useEffect(() => {
    document.documentElement.classList.remove("light", "dark");
    document.documentElement.classList.add(theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    const preset = ACCENT_PRESETS[colorIndex] ?? ACCENT_PRESETS[0];
    if (colorIndex === 0) {
      document.documentElement.style.removeProperty("--accent");
      document.documentElement.style.removeProperty("--accent-btn");
    } else {
      document.documentElement.style.setProperty(
        "--accent",
        theme === "dark" ? preset.dark : preset.light,
      );
      document.documentElement.style.setProperty("--accent-btn", preset.btn);
    }
    localStorage.setItem("colorIndex", String(colorIndex));
  }, [colorIndex, theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  };

  const nextColor = () => {
    setColorIndex((prev) => (prev + 1) % ACCENT_PRESETS.length);
  };

  const currentPreset = ACCENT_PRESETS[colorIndex] ?? ACCENT_PRESETS[0];

  return {
    theme,
    toggleTheme,
    isDark: theme === "dark",
    nextColor,
    currentColor: theme === "dark" ? currentPreset.dark : currentPreset.light,
    currentAccentName: currentPreset.name,
  };
}
