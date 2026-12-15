# Contributing

**Coding agents / AI tools:** [`AGENTS.md`](AGENTS.md) is authoritative; read it first.

## Setup

```sh
mise run setup
```

That installs the pinned toolchain (Node, pnpm, uv and Python, lefthook, Taskrail), the locked dependencies of both workspaces and the git hooks. The hooks are opt-in, so a fresh clone has none until you run it.

## Commits

- Conventional Commit subject. Types: `feat fix refactor docs test chore build perf ci`, optional lower-case scope, e.g. `feat(website): ...`. Suffix the Taskrail key when the commit belongs to a task: `(T-009)`.
- A descriptive body after a blank line, wrapped at 72 characters: why, not only what.
- **No bot attribution.** No `Co-Authored-By: <bot>`, `Assisted-By:`, `Generated with ...`, agent session or thread trailers, links to an agent session, or 🤖. Commit as yourself: a commit authored by an agent identity is refused. The AI is a tool, not a co-author.
- **Unsigned commits.** `mise run setup` sets `commit.gpgsign false` for this checkout. Cloud agent sessions otherwise sign with their own key, which GitHub cannot match to your account and marks as "Unverified".
- The `commit-msg` hook checks the message, `pre-push` rescans the outgoing commits, and the `Commit policy` workflow checks them again on GitHub. Never bypass hooks with `--no-verify`.

## Workflow

Trunk-based: commit small, self-contained changes directly to `main`; no feature branches. Each commit leaves `mise run check` green. Work is tracked with Taskrail: scope in `specs/`, tasks in `planning/tasks/`, state changes only through the `taskrail` CLI.

Dependabot opens grouped pull requests every week. Merge them when CI is green; when it is not, fix the cause on the pull request branch or on `main`, then merge or close it with a note.

## Before you push

Run `mise run check` (and `mise run check:e2e` for anything a reader sees). It mirrors CI.

## Releases

Add the changes under `## [Unreleased]` in [`CHANGELOG.md`](CHANGELOG.md) as you go. To release, rename that section to `## [<version>]`, commit, and push a tag `v<version>`; the release workflow publishes the section as release notes. Nothing is deployed by the release.
