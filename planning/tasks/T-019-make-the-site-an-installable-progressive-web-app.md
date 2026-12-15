---
id: T-019-make-the-site-an-installable-progressive-web-app
title: Make the site an installable progressive web app
status: todo
priority: medium
spec_ref: specs/v0.1.0.md#app-feel-and-installation
dependencies:
    - T-014-render-silhouettes-on-iphone-and-in-every-engine
updated_at: "2026-12-15T18:23:12Z"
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
