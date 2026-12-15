---
id: T-011-keep-follows-bookmarks-and-settings-in-the-browser
title: Keep follows, bookmarks and settings in the browser
status: completed
priority: high
spec_ref: specs/v0.1.0.md#reader-state
dependencies:
    - T-007-build-the-home-page-feed-and-nota-threads
    - T-008-build-the-persona-directory-and-profiles
updated_at: "2026-12-15T01:34:57Z"
---

# T-011-keep-follows-bookmarks-and-settings-in-the-browser Keep follows, bookmarks and settings in the browser

## Description

Keep follows, bookmarks, appearance and language in the browser. See specs/v0.1.0.md#reader-state.

## Acceptance

- State is versioned in localStorage and survives corrupt data and blocked storage with a notice
- Follow and bookmark buttons update everywhere on the page and announce the change
- The saved page lists bookmarked Notae and followed Personae
- Appearance (auto, light, dark) applies before first paint; the language switch moves to the same page in the other language

## Verification Notes

- TODO: record verification evidence paths.

## Implementation Notes

- 2026-12-15T01:34:57Z: Versioned localStorage state, saved page, appearance before first paint, language switch
- 2026-12-15T01:34:57Z: verification pass
