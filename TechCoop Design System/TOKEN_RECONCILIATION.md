# Token Reconciliation — Applied

**Status:** ✅ Most of this proposal has now landed in the source repos (as of Apr 2026). This doc is kept as a changelog of what shipped and what's still outstanding.

## ✅ Applied

### 1. Primary teal — unified to `#008282`
- **Marketing** (`techcoop-website/packages/web/src/styles/global.css`) was migrated from `#008181` → `#008282` to match Farmhub.
- **Direction flipped** from the original proposal (which aligned Farmhub to marketing). Aligning marketing to Farmhub is the right call — Farmhub has the larger codebase and the richer token set, so it's the natural anchor.
- Shadow rgbas updated from `(0,129,129)` → `(0,130,130)` to match the new primary.

### 2. Stone neutrals across both surfaces
Farmhub now uses Stone-derived surface tokens that match marketing's warm neutrals:
| Token | Value |
|---|---|
| `--app-surface` | `#f5f5f4` (= marketing `--color-brand-surface`) |
| `--app-surface-subtle` / `--app-border` | `#e7e5e4` (= marketing `--color-brand-border`) |
| `--app-body` | `#44403c` (= marketing body text) |
| `--app-strong` | `#1c1917` (= marketing heading) |
| `--app-heading` | `#292524` (Stone‑800) |
| `--app-border-strong` / `--app-skeleton` | `#d6d3d1` (Stone‑300) |
| `--app-label` | `#57534e` (Stone‑600) |
| `--color-dim` | `#78716c` (Stone‑500 — for muted body text) |
| `--color-subtle` | `#a8a29e` (Stone‑400 — for placeholders) |

The old cool-gray `--app-neutral-100…900` scale is **deprecated**.

### 3. One-off colors dropped
Removed from Farmhub: `--app-teal` (`#00c8b3`), `--app-teal-dark` (`#274754`), `--app-coral` (`#e76e50`), `--app-red-chart` (`#ff383c`), `--app-yellow-light`, `--app-red-bg`, `--app-cyan-50`, `--app-primary-20/40/60`, `--app-primary-40-hex`.

### 4. Semantic status tokens
Promoted to canonical tokens: `--color-danger`, `--color-warning`, `--color-success`, `--color-info`, each with matching `--status-*-bg`. Two additional status hues added: `--color-status-caution` (`#ca8a04`) and `--color-status-critical` (`#e11d48`).

### 5. Typography — rule formalized
App.css in Farmhub now carries an explicit header comment: Marketing → Raleway + Lato; Product → Inter; do not mix. Farmhub uses Inter for both `--font-sans` and `--font-inter`.

### 6. Radius scale — unified
Farmhub now has the `xs / sm / md / lg / xl` scale (`0.375 / 0.625 / 0.75 / 1 / 1.5rem`), which matches the lower end of marketing's `brand-sm … brand-2xl` range. Marketing retains the larger `brand-xl` (2rem) and `brand-2xl` (2.5rem) for hero surfaces.

### 7. Shadow tokens — shared
Farmhub adopted marketing's `subtle / accent / heavy` shadow set (retuned to `rgba(0,130,130,…)`).

### 8. shadcn component tokens mapped to app palette
`--color-background`, `--color-primary`, `--color-muted`, `--color-destructive`, `--color-ring`, `--color-chart-1…5`, `--color-sidebar-*` etc. now all reference the `--app-*` tokens, so shadcn components automatically reflect the brand.

---

## ⏳ Still outstanding

- **Chart palette.** Currently Farmhub charts reuse semantic status colors (`chart-1 = --app-orange`, etc). Might want a dedicated 5–7 step palette tuned for data-vis that doesn't carry semantic meaning.
- **Motion tokens in Farmhub.** Marketing has `--ease-brand`, `--animate-brand-fast/normal/slow`. Farmhub still uses Tailwind defaults. Low priority.
- **Dark mode.** Neither codebase ships it yet. If/when it lands it needs to be specced in one go across both surfaces.
- **Iconography audit.** Lucide is shared, but ensure stroke widths and sizes are consistent (`lucide-astro` on marketing, `lucide-react` on Farmhub).

---

## Design system file mirror

The following files in this design system have been updated to match the new source-of-truth:

| File | Updated |
|---|---|
| `colors_and_type.css` | Primary `#008181 → #008282`, shadows `(0,129,129) → (0,130,130)`, prose links/borders to `#008282` |
| `ui_kits/farmhub/tokens.css` | Full rewrite — mirrors new `app.css` (Stone surfaces, semantic status, radius/shadow scales, dropped one-offs) |

---

*This doc was originally a forward-looking proposal; kept now as the record of what shipped. For the next reconciliation cycle, start a new doc rather than edit this one in place.*
