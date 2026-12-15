---
id: T-018-animate-page-changes-with-view-transitions
title: Animate page changes with view transitions
status: completed
priority: medium
spec_ref: specs/v0.1.0.md#app-feel-and-installation
dependencies:
    - T-015-fix-the-phone-and-tablet-layout
updated_at: "2026-12-15T18:42:14Z"
---

# T-018-animate-page-changes-with-view-transitions Animate page changes with view transitions

## Description

Page changes cut hard. Add cross-document view transitions so the site feels like an app. See specs/v0.1.0.md#app-feel-and-installation.

## Acceptance

- Navigations cross-fade; the main column slides gently, chrome stays put
- Reduced motion turns the animation off
- Browsers without view transitions navigate as before

## Verification Notes

- TODO: record verification evidence paths.

## Implementation Notes

- 2026-12-15T18:42:14Z: Cross-document view transitions keep navigation, top bar and rail in place and fade the main column; older browsers keep the load fade; reduced motion turns both off.
- 2026-12-15T18:42:14Z: verification pass
