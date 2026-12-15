# 0001: One monorepo around a shared content contract

Status: accepted (2026-12-15)

## Context

TLDRists has two stacks: a Python generator that drafts and evaluates texts, and a TypeScript website that shows them. Until now the prompts and Persona data lived in a private second repository that CI checked out with a personal access token, the website was a Hugo skeleton, and the clickable prototype existed only as claude.ai artifacts. A change to a Persona touched three places that nothing kept in step.

## Decision

One public repository with `website/`, `generator/`, `content/`, `design/`, `docs/`, `specs/` and `planning/`. `content/` is the seam between the stacks: YAML files that the generator writes and the website reads (0006). Neither stack imports code from the other.

## Considered options

- Two repositories (generator, website) with a published content package: versioning overhead for a one-person project, and reviews of a Persona change would split across repositories.
- One language for both stacks: the evaluation and model tooling is strongest in Python, the static site and browser tests in TypeScript.

## Consequences

- One commit can change a Persona's facts, its voice sheet and how the profile shows it.
- Each stack keeps its own toolchain; mise runs both (0002).
- The repository is public, so secrets live only in the environment and in GitHub secrets.
