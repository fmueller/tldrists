@AGENTS.md

## Claude Code

- Project skills live in `.agents/skills/` and are linked from `.claude/skills/`: `verify` (which tests, which commands), `copy-edit` and `unslop` (any reader-facing text), `text-eval` (measuring generated text), `design-system` (building UI), `design-change` (changing the design), and the Taskrail skills (`taskrail-*`, `autonomous-*`). Load the matching skill before you start.
- Evaluation and generation runs call paid models: start long runs with `run_in_background` and keep working; do not poll in a loop.
- Talk to Felix in German; code, docs and commits stay English.
