---
id: T-015-fix-the-phone-and-tablet-layout
title: Fix the phone and tablet layout
status: completed
priority: high
spec_ref: specs/v0.1.0.md#app-feel-and-installation
dependencies: []
updated_at: "2026-12-15T18:37:06Z"
---

# T-015-fix-the-phone-and-tablet-layout Fix the phone and tablet layout

## Description

Boxes, text and controls run past their containers on phones and tablets, for example Contempla's text over its box. Fix the layout mobile first. See specs/v0.1.0.md#app-feel-and-installation.

## Acceptance

- No page scrolls sideways at 360, 390, 768 and 1024 px, portrait and landscape
- Long words and names wrap inside their boxes in English and German
- Contempla's text and controls stay inside the stage at every width
- The bottom navigation stays opaque above the content in WebKit

## Verification Notes

- TODO: record verification evidence paths.

## Implementation Notes

- 2026-12-15T18:37:06Z: Contempla pads its edges with the safe area and clamps its stage type; thread avatars fit their phone column. layout.spec checks every element stays in its box on phone and tablet in Chromium and WebKit.
- 2026-12-15T18:37:06Z: verification pass
