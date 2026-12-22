---
name: design-system
description: Use when building or changing any page, component or style on the TLDRists website. Covers the brand book, tokens, allowed colour pairs, the three type families, silhouettes, dark mode, accessibility and the design check.
---

# Building UI with the design system

## Sources

Everything is in `design/`, the source of truth (docs/adr/0005).

- **Brand book:** `design/README.md`: idea, principles, colour jobs, allowed and forbidden text pairs, typography, layout, components, silhouettes, special experiences, motion, accessibility. Read it before any UI work.
- **Tokens:** `design/tokens.json`. `pnpm --dir website tokens` writes `website/src/styles/tokens.css`; never edit that file by hand. A unit test fails when it is stale.
- **Archive:** `design/archive/` holds the prototype and studies the design came from. Read them for intent; when they disagree with the brand book, the brand book wins. Never edit them.
- **Changing the design itself** (a token, a rule, a new component): use the `design-change` skill instead.

## Rules

1. Colours, fonts, spacing, radii, durations and layout sizes come from custom properties (`var(--color-primary)`, `var(--font-reading)`, `var(--space-4)`). The design check fails on colour literals, font families other than the three tokens, and shadows other than `--color-shadow`.
2. Text colour pairs only from "Allowed text pairings" in the brand book. Olive text is `--color-olive-text`; muted metadata on a hovered row switches to `--color-text-secondary`.
3. Petrol (`--color-primary`) is the only interactive colour. Burgundy marks fiction and editorial emphasis, never interaction. Olive groups circles.
4. Type: Playfair Display (`--font-brand`) for the wordmark, page titles and profile names; Literata (`--font-reading`) for anything read for its content; Overpass (`--font-ui`) for everything else.
5. Silhouettes come from `Avatar.astro`, which shows an image drawn by `pnpm avatars`. After changing `src/domain/silhouette.ts`, the avatar or time tokens or a Persona's silhouette, restart `pnpm dev` or run `pnpm avatars`. Avatars from 60 px up carry the frame.
6. Both themes: every colour is a `light-dark()` token; check every new screen in light and dark.
7. Accessibility: real links and buttons, visible focus, labels on every control, targets of at least 24 px (44 px for primary controls), colour never alone. Decorative avatars inside a link next to the name get `aria-hidden` on the link.
8. Pages work without JavaScript where they can; scripts enhance.
9. No third-party fonts, icons or scripts.

## Checking

- `pnpm --dir website design check` (also a unit test and a pre-commit hook).
- `mise run check:e2e` scans every page type with axe in light and dark. Add new page types to the list in `website/tests/e2e/accessibility.spec.ts`.
- Look at the page at 390, 768 and 1280 px before you finish.
