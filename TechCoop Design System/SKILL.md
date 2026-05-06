---
name: techcoop-design
description: Use this skill to generate well-branded interfaces and assets for TechCoop, either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the README.md file within this skill, and explore the other available files.

Key files:
- `README.md` — company context, voice/tone, visual foundations, iconography, caveats
- `colors_and_type.css` — CSS variables (brand colors, Stone neutrals, Lato + Raleway, radii, shadows, motion)
- `assets/logo.svg` — brand mark (uses `currentColor`)
- `assets/icons/*.svg` — product crop illustrations
- `assets/content.en.json` — real marketing copy
- `preview/*.html` — cards covering colors, type, spacing, components, brand
- `ui_kits/website/index.html` — interactive hi‑fi recreation of the marketing site, plus component README

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. Link `colors_and_type.css` or inline the tokens. Use Lucide icons (2px stroke) for UI, and the product SVGs for crop iconography. Never use emoji. Headings in Raleway 700 tight‑tracked; body in Lato; warm Stone neutrals, not cool gray.

If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand. Source of truth is `github.com/Techcoop-vn/techcoop-website` → `packages/web/`.

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.
