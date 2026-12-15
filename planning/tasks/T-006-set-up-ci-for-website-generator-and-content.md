---
id: T-006-set-up-ci-for-website-generator-and-content
title: Set up CI for website, generator and content
status: completed
priority: medium
spec_ref: specs/v0.1.0.md#continuous-integration
dependencies:
    - T-004-build-the-astro-website-shell-and-silhouettes
    - T-005-update-the-generator-for-model-agnostic-generation
updated_at: "2026-12-15T01:35:21Z"
---

# T-006-set-up-ci-for-website-generator-and-content Set up CI for website, generator and content

## Description

Set up CI for website, generator and content. See specs/v0.1.0.md#continuous-integration.

## Acceptance

- Workflows no longer check out the private repository
- Website, generator, content and commit policy workflows exist
- Dependabot covers npm, uv and GitHub Actions

## Verification Notes

- TODO: record verification evidence paths.

## Implementation Notes

- 2026-12-15T01:35:21Z: CI workflow with generator, website, e2e and guard jobs; Dependabot with groups and cooldown
- 2026-12-15T01:35:21Z: verification pass
