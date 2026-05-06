# Farmhub — UI Kit

Internal command center for TechCoop Account Managers. Hi‑fi recreation of the Monthly Planning (Manager) screen, built from `github.com/Techcoop-vn/bizapp_next` → `apps/farmhub-remix/` and the shared `packages/shared-ui/` library.

## What's here

- `index.html` — interactive Monthly Planning view (sidebar + top bar + current‑period stat grid + filterable AM allocation table)
- `tokens.css` — Farmhub‑specific design tokens, imported verbatim from `app.css` in the source repo

## Why separate tokens?

The brand tokens in `../../colors_and_type.css` (marketing site) and the Farmhub tokens (`--app-*`) coexist but are not identical:

| Concept | Marketing brand | Farmhub app |
|---|---|---|
| Primary teal | `#008181` | `#008282` (1 point off — should be reconciled) |
| Background | `#F5F5F4` stone | `#f2f3f7` blue‑gray |
| Neutral family | Stone (warm) | `#f5/f1/e0/d1/bd/60...` (cool‑gray) |
| Type | Raleway + Lato | Inter |
| Radius | 12–40px range | 10px (`--radius: 0.625rem`) |
| Semantic reds | not formalised | `--app-red`, `--app-red-chart`, `--app-red-bg` |

These divergences are real — the app was built without the brand tokens. **Reconciling them is a Design System task** (see root `README.md` caveats). The UI kit honours the source code so the gap is visible.

## Screens covered

- **Monthly Planning · Manager tab** — revenue + max O/S targets vs. allocated vs. AM proposed, plus the area‑grouped AM allocation table with DPD flags and drill‑in eye icons.

Other Farmhub features seen in the repo (not yet mocked): Collections, Sales Order, Customer Details, Activity, Leads, Payment, Individual & BU dashboards, Login. Happy to add on request.

## Components (inline)

Implemented as plain HTML/CSS in `index.html` for portability; boundaries mirror the source components:
- `AppSidebar` — from `app-sidebar.tsx`
- `Header` / page title bar — simplified from `header.tsx`
- `Tabs` — from `shared-ui/tabs.tsx`
- `SearchBar` + `ChipFilter` — from `shared-ui/search-bar.tsx` + `filter.tsx`
- `StatCell` — the CEO Target / Allocated / AM Proposed cells (from `plan-summary.tsx`)
- `WarningBadge` — from `planning/components/warning-badge.tsx`
- `GroupedPlanningTable` — from `planning/components/grouped-planning-table.tsx`
- Floating `switch-user-fab` from `components/switch-user-fab.tsx`

## Fidelity notes

- Colors, spacing, radii taken directly from `apps/farmhub-remix/app/app.css`.
- Inter used as font (per Tailwind config `--font-inter`); loaded via Google Fonts through the brand CSS chain.
- Icons: Lucide, inlined as SVG (matches `lucide-react` usage in the source).
- Data is dummy but structurally matches the real screen (groups, AM rows, DPD warning states, underline cues on edited allocations).
