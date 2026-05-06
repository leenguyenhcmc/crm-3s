# Claude Code handoff — Farmhub token reconciliation

Paste the block below into Claude Code with this repo checked out:
`github.com/Techcoop-vn/bizapp_next`

The prompt is sequenced: each phase is independent, lands as its own PR, and is
low-risk on its own. Execute phases in order. Pause after each one so a human
can review the diff and eyeball one or two screens before moving on.

---

```
You are working in the `bizapp_next` monorepo (Farmhub — TechCoop's internal
Account Manager command center, React Router 7 + Tailwind v4 + shadcn/ui).

Your task: reconcile Farmhub's design tokens with the TechCoop marketing brand
system so the two products feel like siblings. The marketing brand is the
source of truth. Read `CLAUDE.md` at the repo root before starting — it
documents the token conventions you must keep following (never hardcode hex
values, always use `--app-*` variables, etc.).

All token edits happen in:
    apps/farmhub-remix/app/app.css

Unless a phase says otherwise, do NOT touch JSX/TSX — only CSS variable values.

─────────────────────────────────────────────────────────────────
PHASE 1 — Primary teal alignment (trivial, zero visual risk)
─────────────────────────────────────────────────────────────────

Change these values in app.css:
    --app-primary:         #008282  →  #008181
    --app-primary-20:      rgba(0, 130, 130, 0.2)  →  rgba(0, 129, 129, 0.2)
    --app-primary-40:      rgba(0, 130, 130, 0.4)  →  rgba(0, 129, 129, 0.4)
    --app-primary-60:      rgba(0, 130, 130, 0.6)  →  rgba(0, 129, 129, 0.6)
    --app-primary-40-hex:  #99cdcd                  →  (unchanged — already correct tint)

Rationale: one-point drift (0x82 vs 0x81) from marketing brand; imperceptible
but we want a single source of truth. Marketing owns the brand token.

Verify: `pnpm run check` passes. `pnpm run dev` renders with no visual
regression (spot-check login page, sidebar active state, primary button).

Commit message: "chore(tokens): align --app-primary with brand (#008181)"

─────────────────────────────────────────────────────────────────
PHASE 2 — Deprecate one-off brand-adjacent colors
─────────────────────────────────────────────────────────────────

These three tokens are not in the brand system and should be removed:
    --app-teal:       #00c8b3
    --app-teal-dark:  #274754
    --app-coral:      #e76e50
    --app-red-chart:  #ff383c  (keep if it's used for chart-only gradients;
                                otherwise remove and use --app-red)

Step 1: grep the codebase for each:
    rg -l "app-teal|app-teal-dark|app-coral|app-red-chart" apps packages

Step 2: for each usage, replace with the nearest semantic token:
    app-teal        →  app-primary         (charts already use teal)
    app-teal-dark   →  app-neutral-800
    app-coral       →  app-orange          (closest match)
    app-red-chart   →  app-red

Step 3: delete the unused tokens from app.css (both the :root block and the
@theme inline mapping at the top of the file).

Verify: `pnpm run check`, `pnpm run knip` (flags unused tokens), `pnpm run dev`
— spot-check any chart component (`packages/shared-ui/src/bar-chart.tsx`,
`pie-chart.tsx`, `chart.tsx`).

Commit message: "chore(tokens): drop unused brand-adjacent color tokens"

─────────────────────────────────────────────────────────────────
PHASE 3 — Migrate neutrals to Stone (biggest visual change)
─────────────────────────────────────────────────────────────────

⚠ This phase SHOULD produce a small but noticeable warming of the UI. That is
intentional — TechCoop's brand uses Tailwind's Stone palette (orange-tinged
grays) to pair with the teal. Farmhub currently uses cool/neutral grays which
read slightly more generic-SaaS.

Swap these values in app.css:

    --app-background:   #f2f3f7   →   #F5F5F4
    --app-neutral-100:  #f5f5f5   →   #F5F5F4
    --app-neutral-200:  #f1f1f1   →   #E7E5E4
    --app-neutral-300:  #e0e0e0   →   #D6D3D1
    --app-neutral-400:  #d1d1d1   →   #A8A29E
    --app-neutral-500:  #bdbdbd   →   #78716C
    --app-neutral-600:  #606060   →   #57534E
    --app-neutral-700:  #6f6f6f   →   #44403C
    --app-neutral-800:  #3d3d3d   →   #292524
    --app-neutral-900:  #1a1a1a   →   #1C1917
    --app-title:        #9ca3af   →   #A8A29E
    --app-content:      #6b7280   →   #78716C
    --app-table-header: #f1f1f1   →   #E7E5E4

Do NOT introduce new tokens — only change values of existing tokens. Every
callsite using these variables inherits the new warm tones automatically.

Verify carefully:
  1. `pnpm run check` passes.
  2. Start dev server, visit login → dashboard → monthly planning →
     collections → a customer detail page. Confirm table borders, sidebar
     chrome, placeholder text all still read legibly. Look for any hardcoded
     Tailwind `gray-*` or `slate-*` that now clashes — fix them by converting
     to the appropriate `app-neutral-*` token.
  3. Run visual-regression if available.

Commit message: "feat(tokens): migrate neutral scale to Stone (brand-aligned)"

─────────────────────────────────────────────────────────────────
PHASE 4 — Rename semantic colors to status namespace
─────────────────────────────────────────────────────────────────

Goal: flatter, more obvious naming for status colors. Marketing doesn't have
these, so Farmhub's values win; only names change.

Rename (keep old names as aliases for one release so PRs can migrate gradually):

    --app-red          →  add alias --status-danger        (keep app-red too)
    --app-red-light    →  add alias --status-danger-light
    --app-red-extra-light / --app-red-bg  →  alias --status-danger-bg
    --app-orange       →  add alias --status-warning
    --app-orange-light →  alias --status-warning-bg
    --app-orange-text  →  alias --status-warning-text
    --app-green        →  add alias --status-success
    --app-green-light  →  alias --status-success-bg
    --app-blue         →  add alias --status-info
    --app-blue-light / --app-blue-extra-light  →  alias --status-info-bg

Update the @theme inline block at the top of app.css so Tailwind utility
classes (`bg-status-danger`, `text-status-success`, etc.) are generated.

Don't change any callsites in this phase — just add the aliases.

Commit message: "chore(tokens): add --status-* semantic aliases"

─────────────────────────────────────────────────────────────────
PHASE 5 — Formalize typography rule (docs only)
─────────────────────────────────────────────────────────────────

Keep Inter as Farmhub's font (correct for dense product UI). Add a comment
block at the top of app.css documenting the shared rule:

    /* Typography rule (TechCoop design system):
       - Marketing / editorial surfaces → Raleway (display) + Lato (body).
       - Product / operational surfaces → Inter (this app).
       Do NOT mix. Farmhub is a product surface; always Inter. */

Also add `--font-inter` to CLAUDE.md under the Styling section so contributors
know the intent.

No code changes. Commit message: "docs(tokens): document font-stack boundary"

─────────────────────────────────────────────────────────────────
PHASE 6 — Shadow + radius tokens (optional, cosmetic)
─────────────────────────────────────────────────────────────────

If time permits, add these shared tokens to app.css :root:

    --shadow-subtle: 0 2px 10px rgba(0,0,0,0.02);
    --shadow-accent: 0 10px 15px -3px rgba(0,129,129,0.10),
                     0 4px 6px -4px rgba(0,129,129,0.10);
    --shadow-heavy:  0 20px 40px rgba(0,129,129,0.08);

And a multi-step radius scale alongside the existing `--radius`:

    --radius-xs:  0.375rem;  /* 6px   — badges, chips */
    --radius-sm:  0.625rem;  /* 10px  — buttons, inputs  (= current --radius) */
    --radius-md:  0.75rem;   /* 12px  — small cards */
    --radius-lg:  1rem;      /* 16px  — default cards */
    --radius-xl:  1.5rem;    /* 24px  — feature cards */

Map them in @theme inline. Don't migrate callsites — just make them available.

Commit message: "feat(tokens): add shared shadow + radius scale"

─────────────────────────────────────────────────────────────────
DELIVERABLES
─────────────────────────────────────────────────────────────────

- 6 commits on a branch named `brand/token-reconciliation`
- One PR per phase (or one PR with 6 commits if the team prefers)
- Each PR description should include:
    1. What changed (link to the phase in this prompt)
    2. Before/after screenshots of 2-3 affected screens
    3. Confirmation that `pnpm run check` passes

Stop and ask me if:
- You find hardcoded Tailwind grays (`gray-*`, `slate-*`, `zinc-*`) that are
  widespread — I need to know the scope before you refactor.
- A visual regression in Phase 3 looks drastic on any single screen.
- `pnpm run knip` flags many unused tokens — we may want a follow-up cleanup.
```

---

## Optional: include with the handoff

When you paste the prompt, also attach:

- `TOKEN_RECONCILIATION.md` — the full rationale doc
- `colors_and_type.css` — the brand source of truth
- A screenshot of the current Farmhub monthly-planning screen (the one you shared) so Claude Code has a visual baseline
