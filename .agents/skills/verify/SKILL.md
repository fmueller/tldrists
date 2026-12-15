---
name: verify
description: Use when deciding which tests to write for a change in TLDRists, when running the checks before a commit, or when proving that a change works. Covers the test levels, their cost, real services with Testcontainers, and the commands.
---

# Verifying a change

Every committed test runs on every later change, so a test must earn its place (docs/adr/0008). Prove your work with the cheapest test that would catch a real regression.

## Which level

| Change | Test it with |
| --- | --- |
| A pure rule in `website/src/domain/` (threads, time scale, filters, reader state, routes) | A table-driven Vitest test in `website/tests/unit/`. Extend an existing file's cases first. |
| The content shape or a reference rule | Both sides: `generator/tests/test_content.py` (break a copy of `content/`) and `website/tests/unit/content.test.ts`. |
| Generation logic (prompt assembly, drafts, model selection) | pytest with pydantic-ai's `TestModel`; never a live provider. |
| A reader journey (new page, new interaction, changed flow) | One Playwright test for the happy path in `website/tests/e2e/journeys.spec.ts`, plus the page in the axe list in `accessibility.spec.ts`. |
| Phone and tablet layout, silhouettes | `website/tests/e2e/layout.spec.ts` and `silhouettes.spec.ts`; they run in Chromium and in WebKit (iPhone, iPad), so install WebKit with `pnpm --dir website exec playwright install webkit`. |
| A design token, brand book rule or site style | `pnpm --dir website design check` (already a unit test); add a broken case to `design-system.test.ts` when you add a check. |
| A Postgres adapter (review backend, later) | An integration test against a real Postgres from Testcontainers, migrations included. |
| Copy only | `website/tests/unit/copy.test.ts` already covers keys and rules; no new test. |

Do not test framework behaviour, private helpers, call order or formatting. Do not repeat at a higher level what a lower level already proves. Mock only what is slow, random, paid or external; prefer the real local service.

## Real services and Docker

Testcontainers needs Docker. Cloud agent sessions have none: there, these tests must skip with an explicit "skipped: Docker not available" message, and you report that they did not run. CI and developer machines always run them.

## Commands

```sh
mise run check                                         # the full local gate, mirrors CI without e2e
mise run check:e2e                                     # build, serve, Playwright + axe (light and dark)
pnpm --dir website vitest run tests/unit/<file>.test.ts
pnpm --dir website exec playwright test -g "<title>"
uv run --directory generator pytest -k <name>
uv run --directory generator tldrists-gen content validate ../content
```

Without a downloaded Chromium, set `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` to an installed one.

## Before you say it works

- `mise run check` is green; `mise run check:e2e` is green if anything a reader sees changed.
- Report the tests you added or removed and the commands you ran, with their result. Never report a check as passed that you did not run, and say which tests were skipped and why.
