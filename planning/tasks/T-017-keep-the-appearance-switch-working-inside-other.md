---
id: T-017-keep-the-appearance-switch-working-inside-other
title: Keep the appearance switch working inside other hosts
status: completed
priority: medium
spec_ref: specs/v0.1.0.md#app-feel-and-installation
dependencies: []
updated_at: "2026-12-15T18:37:07Z"
---

# T-017-keep-the-appearance-switch-working-inside-other Keep the appearance switch working inside other hosts

## Description

Inside the claude.ai viewer the appearance switch does nothing in a dark viewer, because the host sets data-theme on the page itself. Use an attribute of our own. See specs/v0.1.0.md#app-feel-and-installation.

## Acceptance

- Light, dark and auto apply in a dark and a light host viewer
- The choice applies before first paint and persists

## Verification Notes

- TODO: record verification evidence paths.

## Implementation Notes

- 2026-12-15T18:37:07Z: The switch sets data-appearance and forces color-scheme with !important; verified in the claude.ai viewer, which sets data-theme and an inline color-scheme.
- 2026-12-15T18:37:07Z: verification pass
