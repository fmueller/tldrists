---
id: T-003-define-the-content-contract-and-migrate-prototype
title: Define the content contract and migrate prototype content
status: completed
priority: high
spec_ref: specs/v0.1.0.md#content-contract
dependencies:
    - T-001-refresh-repository-tooling-and-agent-instructions
updated_at: "2026-12-15T01:33:33Z"
---

# T-003-define-the-content-contract-and-migrate-prototype Define the content contract and migrate prototype content

## Description

Define content/ as the shared contract and migrate the prototype content. See specs/v0.1.0.md#content-contract.

## Acceptance

- All Personae, Notae, themes, circles, salons and connections from the prototype live in content/ as YAML
- Pydantic models and Zod schemas validate the same files
- `tldrists-gen content validate` checks references and fails on dangling ones
- Prompts and Persona data from the private repository live in this repository

## Verification Notes

- TODO: record verification evidence paths.

## Implementation Notes

- 2026-12-15T01:33:33Z: content/ YAML with Pydantic models and reference checks; private prompt repository merged
- 2026-12-15T01:33:33Z: verification pass
