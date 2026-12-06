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

Each theme-switcher preset guarantees `>= 4.5:1` contrast for white text on `--accent-btn` (resting and hover states) and readable `--accent` text on `--bg`, `--surface`, and `--surface-subtle`.

| Preset | Light `--accent` | Dark `--accent` | Button `--accent-btn` (White text >= 4.5:1) |
| --- | --- | --- | --- |
| **Cobalt (Default)** | `201 96% 32%` (`#0369A1`) | `199 89% 60%` (`#38BDF8`) | `201 96% 32%` (`#0369A1`) |
| **Emerald** | `160 84% 25%` (`#0A7550`) | `160 67% 52%` (`#34D399`) | `160 84% 25%` (`#0A7550`) |
| **Indigo** | `239 74% 48%` (`#202AD6`) | `234 89% 74%` (`#818CF8`) | `239 74% 48%` (`#202AD6`) |
| **Copper** | `28 84% 34%` (`#9F4D0D`) | `36 90% 60%` (`#F59E0B`) | `28 84% 34%` (`#9F4D0D`) |
| **Rose** | `343 79% 40%` (`#B81442`) | `347 89% 68%` (`#FB7185`) | `343 79% 40%` (`#B81442`) |

### Semantic Status

| Role | Light | Dark | Usage |
| --- | --- | --- | --- |
| `--status-ok` | `158 84% 25%` | `158 64% 52%` | Availability dot, copy-success icon & border |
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
| Featured `H2` | `1.25rem` → `1.5rem` / `1.25` | `700` / `-0.025em` | Featured project title (`SyndicFlow`) |
| Section `H2` | `1.125rem` → `1.25rem` / `1.35` | `600` / `-0.015em` | Standard card titles, project titles, subsections |
| Hero Role `H2` | `0.875rem` → `1rem` / `1.4` | `500` / `0.06em` | Mono uppercase role subtitle under Hero `H1` |
| Body Lead | `1.0625rem` (`17px`) / `1.65` | `400` / `0` | Hero summary & section subtitles (`max-w-[65ch]`) |
| Body Base | `1rem` (`16px`) / `1.6` | `400` / `0` | Primary narrative prose (`60–75ch`) |
| Body Small | `0.875rem` (`14px`) / `1.6` | `400` / `0` | Compact card descriptions, timeline bullets, footer summary |
| Tech / Meta | `0.75rem` (`12px`) / `1.4` | `500` / `0.06em` | Mono eyebrows (`01 /`), stack chips, dates, micro-labels |

---

## 3. Spacing, Layout & Shape

- **Base Scale:** `4px` / `8px` Tailwind scale (`gap-2`, `gap-3`, `gap-4`, `gap-6`, `gap-8`, `p-6`, `p-8`).
- **Container:** Centered `max-w-6xl` (`1152px`) with `px-4 sm:px-6 lg:px-8` horizontal gutters.
- **Section Rhythm:** `py-12 sm:py-16 lg:py-20` vertical section padding.
- **Border Radius:**
  - Cards & frames: `rounded-2xl` (`16px`) and `rounded-xl` (`12px`)
  - Buttons, inputs & brand monogram badge: `rounded-xl` (`12px`) or `rounded-lg` (`8px`)
  - Status badges / tech chips: `rounded-md` (`6px`) or `rounded-full`
- **Depth & Overlays:**
  - Crisp `1px` `--border` lines with restrained light-mode hairline elevation (`0 1px 2px rgb(15 23 42 / 0.04)` resting; `0 10px 30px -15px rgb(0 0 0 / 0.08)` on card hover). Dark mode relies on tonal surface contrast + hover border highlight (`0 12px 30px -16px rgb(0 0 0 / 0.65)`).
  - **Intentional Overlay Elevations:** Sticky `Navbar` (`backdrop-blur-md` over `bg / 0.85`), floating `ScrollToTop` (`shadow-md`), and project preview lightbox modal (`bg-black/70 backdrop-blur-sm` backdrop + `shadow-2xl` dialog panel).
  - **Background Grid (`.arch-grid-bg`):** Fixed `48px × 48px` hairline grid masked vertically at the top `540px` of the viewport (`pointer-events-none`).

---

## 4. Components & Patterns

- **Buttons (`.btn`):**
  - `.btn-primary`: Solid `--accent-btn` fill, white text, `brightness(0.92)` on hover (preserving `>= 4.5:1` contrast), `:focus-visible` 2px offset ring in `--accent`.
  - `.btn-secondary`: `--surface` fill, `1px` `--border`, hover transitions to `--surface-subtle` and subtle accent border.
  - `.btn-quiet`: Transparent background with `--text-muted` ink, transitioning to `--surface-subtle` + `--text` on hover.
  - `.btn-icon`: `36px × 36px` (`h-9 w-9`) square `rounded-lg` utility control (`--surface`, `1px` `--border`).
  - `.btn:disabled`: `opacity-60`, `cursor-not-allowed`, hover filter suppressed.
- **Navigation (`Navbar` & `Footer`):** Sticky single-row architectural header (`max-w-6xl`), `rounded-lg` `</>` monogram + brand mark, active route pill, curated accent swatch button, sound toggle, dark/light toggle, and `Escape`-dismissible mobile menu (unmounted when closed). Footer uses matching `rounded-lg` `</>` monogram, internal navigation links, and `rel="me noreferrer"` external links.
- **Cards (`.arch-card` / `.arch-card-hover`):** Matte `--surface`, `1px` `--border`, crisp top/corner technical index, subtle accent border & elevation on hover.
- **Inputs (`.arch-input`):** Matte `--bg`, `1px` `--border`, explicit `<label>`, forced-colors-safe `outline: 2px solid transparent` + `3px` `--accent` focus ring (`0.35` opacity), semantic `--status-error` inline error text (`aria-invalid` + `aria-describedby`).
- **Imagery, Icons & Interactive Utilities:**
  - Single icon library (`lucide-react`); responsive WebP portrait (`400w`/`800w`) in a matte architectural frame.
  - Project screenshots: `1:1` featured split frame (`SyndicFlow`) and `16:9` browser-chrome cards (`Chambre Artisana`, `UniPortal`) paired with an accessible `role="dialog"` lightbox modal (`Tab`/`Shift+Tab` focus trap, `Escape` close, `inert` background, trigger focus restoration).
  - **Auxiliary UI:** `CustomCursor` (refined `--accent` ring + dot enabled only on `(min-width: 768px) and (pointer: fine)` when reduced motion is off), `ScrollToTop` (`window.scrollY > 500`, respects reduced motion), and `LoadingScreen` (`</>` suspense fallback for lazy routes).
