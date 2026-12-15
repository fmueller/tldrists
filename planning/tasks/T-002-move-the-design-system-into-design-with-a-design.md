---
id: T-002-move-the-design-system-into-design-with-a-design
title: Move the design system into design/ with a design check
status: todo
priority: high
spec_ref: specs/v0.1.0.md#design-system
dependencies:
    - T-001-refresh-repository-tooling-and-agent-instructions
updated_at: "2026-12-15T00:51:41Z"
---

# T-002-move-the-design-system-into-design-with-a-design Move the design system into design/ with a design check

## Description

Move the design system from the prototype into design/. See specs/v0.1.0.md#design-system.

## Acceptance

- design/README.md (brand book) and design/tokens.json exist and agree
- website/src/styles/tokens.css is generated from the tokens and checked for staleness
- The design check fails on contrast drift, hard-coded colours, foreign font hosts and changed archived studies
- Skills design-system and design-change exist with symlinks

## Verification Notes

- TODO: record verification evidence paths.

## Implementation Notes
