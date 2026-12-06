# Project memory

## Product intent & audience

- Single-page app (Vite + React + TypeScript) served from `index.html`; includes social-preview metadata (og image, mascots, logo), suggesting a consumer-facing branded site.
- Audience: general web users; no product-specific details confirmed yet.

## Brand personality & voice

- Has brand assets: logo, mascot images, and a photo — implies a friendly, character-driven brand tone (not yet confirmed).

## Visual design & UX direction

- Images referenced from `/images/...` (served from `public/images/`): logo, mascots, photo.

## Decisions, constraints & rationale

- Adopted the standard Vite layout: app entry at `src/main.tsx` (referenced by `index.html`), code moved from project root into `src/`, static assets in `public/images/` — matches what the code already expected and fixes the broken build.
- Redundant image copies in `src/` were removed in favor of `public/` copies.
- Production build and TypeScript type check both pass with no errors.
- Dev server runs automatically in this environment (no manual start needed).

## Open questions & assumptions

- The app's actual purpose, features, and brand identity are unknown — only asset names imply tone.
- Preview rendering has not been user-verified yet; if it looks wrong, entry/layout fixes may need revisiting.