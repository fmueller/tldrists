---
id: T-012-merge-or-repair-the-open-dependabot-pull-requests
title: Merge or repair the open Dependabot pull requests
status: todo
priority: medium
spec_ref: specs/v0.1.0.md#dependency-and-security-upkeep
dependencies:
    - T-006-set-up-ci-for-website-generator-and-content
updated_at: "2026-12-15T01:08:47Z"
---

# T-012-merge-or-repair-the-open-dependabot-pull-requests Merge or repair the open Dependabot pull requests

## Description

Bring the open Dependabot pull requests to a decision after the M1 push. See specs/v0.1.0.md#dependency-and-security-upkeep.

## Acceptance

- Every open Dependabot pull request is merged when green, made green, or closed with a comment when main already contains the update
- Dependabot config covers npm, uv and GitHub Actions with grouped minor and patch updates

## Verification Notes

- TODO: record verification evidence paths.

## Implementation Notes
