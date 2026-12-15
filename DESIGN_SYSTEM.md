# Visual Design System & Institutional UI Specification (`DESIGN_SYSTEM.md`)

This document defines the visual language for the reusable Portal Kit and its default **Iran Olympiad of Artificial Intelligence (IrOAI)** preset. Every visual token below must be driven by CSS custom properties populated from Payload's `ThemeConfig` global so future sites can restyle completely without touching code.

---

## 1. Design Philosophy: Authoritative Academic Modernism

The portal represents a **national scientific olympiad committee** operating under the Young Scholars Club (Ministry of Education). Its aesthetic sits at the intersection of **Swiss editorial precision**, **top-tier research institutions**, and **modern technical documentation**:

- **Dignified & Modern:** Confidence through proportion, grid alignment, typography, `1px` architectural hairline dividers, and restrained optical depth (layered Liquid Glass chrome and subtle surface separation).
- **High Information Density Without Clutter:** Scientific archives, syllabus matrices, and exam problem tables must feel effortless to scan and read.
- **Disciplined Anti-Patterns:**
  - NO generic "AI hype" tropes (no neon purple/pink hero blobs, no dark-mode glowing orbs, no stock neural-brain hero illustrations).
  - NO consumer-toy pill CTA buttons (`9999px` pills) or heavy dark drop-shadows.
  - Liquid Glass must be **restrained, high-contrast, and structurally bug-free**: rendered only on chrome/overlay surfaces (sticky header via `::before`, dropdown panels, hero utility panel, sticky TOC rail, filter bar, CTA banner), with specular hairline borders, `@supports` opaque fallbacks, and zero `backdrop-filter` directly on ancestors of `position: fixed` drawers/modals.

---

## 2. Official Brand Alignment (`brand/brand.json` & `brand/`)

The English display name is **Iran Olympiad of Artificial Intelligence**. Use **IrOAI** in compact contexts. The seed reads both from `brand/brand.json`. The Persian title lives in the bilingual seed. Use the same name in navigation, the home heading, browser titles and social metadata.

The `extractedLogoColors` entries record the colors in the supplied artwork. Preserve those original files and use the active theme palettes for UI accents.

### A. Finalized Brand Assets & Co-Branding
1. **IrOAI Primary Emblem (`brand/iroai-logo.png`, `brand/iroai-logo-dark.png`, `brand/iroai-logo-square.png`):**
   - Official transparent PNG lockups extracted at high resolution (light mode in deep navy `#0A2D54`; dark mode in warm ivory `#F3F0E6` preserving official green/red ribbons and silver nodes).
   - Use `iroai-logo.png` in light mode and `iroai-logo-dark.png` in dark mode inside the header and footer; wire `favicon.ico` and `iroai-favicon.png` / `iroai-logo-square.png` for browser icons and OpenGraph metadata.
2. **Young Scholars Club Seal (`brand/ysc-logo.svg`, `brand/ysc-logo-dark.svg`, `brand/ysc-logo.png`):**
   - Official vector SVG emblems (light mode with `#000000` linework; dark mode with `#F3F0E6` ivory linework and preserved `#008D36` / `#E20613` fills so it renders crisply directly on dark surfaces without requiring an artificial white box).
   - Display cleanly in the **institutional footer** (primary attribution block) and optionally in a **slim institutional top attribution bar** above the main navbar.

### B. Color system and contrast
Exact values are sourced from `brand/brand.json` and exposed as `--portal-*` CSS variables:

| Token | Light Mode (IrOAI Default) | Dark Mode (IrOAI Default) | Semantic Usage |
| :--- | :--- | :--- | :--- |
| `--portal-bg` | `#FAF9F6` (warm archival paper) | `#0B101B` (deep midnight navy) | Page canvas |
| `--portal-surface` | `#FFFFFF` | `#121929` | Cards, tables, structured panels |
| `--portal-surface-elevated` | `#F3F4F7` | `#182236` | Subtle table headers, code/meta strips, active rows |
| `--portal-border` | `#D9DFEA` | `#243047` | Primary `1px` architectural hairlines |
| `--portal-border-strong` | `#B8C2D4` | `#354563` | Focused inputs, active table dividers, button borders |
| `--portal-fg` | `#0E1525` | `#F3F0E6` (warm ivory) | Primary headings and body ink |
| `--portal-muted` | `#4B566B` | `#9AA6BC` | Metadata, dates, secondary labels, breadcrumbs |
| `--portal-primary` | `#0A2D54` (exact IrOAI navy) | `#F3F0E6` | Primary CTAs, institutional accents |
| `--portal-primary-fg` | `#F6F3EA` | `#0B101B` | Text on primary CTA |
| `--portal-accent` | `#0B7285` (deep Persian teal) | `#18B7C6` (turquoise) | Links, active tab underline, focus ring, interactive highlights |
| `--portal-honor-gold` | `#9A7428` | `#C8A04A` | Gold medal badges, honors highlights |
| `--portal-national-green` / `-red` | `#239F40` / `#DA0000` | `#239F40` / `#DA0000` | Reserve the [flag colors](https://www.mediawiki.org/wiki/File:Flag_of_Iran.svg) for the top rule and small indicators. Keep text and primary actions in the main palette. |

---

## 3. Geometry, Borders & Liquid Glass Elevation

- **Radius Presets (Configurable in `ThemeConfig`, Default = `balanced`):**
  - `sharp`: `0px` / `0px` / `2px` / `2px`
  - `formal`: `2px` / `2px` / `4px` / `4px`
  - `balanced` *(IrOAI default)*: `--portal-radius-xs: 6px`, `--portal-radius-sm: 8px`, `--portal-radius-md: 12px`, `--portal-radius-lg: 16px`
  - `soft`: `8px` / `12px` / `18px` / `24px`
- **Architectural Hairlines & Liquid Glass Surfaces:** Separate cards, panels, and navigation chrome with crisp `1px` borders (`var(--portal-border)`). Use translucent frosted Liquid Glass (`backdrop-filter: blur(16px–22px) saturate(165%)`, inner specular top highlight `inset 0 1px 0 var(--pk-glass-specular)`, and `@supports` fallback) strictly on elevated overlays, sticky header (`::before` layer), dropdown menus, Hero utility card, floating TOC, filter toolbar, and official CTA banners.
- **Motion:** Restrained, functional transitions (`150ms-200ms cubic-bezier(0.2, 0, 0, 1)`) for hover border darkening, accordion expansion, and focus rings. Respect `prefers-reduced-motion`.

---

## 4. Bilingual Typography & Scientific Readability

Self-host all fonts (local `woff2` via `next/font/local` or bundled packages - never depend solely on external CDNs that may be slow or blocked):

- **Persian (`fa`):** `Vazirmatn` (weights `400`, `500`, `600`, `700`) with comfortable line-height (`1.8` for body prose, `1.35` for headings).
- **English (`en`):** `IBM Plex Sans` (or `Inter`) with tight, authoritative heading tracking (`-0.02em`) and `1.65` body line-height.
- **Code, Indices & Technical Metadata:** `JetBrains Mono` (or `IBM Plex Mono`).
- **Tabular Numerals (`font-variant-numeric: tabular-nums`):** Mandatory on dates, problem numbers, edition numbers, metric counters, medal counts, and archive table columns.
- **Prose Measure:** Constrain long-form MDX articles and problem statements to `max-width: 72ch` inside a balanced layout container (`max-width: 1240px`) with optional sticky Table of Contents rail on desktop.
- **Logical CSS Properties Only:** Strictly use CSS logical properties (`margin-inline`, `padding-inline`, `border-inline-start`, `inset-inline-start`, `text-align: start`) throughout the entire portal so `/fa` (RTL) and `/en` (LTR) achieve pixel-perfect mirrored parity with zero layout bugs.

---

## 5. Layout Architecture & Key Component Blueprints

### A. Institutional Header (`headerVariant: "institutional"`)
1. **Top accent rule.** The tricolor has three horizontal bands, each one CSS pixel high. Green sits above pure white and red. Both reading directions and both color schemes retain the order. The single-color variants are two pixels high.
2. **Attribution and announcements.** Show the Young Scholars Club seal and attribution alongside the announcement on a single bar. Use the ivory seal on navy or dark slate. On narrow screens, prioritize the announcement and retain the full attribution in the footer.
3. **Main Navigation Bar (`68px`):**
   - Rendered with a Liquid Glass backdrop layer on `.pk-header::before` (never directly on `.pk-header` so fixed drawers and dropdowns keep exact viewport stacking).
   - Start side: IrOAI emblem (`iroai-logo.png` / `iroai-logo-dark.png`) + formal bilingual title lockup.
   - Center: Concise top-level navigation (5-6 items max) with Liquid Glass dropdown panels (`1px` specular border, `12px` corners).
   - End side: Crisp utility cluster - bordered `FA | EN` segmented toggle + light/dark mode icon button (`8px` corners).
   - Mobile: Clean slide-over drawer with logical RTL/LTR direction and full keyboard focus trap.

### B. Institutional Hero (`HeroBlock` - `institutional-editorial` default)
- The optional hero artwork and metric icons use CMS assets as masks, tinted by the theme accent. The IrOAI seed supplies the coordinate drawing and line icons. Keep the title and supporting copy clear of the drawing and mirror it in RTL.
- Structured two-column architectural grid on desktop (asymmetric `7:5` split) over a subtle optical coordinate micro-grid backdrop, bounded by a crisp bottom `1px` border.
- Content column: tracked institutional eyebrow label, authoritative `H1`, disciplined 2-line lead paragraph, and modern `8px`-radius primary + bordered secondary CTAs.
- Secondary column: a layered **Liquid Glass Official Notice / Key Dates Panel** (`16px` radius, `20px` blur, specular hairline rim) or emblem showcase - giving immediate utility on first paint.

### C. Academic Archives & Tables (`problems`, `resources`, `honors`)
- Clean horizontal filter bar (`1px` bordered inputs/selects for Stage, Edition, Domain, Track, Search) with active filter chips (`--portal-radius-xs`) and clear-all action.
- High-legibility bordered tables with sticky subtle header row (`--portal-surface-elevated`), crisp row hover tint, tabular dates/numbers, and structured institutional tags:
  - Syllabus track tags: crisp `1px` bordered rectangular badges (`--portal-radius-xs`) distinguishing `Theory`, `Practice`, and `Both`.
  - Medal tags: restrained gold/silver/bronze/honorable indicators with subtle start accent rule rather than garish solid fills.
- Problem detail page:
  - Top **Breadcrumb Trail** (`Home / Problem Archive / Stage 2 / Edition 1 / Problem 3`).
  - Compact **`TaskMetaBar`** (Stage, Edition, Date, Domain, Format, Dataset/Notebook download links).
  - Clean Raasta MDX body (KaTeX equations + code blocks + collapsible `<Hint>` / `<Solution>` boxes with `border-inline-start: 3px solid var(--portal-accent)`).
  - Bottom **Previous / Next Problem** bordered navigation bar.

### D. Formal Institutional Footer (`footerVariant: "institutional-multi"`)
- High-dignity dark-slate surface (or distinct bordered light surface) anchored by:
  - Co-branded lockup: IrOAI emblem + Young Scholars Club SVG seal + formal organizational statement.
  - 3 structured link columns (About & Governance, Education & Archive, News & Secretariat).
  - Bottom legal/copyright bar with official contact email, domain, and last-updated/license notice.

### E. Shared Raasta MDX Components Styling
All allowlisted MDX components (`Callout`, `Hint`, `Solution`, `ProblemCard`, `DownloadBox`, `PdfViewer`, `SyllabusMatrix`, `TaskMetaBar`, `Accordion`, `Tabs`, `Badge`) must consume `--portal-*` variables and `--portal-radius-*` tokens exclusively so they look visually identical and equally crisp inside both **Raasta Live Preview** and the **public portal**.
