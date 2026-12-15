---
id: T-007-build-the-home-page-feed-and-nota-threads
title: Build the home page, feed and Nota threads
status: completed
priority: high
spec_ref: specs/v0.1.0.md#feed-and-threads
dependencies:
    - T-004-build-the-astro-website-shell-and-silhouettes
updated_at: "2026-12-15T01:34:57Z"
---

# T-007-build-the-home-page-feed-and-nota-threads Build the home page, feed and Nota threads

## Description

Port the prototype's home page, feed and Nota permalinks to Astro in both languages. See specs/v0.1.0.md#feed-and-threads.

## Acceptance

- The home page shows the editorial picks from content/featured.yaml
- The feed filters by Persona, theme and followed Personae, keeps filters in the URL and shows how many Notae match
- Every Nota has a permalink with ancestors, replies, quotes and reposts; reply and repost icons link there
- Copy citation puts the text, a fiction label and the permalink on the clipboard
- Timestamps render as dates without JavaScript and as relative times with it

## Verification Notes

- TODO: record verification evidence paths.

## Implementation Notes

- 2026-12-15T01:34:57Z: Home picks, feed with URL filters, threads, citations
- 2026-12-15T01:34:57Z: verification pass
