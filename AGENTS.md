# AGENTS.md

Instructions for coding agents working on TLDRists, a fictional social network of historical thinkers and an AI engineering project. Humans start with `README.md`; structure is in `docs/ARCHITECTURE.md`, decisions in `docs/adr/`, scope in the active spec (`specs/`, see `planning/STATE.md`) and tracked work in `planning/tasks/`.

## Scope

- Public repository `fmueller/tldrists`, a monorepo: `website/` (Astro, TypeScript, pnpm), `generator/` (Python, uv, pydantic-ai), `content/` (the YAML contract both read), `design/` (the design system), `docs/`, `specs/` and `planning/` (Taskrail).
- The website is static today. Server endpoints (admin review, reader feedback) and Postgres come with later specs; do not add them ahead of a spec.
- No deployment from a session, no analytics, no third-party scripts or fonts from other hosts, no runtime LLM calls from the website. Model calls happen only in `generator/`.
- Keep pnpm, TypeScript strict, ESLint, Prettier, Vitest and Playwright in `website/`; uv, Ruff, mypy (strict) and pytest in `generator/`.

## Commands

- `mise run setup` once per checkout: toolchain (Node, pnpm, Python via uv, lefthook, Taskrail), locked dependencies, git hooks.
- `mise run check` before you finish: generator lint, types and tests, the content contract, `pnpm check` (typecheck, lint, format check, unit tests, build, page budget) and the guard script suites.
- `mise run check:e2e` (or `pnpm --dir website test:e2e`) when you touched pages, components, styles or copy shown in tests. It builds and serves `website/dist/` itself, in Chromium and WebKit (layout and silhouettes on iPhone and iPad). Without a downloaded Chromium, set `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH`; without WebKit, run `--project desktop --project mobile` and say so.
- While iterating: `pnpm --dir website vitest run tests/unit/<file>.test.ts`, `pnpm --dir website exec playwright test -g "<title>"`, `uv run --directory generator pytest -k <name>`.
- `uv run --directory generator tldrists-gen content validate ../content` checks every content file and reference.
- `pnpm --dir website build:preview` writes `website/dist-preview/`, a copy with relative links that works from any base path (a private claude.ai artifact or the file system). Artifact hosting reserves names starting with `_`, so `_astro/` becomes `assets/`.
- `pnpm --dir website tokens` regenerates `website/src/styles/tokens.css` from `design/tokens.json`; `pnpm --dir website design check` checks the design system for drift. `pnpm --dir website icons` renders the app icons in `website/public/icons/` from the brand font. `pnpm --dir website avatars` draws the silhouettes into `website/src/generated/` (gitignored); `dev`, `build` and `typecheck` run it first.
- Format with the tools, not by hand: `pnpm --dir website exec prettier --write <files>` (no semicolons, single quotes) and `uv run --directory generator ruff format`.

## Architecture rules

- **Content is the contract.** Everything the site shows lives in `content/` as YAML (docs/adr/0006). The generator writes it, the website reads it, both validate it: Pydantic models in `generator/src/tldrists_generator/content/models.py`, Zod schemas in `website/src/content/schema.ts`. Change both in the same commit; tests on both sides fail on a mismatch.
- **Pure core, thin edges.** `website/src/domain/` holds the rules (threads, time scale, filters, reader state, silhouettes) as pure functions without Astro, DOM or file access. Pages and components render; client scripts in `website/src/scripts/` only enhance rendered HTML and never import content loading or the library. The same split holds in Python: `content/` and `generation/` know nothing about the CLI.
- **Ports for the outside world.** Model providers, storage and later the review database sit behind small interfaces. pydantic-ai is the model port; tests use its `TestModel`, never a live provider.
- **Static first.** Every page is prerendered and works without JavaScript where it can (filters and tabs degrade to full lists). Reader state stays in `localStorage` under a versioned key and survives corrupt data.
- **Facts and fiction stay apart.** Historical facts (dates, places, works, stations, documented connections) and fictional characterisation (voice notes, Notae, encounters on TLDRists) live in separate fields and render in separate, labelled places. Never mix them in one field or sentence.
- Routes come from `website/src/domain/routes.ts`; never build internal URLs by hand.

## Testing

Every committed test runs on every later change, so it has to earn its place. Follow the `verify` skill:

- Unit tests for pure rules with many cases (time scale, filters, state parsing, schema rules), table-driven.
- Contract tests that load the real `content/` on both sides.
- Playwright for each reader journey's happy path, plus axe on every page type in light and dark, and phone-width checks.
- Adapter tests against real services. Postgres adapters (from the review backend on) run against a real Postgres with Testcontainers (docs/adr/0008). Docker is not available in cloud agent sessions; those tests skip there with an explicit message and always run in CI.
- Commit a test only when it would fail on a plausible regression the existing tests miss. Extend an existing test before adding a file.

## Evaluations

Generated text is measured, not admired (docs/adr/0009). Use the `text-eval` skill:

- Deterministic checks first (style lint, readability, length, famous-quote overlap), then model judges.
- Judges come from other model families than the writer. Pairwise comparisons run in both orders; an order flip counts as a tie.
- Report spread and sample size, never one score as a finding. Facts (dates, works, quotations) are never settled by a judge majority.
- Calibrate judges against Felix's review decisions before letting a score accept or publish anything.
- Run outputs go to `eval-runs/` (gitignored). Copy a report into `docs/reviews/` when a decision rests on it. Ask Felix before runs above roughly 200 calls or $5.

## Language and copy

- Everything in the repository is in English: code, comments, docs, commit messages, prompts. Talk to Felix in German.
- The website ships in English (root) and German (`/de/`), and more languages may follow. Every interface string exists in both (`website/src/i18n/ui.ts`); `tests/unit/copy.test.ts` fails when keys differ.
- All copy follows `docs/STYLE_GUIDE.md`: plain present-day language for lay readers, no dashes as punctuation, no "not X but Y". Use the `copy-edit` skill and finish with an `unslop` pass.
- Copy never names a fixed number of Personae; the cast is expected to grow.
- A Nota is fiction. Everything that lets a Nota leave the site (citations, share text) carries the fiction label.

## Design and accessibility

- `design/` is the source of truth (docs/adr/0005): brand book `design/README.md`, tokens `design/tokens.json`, frozen archive `design/archive/`. Never hard-code a colour, font family or shadow; take it from a token.
- Use the `design-system` skill for UI work and the `design-change` skill to change the design itself. Design changes need Felix's approval.
- WCAG 2.2 AA in both themes; the e2e suite runs axe on every page type in light and dark.
- Fonts are self-hosted in `website/src/assets/fonts/`. Never link a font host.

## Tracked work (Taskrail)

- Scope comes from the active spec; work is tracked as task files in `planning/tasks/`. `planning/STATE.md` is generated: never hand-edit it or task status fields.
- Create tasks with `taskrail import --apply` (skill `taskrail-decompose` for uncovered spec areas) or `taskrail task new`; move them with `taskrail start`, `complete`, `block`, `verify`. Run `taskrail validate` after any writer and commit the regenerated files with the change.
- Verification and manual-test artifacts under `planning/artifacts/` are gitignored; never commit them.

## Decisions that need Felix

Felix approves before you build: Persona selection and voice sheets, naming, design changes, prompt changes that alter a Persona's voice, anything that publishes generated text without review, thresholds for automatic publishing, and architecture changes (write an ADR). Record decisions in the spec or an ADR with the date.

## Secrets

- Model keys (`MINIMAX_API_KEY` and others) live in the environment locally and in GitHub secrets. Never commit them, never print them, never put them in fixtures or reports.

## Skills

Repo skills follow the Agent Skills format in `.agents/skills/<name>/SKILL.md`. `.claude/skills/` holds only relative symlinks to them, so every agent shares one source. Add a skill under `.agents/skills/` and link it with `ln -s ../../.agents/skills/<name> .claude/skills/<name>`; never write into `.claude/skills/` directly.

## Commits

Trunk-based: commit directly to `main`, no feature branches or pull requests of your own, and push only when `mise run check` passes. Full rules in [`CONTRIBUTING.md`](CONTRIBUTING.md), enforced by lefthook and the `Commit policy` workflow:

- Conventional Commit subject, types `feat fix refactor docs test chore build perf ci`, optional lower-case scope (`feat(website): …`). Suffix the Taskrail key when there is one: `feat(website): add theme pages (T-009)`.
- Descriptive body after a blank line, wrapped at 72 characters: why, not only what.
- One self-contained commit per task or logical change; implementation, tests and the regenerated Taskrail files together.
- No agent attribution in messages (no `Co-Authored-By` for agents, session links, "Generated with", 🤖) and no agent author identity. Commit as Felix; never use `--no-verify`.
- Note reader-visible changes under `## [Unreleased]` in `CHANGELOG.md`.

## Done means

- `mise run check` passes; e2e passes if anything a reader sees changed; new behaviour has a test at the right level.
- Both languages updated; the Taskrail task completed and verified.
- `README.md`, `docs/ARCHITECTURE.md` and this file stay true when you change what they describe.
