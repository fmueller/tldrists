# 0002: Mise orchestrates the monorepo, no Turborepo

Status: accepted (2026-12-15)

## Context

The monorepo has one Node package (`website/`) and one Python package (`generator/`). Felix asked whether Turborepo should run them. Turborepo's strengths are task graphs and remote caching across many JavaScript packages; it does not manage Python environments, and with one package per stack there is no graph to optimise.

## Decision

Mise pins every tool (Node, pnpm, uv and Python, lefthook, Go for Taskrail) and defines the tasks: `setup`, `check:generator`, `check:content`, `check:website`, `check:guards`, `check` (all of them) and `check:e2e`. pnpm and uv stay the package managers of their stacks. CI calls the same mise tasks.

## Considered options

- Turborepo: adds a JavaScript-centric layer that cannot install or cache the Python side; remote caching is not needed at this size.
- Moonrepo: handles several languages and is the candidate if the repository grows to about four packages with real dependencies between them.
- Make: no tool pinning; mise already provides both.

## Consequences

- One command sets up a checkout and one command mirrors CI.
- Revisit when a third or fourth package appears (for example a separate evaluation package or the review backend).
