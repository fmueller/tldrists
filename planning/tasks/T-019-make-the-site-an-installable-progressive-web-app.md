---
id: T-019-make-the-site-an-installable-progressive-web-app
title: Make the site an installable progressive web app
status: completed
priority: medium
spec_ref: specs/v0.1.0.md#app-feel-and-installation
dependencies:
    - T-014-render-silhouettes-on-iphone-and-in-every-engine
updated_at: "2026-12-15T18:42:14Z"
---

# T-019-make-the-site-an-installable-progressive-web-app Make the site an installable progressive web app

## Description

Make the site installable: manifest, icons, theme colour, standalone display and an offline fallback. See specs/v0.1.0.md#app-feel-and-installation.

## Acceptance

- The manifest and icons validate and every page links them
- A service worker caches assets and visited pages and shows an offline page otherwise
- Installing works in Chromium; iOS gets the home screen icon and status bar colour
- The service worker never serves stale HTML when the network answers

## Verification Notes

- TODO: record verification evidence paths.

## Implementation Notes

- 2026-12-15T18:42:14Z: Manifest from tokens, PNG icons rendered from the brand font (pnpm icons), service worker with network-first pages, cached assets and an offline page per language; e2e checks manifest, icons and offline behaviour.
- 2026-12-15T18:42:14Z: verification pass
