@../AGENTS.md

## Generator

- Python 3.15, managed by uv (`uv sync --directory generator --locked --dev`). Ruff (120 columns, double quotes), mypy strict, pytest.
- `src/tldrists_generator/content/` loads and validates `content/` (Pydantic, mirrors `website/src/content/schema.ts`).
- `src/tldrists_generator/generation/` builds models (`models.py`, provider-agnostic through pydantic-ai, default MiniMax) and drafts Notae (`drafting.py`).
- `src/tldrists_generator/cli.py` is the Typer entry point `tldrists-gen`; it only parses arguments and calls the modules above.
- Prompts live in `prompts/`; Persona voice sheets in `content/personae/*.yaml`.
- Tests never call a live model: use pydantic-ai's `TestModel`. CLI tests use Typer's `CliRunner`.
