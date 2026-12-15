---
id: T-005-update-the-generator-for-model-agnostic-generation
title: Update the generator for model-agnostic generation with MiniMax
status: completed
priority: medium
spec_ref: specs/v0.1.0.md#generator
dependencies:
    - T-003-define-the-content-contract-and-migrate-prototype
updated_at: "2026-12-15T01:33:53Z"
---

# T-005-update-the-generator-for-model-agnostic-generation Update the generator for model-agnostic generation with MiniMax

## Description

Make the generator model-agnostic with MiniMax M3.1 Flash as default. See specs/v0.1.0.md#generator.

## Acceptance

- Dependencies are current
- The model is configurable; MiniMax M3.1 Flash is the default
- Drafts are validated against the content models before they are written
- Tests run without network access

## Verification Notes

- TODO: record verification evidence paths.

## Implementation Notes

- 2026-12-15T01:33:53Z: pydantic-ai drafting with MiniMax default, provider-agnostic model references
- 2026-12-15T01:33:53Z: verification pass
