---
id: T-001-refresh-repository-tooling-and-agent-instructions
title: Refresh repository tooling and agent instructions
status: completed
priority: high
spec_ref: specs/v0.1.0.md#repository-and-tooling
dependencies: []
updated_at: "2026-12-15T01:33:10Z"
---

# T-001-refresh-repository-tooling-and-agent-instructions Refresh repository tooling and agent instructions

## Description

Refresh the repository tooling and write the rules for agents. See specs/v0.1.0.md#repository-and-tooling.

## Acceptance

- `mise run setup` installs node, pnpm, uv, lefthook, go and taskrail and wires the hooks
- `mise run check` runs generator, content, website and guard checks
- Lefthook hooks and guard scripts refuse agent attribution and agent author identities
- AGENTS.md, CLAUDE.md, CONTRIBUTING.md and CHANGELOG.md describe the new layout
- ADRs in docs/adr/ record the architecture decisions

## Verification Notes

- TODO: record verification evidence paths.

## Implementation Notes

- 2026-12-15T01:33:10Z: Mise tasks, lefthook guards, Taskrail, AGENTS.md, ADRs, docs and skills
- 2026-12-15T01:33:10Z: verification pass
