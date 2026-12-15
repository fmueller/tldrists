---
id: T-004-build-the-astro-website-shell-and-silhouettes
title: Build the Astro website shell and silhouettes
status: completed
priority: high
spec_ref: specs/v0.1.0.md#website-shell
dependencies:
    - T-002-move-the-design-system-into-design-with-a-design
    - T-003-define-the-content-contract-and-migrate-prototype
updated_at: "2026-12-15T01:34:40Z"
---

# T-004-build-the-astro-website-shell-and-silhouettes Build the Astro website shell and silhouettes

## Description

Replace the Hugo site with an Astro site that reads content/ and renders the prototype's shell in English and German: navigation, context rail, settings sheet, fiction label, silhouette sprite and time tones. See specs/v0.1.0.md#website-shell.

## Acceptance

- The Hugo site is removed and `pnpm build` produces a static site with English at the root and German under /de/
- The shell (side navigation, top bar, bottom navigation, rail, settings sheet, skip link) renders on every page in both languages
- Silhouettes come from one build-time sprite and take their tone from the time scale
- Content and references are validated during the build; a broken reference fails it
- No copy names a fixed number of Personae

## Verification Notes

- TODO: record verification evidence paths.

## Implementation Notes

- 2026-12-15T01:34:40Z: Astro shell in en and de, content loading and reference checks, silhouette sprite, time tones
- 2026-12-15T01:34:40Z: verification pass
