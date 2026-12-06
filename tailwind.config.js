/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      fontFamily: {
        sans: [
          '"Plus Jakarta Sans"',
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          '"Segoe UI"',
          "sans-serif",
        ],
        mono: [
          '"JetBrains Mono"',
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "Monaco",
          "Consolas",
          "monospace",
        ],
      },
      colors: {
        canvas: "hsl(var(--bg))",
        surface: "hsl(var(--surface))",
        subtle: "hsl(var(--surface-subtle))",
        ink: "hsl(var(--text))",
        muted: "hsl(var(--text-muted))",
        line: "hsl(var(--border))",
        accent: "hsl(var(--accent))",
      },
    },
  },
  plugins: [],
};
