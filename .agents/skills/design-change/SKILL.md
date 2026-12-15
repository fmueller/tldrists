---
name: design-change
description: Use when changing the TLDRists design system itself (a colour, type, spacing or other token, a rule in the brand book, a new or changed component, a new font file) or adding a record to the design archive. Not for building UI with the existing design; use design-system for that.
---

# Changing the design system

`design/` is the source of truth (docs/adr/0005). There is no other copy to keep in sync.

## Before you change anything

- Design changes need Felix's approval: new or changed colours, fonts, sizes, components, and anything readers see differently. Show him a preview (a screenshot or a small HTML page), not a description. Wording fixes in the brand book need no approval.
- Never edit `design/archive/`. It records how the design was found and is frozen by `manifest.json`; the design check fails when a file changes. Record new decisions in the brand book.
- To add a record (a new study or prototype), copy the file into `design/archive/` and run `pnpm --dir website design archive <file> "<what it is>"`.

## Steps

1. Change `design/tokens.json` and `design/README.md` in the same commit. Every custom property the brand book names in backticks must exist, and every ratio in the contrast tables must match the tokens; `pnpm --dir website design check` names the line that is off.
2. For a colour change, recompute the contrast tables: a pair in "Allowed text pairings" needs 4.5:1 in both themes. If a pair no longer passes, move it to "Forbidden for text" or choose another colour; never lower the bar.
3. Run `pnpm --dir website tokens`, then `mise run check` and `mise run check:e2e` (axe in light and dark).
4. A font change replaces files in `website/src/assets/fonts/` (with their licence) and the faces in `website/src/styles/fonts.css`; keep Overpass's metric overrides.
5. A change of principle (a new family, a new theme, a new accent colour) also gets an ADR.
6. Commit as Felix: `feat(design): …` for a change readers see, `docs(design): …` for the brand book alone. Note reader-visible changes in `CHANGELOG.md`.
