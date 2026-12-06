# DESIGN.md — Oussama Jdig Portfolio

**Direction:** Architectural Engineering Editorial  
**Disclosure:** UXKIN MCP reference tools are not connected in this environment; this system is derived directly from Oussama Jdig's existing brand identity (`</>` dark slate & azure mark), portrait photography, and engineering design-system standards.

---

## 1. Color System (Light & Dark, WCAG AA >= 4.5:1)

All surfaces use tonal layering + `1px` hairline borders rather than blurred glass blobs.

### Neutrals & Surfaces

| Token | Role | Light ("Porcelain & Ink") | Dark ("Obsidian & Graphite") |
| --- | --- | --- | --- |
| `--bg` | Page canvas | `48 20% 98%` (`#FAF9F5`) | `220 25% 5%` (`#090B0F`) |
| `--surface` | Elevated card / header surface | `0 0% 100%` (`#FFFFFF`) | `222 23% 9%` (`#11141B`) |
| `--surface-subtle` | Recessed badge, code chip, hover fill | `45 14% 94%` (`#F3F2EE`) | `222 22% 12%` (`#171B24`) |
| `--text` | Primary headings & body ink | `223 17% 8%` (`#111318`) | `220 33% 97%` (`#F4F6FA`) |
| `--text-muted` | Secondary copy, metadata, captions | `222 11% 36%` (`#525866`) | `218 11% 65%` (`#9CA3AF`) |
| `--border` | Hairline `1px` structural dividers | `240 6% 89%` (`#E4E4E7`) | `222 20% 17%` (`#222733`) |

### Brand Actions & Curated Accents

Each theme-switcher preset guarantees `>= 4.5:1` contrast for white text on `--accent-btn` and readable `--accent` text on both `--bg` and `--surface`.

| Preset | Light `--accent` | Dark `--accent` | Button `--accent-btn` (White text >= 4.5:1) |
| --- | --- | --- | --- |
| **Cobalt (Default)** | `201 96% 32%` (`#0369A1`) | `199 89% 60%` (`#38BDF8`) | `201 96% 32%` (`#0369A1`) |
| **Emerald** | `160 84% 28%` (`#047857`) | `160 67% 52%` (`#34D399`) | `160 84% 28%` (`#047857`) |
| **Indigo** | `239 74% 48%` (`#202AD6`) | `234 89% 74%` (`#818CF8`) | `239 74% 48%` (`#202AD6`) |
| **Copper** | `28 84% 34%` (`#9F4D0D`) | `36 90% 60%` (`#F59E0B`) | `28 84% 34%` (`#9F4D0D`) |
| **Rose** | `343 79% 40%` (`#B81442`) | `347 89% 68%` (`#FB7185`) | `343 79% 40%` (`#B81442`) |

### Semantic Status

| Role | Light | Dark | Usage |
| --- | --- | --- | --- |
| `--status-ok` | `158 84% 32%` | `158 64% 52%` | Availability dot, copy-success confirmation |
| `--status-error` | `0 72% 46%` | `0 84% 68%` | Form validation errors & failure alerts |

---

## 2. Typography

- **Sans (`--font-sans`):** `"Plus Jakarta Sans", ui-sans-serif, system-ui, -apple-system, sans-serif` (loaded asynchronously with `display=swap` so rendering is never blocked).
- **Mono (`--font-mono`):** `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace` (technical indices, coordinates, tech tags, timeline periods, `tabular-nums` metrics).

### Type Scale & Measure

| Token / Level | Size / Line Height | Weight / Tracking | Role |
| --- | --- | --- | --- |
| Hero `H1` | `clamp(2.5rem, 5vw, 4rem)` / `1.05` | `700` / `-0.035em` | Primary identity lockup (`Oussama Jdig`) |
| Page `H1` | `1.875rem` → `2.5rem` / `1.15` | `700` / `-0.025em` | Route headings (`About`, `Skills`, `Projects`, `Timeline`, `Contact`) |
| Section `H2` | `1.125rem` → `1.25rem` / `1.35` | `600` / `-0.015em` | Card titles, project titles, subsections |
| Body Lead | `1.0625rem` (`17px`) / `1.65` | `400` / `0` | Hero summary & section subtitles (`max-w-[65ch]`) |
| Body Base | `1rem` (`16px`) / `1.6` | `400` / `0` | Descriptions, timeline bullets (`60–75ch`) |
| Tech / Meta | `0.75rem` (`12px`) / `1.4` | `500` / `0.06em` | Mono eyebrows (`01 /`), stack pills, dates |

---

## 3. Spacing, Layout & Shape

- **Base Scale:** `4px` / `8px` Tailwind scale (`gap-2`, `gap-3`, `gap-4`, `gap-6`, `gap-8`, `p-6`, `p-8`).
- **Container:** Centered `max-w-6xl` (`1152px`) with `px-4 sm:px-6 lg:px-8` horizontal gutters.
- **Section Rhythm:** `py-12 sm:py-16 lg:py-20` vertical section padding.
- **Border Radius:**
  - Cards & frames: `rounded-2xl` (`16px`) and `rounded-xl` (`12px`)
  - Buttons & inputs: `rounded-lg` (`8px`) or `rounded-xl` (`12px`)
  - Status badges / tech chips: `rounded-md` (`6px`) or `rounded-full`
- **Depth:** Crisp `1px` `--border` lines + restrained hairline elevation (`0 1px 2px rgb(0 0 0 / 0.04)`, `0 10px 30px -15px rgb(0 0 0 / 0.08)` in light mode; tonal contrast + subtle border highlight on hover in dark mode). No glowing neon blurs.

---

## 4. Components & Patterns

- **Buttons (`.btn`):**
  - `.btn-primary`: Solid `--accent-btn` fill, white text, hover brightness shift, clear `focus-visible` 2px offset ring in `--accent`.
  - `.btn-secondary`: `--surface` fill, `1px` `--border`, hover transitions to `--surface-subtle` and subtle border darkening.
  - `.btn-quiet`: Ghost action for secondary links & icon buttons.
- **Navigation (`Navbar`):** Sticky single-row architectural header (`max-w-6xl`), `</>` monogram + brand mark, clean active route pill, curated accent swatch button (replacing rainbow gradient), sound toggle, dark/light toggle, and `Escape`-dismissible mobile menu.
- **Cards (`.arch-card`):** Matte `--surface`, `1px` `--border`, crisp top/corner technical index when appropriate, subtle border-accent transition on hover.
- **Inputs:** Matte `--surface` / `--bg`, `1px` `--border`, explicit `<label>`, `focus-visible` ring in `--accent`, accessible inline error text (`aria-invalid` + `aria-describedby`).
- **Imagery & Icons:** Single icon library (`lucide-react`); responsive WebP portrait (`400w`/`800w`) in a matte architectural frame; `16:10` / `1:1` framed project screenshots with keyboard- & touch-accessible preview modal.
