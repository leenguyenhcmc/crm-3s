# TechCoop Website — UI Kit

Hi‑fi recreation of the TechCoop marketing site (`techcoop.com`). Built from the Astro source in `Techcoop-vn/techcoop-website` → `packages/web/`.

## What's here

- `index.html` — interactive click‑through of the homepage (hero, carousel, feature grid, product marquee, 4‑step process, CTA band, working contact form, footer).
- Components are implemented **inline** in `index.html` as a single, small HTML/CSS/JS file rather than as separate JSX modules, to keep the prototype portable and fast. The component boundaries inside the file mirror the Astro components:
  - `Header` — sticky, scroll‑shadow, blur backdrop
  - `Hero` — tags, headline (gradient accent), lede, metric counters, carousel
  - `HeroCarousel` — 3 cards with perspective rotate/scale transition (1s)
  - `ReliabilitySection` — 3‑card feature grid
  - `ProductMarquee` — 40s linear infinite loop with edge‑fade mask
  - `HowItWorks` — 4 numbered steps
  - `CTABand` — dark band with radial‑gradient glow
  - `ContactForm` — 2‑col grid, working client‑side submit
  - `Footer` — 4 cols on stone‑900 dark

## Behaviors

- Scroll shadow appears on header past 8px.
- Metric counters animate 0→target over 2.6s (quintic ease‑out) when scrolled into view.
- Carousel auto‑advances every 4.5s; dot nav active sync.
- Reveal‑on‑scroll (20px translate‑up + fade) via IntersectionObserver.
- Contact form shows success banner on submit (client‑side only).

## Fidelity notes

- Colors, spacing, radii, shadows all tokenised via `../../colors_and_type.css`.
- Lucide icons used throughout — drawn inline from the Lucide SVG set (matching `lucide:*` refs in source).
- Product SVGs imported from `assets/icons/` (11 available; cassava/chili/lotus/peppercorn/vegetables pending — see root README caveats).
- Real copy pulled from `assets/content.en.json`.
