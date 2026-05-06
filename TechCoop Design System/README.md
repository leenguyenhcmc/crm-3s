# TechCoop Design System

Design system for **TechCoop** — an agricultural commodity sourcing platform operating across Southeast Asia (HQ Singapore, core ops in Vietnam). TechCoop validates producers, manages delivery execution, and aligns liquidity so buyers of crops like cashew, mango, coffee, coconut, durian, pepper, cinnamon, etc. get shipments on time and to spec.

> "Secured Supply. Zero Surprises."

## Products in scope

The primary surface is the **marketing website** (techcoop.com) — a multi‑locale (EN / JA) Astro 5 static site with a long scrolling homepage and a news section. A companion **brochure** package generates print/digital sales collateral from the same `content.json`.

This design system covers the **website** surface. Internal tools (bizapp, farmlink, farmnet, cova‑scm, anchor‑app, etc.) live in separate repos and would each need their own product‑specific kit.

## Sources

- **Code:** `github.com/Techcoop-vn/techcoop-website` → `packages/web/` (Astro + Tailwind v4 + Lucide icons)
  - Tokens: `packages/web/src/styles/global.css`
  - Content: `packages/web/src/data/content.{en,ja}.json` (mirrored here in `assets/content.en.json`)
  - Components: `packages/web/src/components/*.astro`
  - Icons: `packages/web/src/icons/*.svg` (product crops, mirrored to `assets/icons/`)
  - Fonts: `packages/web/public/fonts/*.woff2` (Lato + Raleway — binary, **not mirrored**; using Google Fonts CDN as substitute — see Caveats)
- **Brochure:** `packages/brochure/` (Vite‑driven PDF generator, reads same content.json)

## Content fundamentals

**Voice.** Confident, operational, low‑hype. The product speaks from experience, not ambition. Sentences are short, cut, and declarative.

**Tone examples** (verbatim from `content.en.json`):
- "We validate producers, manage execution, and align liquidity so your shipments always arrive on time and to specification."
- "Reliable By Design."
- "One Contact. No Surprises."
- "Every supplier assessed before any contract is signed."
- "Per-order quality checks and delivery scoring."
- "One clear fee structure. No hidden margins mid-season."

**Person.** "We" (TechCoop) + "you / your" (the buyer). Never "I." Never "us" in marketing copy — it's always addressed outward.

**Casing.**
- Titles + subtitles: Title Case (e.g. "Validated Supplier Network", "Liquidity Management")
- Eyebrow tags: UPPERCASE WIDE TRACKING ("WHAT YOU GET", "HOW IT WORKS", "THE TECHNOLOGY")
- Body: sentence case
- Acronyms kept as‑is: OTIF, ESG, CO2e

**Punctuation.** Single sentences preferred over clauses. Periods, not semicolons. No Oxford comma preference detected — inconsistent in source. No exclamation marks. No em‑dashes for emphasis (uses period break instead).

**Numbers.** Always with qualifiers: `60+`, `18+`, `1000+`, `15,000+`, `-30%`, `250k`. `USD` prefix for amounts. Metric label CAPS tracking wide.

**Emoji.** **Never.** The only non‑text glyphs are icons (Lucide, described below) and the brand logo.

**Vibe.** B2B trade desk, not consumer SaaS. Think: a shipping company's ops dashboard dressed in quiet confidence. No exclaim, no whimsy, no "let's go" energy.

## Visual foundations

**Color philosophy.** A single brand teal (`#008181`) anchors the system, with a darker "deep" variant (`#033a3a`) used as a dominant dark surface (hero, footer, mobile primary tiles), and a brighter cyan‑accent (`#2dd4bf`) for dots, highlights, and animated particles. Neutrals come from the Stone palette (`#1C1917`, `#44403C`, `#E7E5E4`, `#F5F5F4`) — warm grays, not cool blue‑grays. No pure black.

**Typography.** Two families:
- **Raleway** (display, 600/700) — headings, metric counters, section titles, logo wordmark. Slightly geometric, tight tracking.
- **Lato** (body, 400/700) — paragraph, nav, button labels, eyebrows. Humanist, readable.
Headings use `letter-spacing: -0.02em` tight tracking and `leading-[1.1]`. Body uses ~1.6 line‑height.

**Spacing.** Max content width `max-w-7xl` (1280px). Horizontal padding `px-4 sm:px-6 lg:px-8` (stepped 16/24/32). Vertical section rhythm typically `py-8 md:py-10`. Grid gaps `gap-6 md:gap-8` or `gap-12 lg:gap-20 xl:gap-32` for hero splits.

**Backgrounds.** Predominantly solid surface (`#F5F5F4`) or brand‑deep (`#033a3a`). Three motifs add depth without noise:
1. **Radial gradient glows** — layered `radial-gradient(ellipse … , color-mix(in srgb, var(--color-brand-accent) 20%, transparent), transparent 70%)` — used in hero and behind carousel cards. No harsh stops.
2. **Dot pattern** (`bg-pattern-dots`) — 1px teal dots on 32px grid, opacity 0.03, for subtle section texture.
3. **Linear‑fade masks** (`mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent)`) — edges of marquee rows fade out.
No full‑bleed photography on the home page; photos appear as team portraits (`.webp`, circle‑cropped) and case study thumbnails.

**Animation.** Functional, never decorative‑heavy.
- Easing token `--ease-brand: cubic-bezier(0.4, 0, 0.2, 1)` (Material standard) on every transition.
- Durations: `fast 300ms / normal 500ms / slow 700ms`.
- Entry: fade + 20px translate‑up (`reveal-up`), staggered 75–500ms delays.
- Hero choreography: tags → title → subtitle → CTA → metrics, each 150ms apart.
- Counter tick: 3s ease‑out quintic ramp, ends on a `counter-pop` scale bump + accent color flash.
- Marquee rows: `30s/60s/150s linear infinite` depending on breakpoint.
- Carousel: 1s cubic‑bezier card swap with Y+scale+rotateX (20deg) perspective.
- Particles (hero): SVG `animateMotion` along bezier paths, 10–15s.
- No bounces. No spring. No shake.

**Hover states.** Teal → darker teal (`#008181` → `#006B6B`). On dark backgrounds, accent underline scales from 0 → 100% origin‑left. On icons, `group-hover:scale-110`. Marquee items hover: `bg-white/5` → `bg-white/10`, border becomes `brand-accent/30`.

**Press / active.** `active:scale-95`. Focus ring: `focus:ring-2 focus:ring-offset-2` in brand teal.

**Borders.** Light rule color `#E7E5E4`. On dark surfaces `border-white/10` or `border-white/20`. Dashed used only on decorative rings in the "Assurance Engine" diagram.

**Shadows (3 tokens).**
- Subtle `0 2px 10px rgba(0,0,0,0.02)` — buttons, light chips
- Accent `0 10px 15px -3px rgba(0,129,129,.10), 0 4px 6px -4px rgba(0,129,129,.10)` — header when scrolled, active cards
- Heavy `0 20px 40px rgba(0,129,129,.08)` — hero carousel cards, primary CTA on dark

**Protection gradients vs capsules.** Tags/chips are **capsules** (`rounded-full`, `px-4 py-1.5`, semi‑transparent `bg-white/10` + backdrop‑blur on dark). Marquee edges use linear‑fade **protection masks**, not solid capsules.

**Blur / transparency.** Used sparingly. `backdrop-blur-md` on scrolled header only (repo calls out performance risk — see `CLAUDE.md` in source). Large ambient blurs use `radial-gradient` not `filter: blur()` for perf.

**Corner radii.** Tokenised: `sm 12 / base 16 / lg 24 / xl 32 / 2xl 40px`. Chips are `rounded-full`. Dots and icon tiles are `rounded-2xl` (16px) or circle.

**Cards.** White background, no inner border, shadow `shadow-xl shadow-black/[0.06]`, `rounded-brand-2xl` (40px). On dark sections: `bg-brand-primary-deep/80` + thin accent border (`border-emerald-200/50`, `border-blue-200/50`, etc.), inner pad `p-10`.

**Imagery.** Warm, editorial. Team photos are portrait `.webp`, shot against neutral backgrounds. Case study photos are documentary — farmers, bananas, rice — no grain overlay, no filter. Investor + bank logos are square `.jpeg`/`.webp` on white.

## Iconography

- **Primary icon library:** **[Lucide](https://lucide.dev)** (`@lucide/astro`). Stroke weight 2, round caps, 16–40px sizes. Referenced with `lucide:search-check`, `lucide:activity`, `lucide:wallet`, etc. Used for all functional UI iconography (nav, feature tiles, metric markers, form fields, social links).
- **Brand / product icons:** Custom SVGs for the 16 agricultural products (cashew, mango, durian, coffee, coconut, cassava, dragon‑fruit, pineapple, passion‑fruit, fish, vegetables, lotus, chili, peppercorn, banana, cinnamon) — **illustrative single‑tone** SVGs, 24px, use `currentColor` so they inherit brand teal/accent. Mirrored in `assets/icons/`. *(Note: 5 of 16 — cassava, chili, lotus, peppercorn, vegetables — were skipped by the import tool as binary/oversized; re-import needed for those.)*
- **Logo:** Custom SVG, viewBox 400×400, single‑color (`fill="currentColor"`). Represents a stylised farm/growth motif. Stored at `assets/logo.svg`.
- **Emoji:** **Never used.**
- **Unicode as icon:** Not used. All iconography is SVG.
- **Flags / country codes:** Text labels only (e.g. `SG`, `VN/US`, `NL`, `JP`) — no flag glyphs.

Use Lucide via CDN in standalone HTML prototypes: `https://unpkg.com/lucide@latest` or copy individual SVGs from `https://lucide.dev/icons/`.

| Surface | Tokens & fonts |
|---|---|
| Marketing (`ui_kits/website/`) | `colors_and_type.css` — brand teal, Stone neutrals, Raleway + Lato |
| Farmhub (`ui_kits/farmhub/`) | `tokens.css` — app `--app-*` + Stone surfaces + semantic status + radius/shadow scales, Inter |

Primary teal is now **unified to `#008282`** across both surfaces (previous `#008181` in marketing was retired). See `TOKEN_RECONCILIATION.md` for the full applied changelog.

```
README.md                      ← this file
SKILL.md                       ← agent skill frontmatter
TOKEN_RECONCILIATION.md        ← marketing ↔ farmhub alignment proposal
colors_and_type.css            ← CSS tokens + semantic element styles
assets/
  logo.svg                     ← brand mark (currentColor)
  content.en.json              ← real marketing copy, full site
  icons/*.svg                  ← 11/16 product illustrations (Lucide CDN for UI icons)
preview/                       ← Design System tab cards
  colors-*.html, type-*.html, spacing-*.html, components-*.html, brand-*.html
ui_kits/
  website/                     ← marketing site recreation
    index.html, README.md
  farmhub/                     ← internal AM command center (bizapp_next)
    index.html, tokens.css, README.md
```

## Caveats

- **Fonts.** Lato + Raleway sourced from **Google Fonts CDN** (identical families to the self-hosted `.woff2` in the repo).
- **Product icons.** 11 of 16 imported; 5 (cassava, chili, lotus, peppercorn, vegetables) were filtered out by the bulk importer. Lucide fallback works fine visually; ask user to drop the missing ones into `assets/icons/` if needed.
- **Screenshots of the live site** were not used — this system is built from the Astro source, which is the source of truth.
- **Internal product UIs** (bizapp, farmlink, farmnet, cova‑scm, anchor‑app etc.) are not covered. A separate UI kit per product would be needed.
