---
id: T-020-make-page-changes-fast-on-tablets-and-phones
title: Make page changes fast on tablets and phones
status: completed
priority: high
spec_ref: specs/v0.1.0.md#app-feel-and-installation
dependencies:
    - T-018-animate-page-changes-with-view-transitions
updated_at: "2026-12-22T01:54:48Z"
---

# T-020-make-page-changes-fast-on-tablets-and-phones Make page changes fast on tablets and phones

## Description

Page changes and animations stutter on an iPad (Felix, 2026-12-22). Every page rebuilds up to 8,500 silhouette polygons, and the page transition captures the full height of the main column. See specs/v0.1.0.md#app-feel-and-installation.

## Acceptance

- Silhouettes are images drawn before the build and look the same as before in both themes
- Silhouettes follow the system setting, the appearance switch and a scheme forced by the host
- A page change animates only the visible part of the page
- Page changes in WebKit at iPad size show the first content sooner and drop fewer frames than before

## Verification Notes

- TODO: record verification evidence paths.

## Implementation Notes

- 2026-12-22T01:54:48Z: Silhouettes are WebP sheets drawn by pnpm avatars; only the root snapshot cross-fades, in 160 ms. WebKit at iPad size, medians of 7, feed: first content 433 to 67 ms, transition finished 1065 to 431 ms, frames in the first second 3 to 33.
- 2026-12-22T01:54:48Z: verification pass
