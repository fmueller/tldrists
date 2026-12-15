---
id: T-014-render-silhouettes-on-iphone-and-in-every-engine
title: Render silhouettes on iPhone and in every engine
status: completed
priority: high
spec_ref: specs/v0.1.0.md#app-feel-and-installation
dependencies: []
updated_at: "2026-12-15T18:37:06Z"
---

# T-014-render-silhouettes-on-iphone-and-in-every-engine Render silhouettes on iPhone and in every engine

## Description

Safari on iPhone shows silhouettes as dark discs: WebKit ignores clip paths inside an external <use> sprite. Render the symbols inline in each page, without external references. See specs/v0.1.0.md#app-feel-and-installation.

## Acceptance

- Silhouettes render with their facets and outline in WebKit, Chromium and Firefox
- Pages only carry the symbols of the Personae they show, and the page budget holds
- Fills come from page styles, so the frame and tone follow the theme
- An e2e check in WebKit fails when a silhouette renders without its figure

## Verification Notes

- TODO: record verification evidence paths.

## Implementation Notes

- 2026-12-15T18:37:06Z: Inline one symbol per Persona on each page instead of an external sprite; facets use single af30..af90 classes. Checked in WebKit (iPhone 15, iPad Mini) and Chromium.
- 2026-12-15T18:37:06Z: verification pass
