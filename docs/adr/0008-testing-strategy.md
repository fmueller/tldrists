# 0008: Testing strategy with Testcontainers for real services

Status: accepted (2026-12-15)

## Context

Every test runs on every later change, in CI and in agent sessions. Tests that mock what they should check (SQL, HTTP contracts, rendered pages) pass while the product breaks; tests of framework behaviour cost time and catch nothing.

## Decision

- **Pure rules** (threads, time scale, filters, reader state, schema rules) get table-driven unit tests.
- **The content contract** is tested by loading the real `content/` on both sides, and by breaking a copy of it.
- **Reader journeys** get one Playwright test each for the happy path; every page type is scanned with axe in light and dark, and key pages are checked at phone width.
- **Adapters to real services** are tested against the real thing. From the review backend on, Postgres adapters run against a real Postgres started with [Testcontainers](https://testcontainers.com/) (`testcontainers` for Python, `@testcontainers/postgresql` for Node), including migrations. No in-memory database stands in for Postgres.
- **Model providers** are never called in tests; pydantic-ai's `TestModel` stands in.

Docker is not available in cloud agent sessions. Testcontainers tests detect that, skip with an explicit "skipped: Docker not available" message instead of passing silently, and always run in CI and on developer machines.

## Consequences

- A test is committed only when it would fail on a plausible regression the existing tests miss (skill `verify`).
- CI needs Docker for the backend tests; GitHub-hosted runners provide it.
