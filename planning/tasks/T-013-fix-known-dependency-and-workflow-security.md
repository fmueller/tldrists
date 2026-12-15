---
id: T-013-fix-known-dependency-and-workflow-security
title: Fix known dependency and workflow security findings
status: completed
priority: high
spec_ref: specs/v0.1.0.md#dependency-and-security-upkeep
dependencies:
    - T-006-set-up-ci-for-website-generator-and-content
updated_at: "2026-12-15T01:35:30Z"
---

# T-013-fix-known-dependency-and-workflow-security Fix known dependency and workflow security findings

## Description

Fix known vulnerabilities in dependencies and findings in the workflows. See specs/v0.1.0.md#dependency-and-security-upkeep.

## Acceptance

- pnpm audit and pip-audit report no known vulnerabilities, or each remaining one is documented with a reason
- Workflows pin actions to commit SHAs, set least-privilege permissions and avoid untrusted input in run steps
- Findings the session cannot reach (GitHub security alerts) are listed for Felix

## Verification Notes

- TODO: record verification evidence paths.

## Implementation Notes

- 2026-12-15T01:35:30Z: Security workflow (pnpm audit, pip-audit, zizmor); css-what override; persist-credentials off everywhere
- 2026-12-15T01:35:30Z: verification pass
