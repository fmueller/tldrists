---
id: T-016-open-contempla-on-the-newest-nota
title: Open Contempla on the newest Nota
status: completed
priority: medium
spec_ref: specs/v0.1.0.md#app-feel-and-installation
dependencies: []
updated_at: "2026-12-15T18:37:06Z"
---

# T-016-open-contempla-on-the-newest-nota Open Contempla on the newest Nota

## Description

Contempla opened on the newest Nota but called it the last one (41 of 41), which reads like a bug. Order the sequence newest first. See specs/v0.1.0.md#app-feel-and-installation.

## Acceptance

- /contempla/ shows the newest Nota as 1 of N
- Next moves to older Notae; the position matches the order

## Verification Notes

- TODO: record verification evidence paths.

## Implementation Notes

- 2026-12-15T18:37:06Z: contemplaSequence sorts newest first like the feed; /contempla/ opens on 1 / N.
- 2026-12-15T18:37:06Z: verification pass
