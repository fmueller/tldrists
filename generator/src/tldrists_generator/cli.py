"""The `tldrists-gen` command line."""

from __future__ import annotations

from pathlib import Path
from typing import Annotated

import typer

from .content.library import ContentError, check_references, load_library, translation_gaps
from .generation.drafting import PromptConfig, draft_notae, nota_to_yaml
from .generation.models import ModelConfigurationError, build_model, configured_reference

REPOSITORY_ROOT = Path(__file__).resolve().parents[3]
DEFAULT_CONTENT = REPOSITORY_ROOT / "content"
DEFAULT_PROMPT = REPOSITORY_ROOT / "generator" / "prompts" / "nota-generator.yaml"

app = typer.Typer(no_args_is_help=True, help="Generate and validate TLDRists content.")
content_app = typer.Typer(no_args_is_help=True, help="Work with content/.")
notae_app = typer.Typer(no_args_is_help=True, help="Draft Notae.")
app.add_typer(content_app, name="content")
app.add_typer(notae_app, name="notae")


@content_app.command("validate")
def validate(
    root: Annotated[Path, typer.Argument(help="The content directory.")] = DEFAULT_CONTENT,
) -> None:
    """Validate every content file and every reference between them."""
    try:
        library = load_library(root)
    except ContentError as error:
        typer.echo(f"error: {error}", err=True)
        raise typer.Exit(1) from None
    problems = check_references(library)
    for problem in problems:
        typer.echo(f"error: {problem}", err=True)
    if problems:
        raise typer.Exit(1)
    gaps = translation_gaps(library)
    typer.echo(
        f"content ok: {len(library.personae)} personae, {len(library.notae)} notae, "
        f"{len(library.themes)} themes, {len(library.salons)} salons, {len(gaps)} untranslated texts"
    )


@notae_app.command("draft")
def draft(
    persona: Annotated[str, typer.Option("-p", "--persona", help="Persona slug.")],
    topic: Annotated[str, typer.Option("-t", "--topic", help="What the Notae are about.")],
    count: Annotated[int, typer.Option("-n", "--count", min=1, max=20, help="Number of drafts.")] = 1,
    model: Annotated[str | None, typer.Option("-m", "--model", help="'<provider>:<model>'.")] = None,
    out: Annotated[Path | None, typer.Option("-o", "--out", help="Write drafts here instead of stdout.")] = None,
    root: Annotated[Path, typer.Option("--content", help="The content directory.")] = DEFAULT_CONTENT,
    prompt_path: Annotated[Path, typer.Option("--prompt", help="The system prompt file.")] = DEFAULT_PROMPT,
) -> None:
    """Draft original Notae for one Persona. Drafts are validated before they are written."""
    library = load_library(root)
    target = library.personae.get(persona)
    if target is None:
        typer.echo(f"error: unknown persona {persona!r}", err=True)
        raise typer.Exit(1)
    try:
        built = build_model(configured_reference(model))
    except ModelConfigurationError as error:
        typer.echo(f"error: {error}", err=True)
        raise typer.Exit(1) from None
    for nota in draft_notae(target, topic, count, built, PromptConfig.load(prompt_path)):
        text = nota_to_yaml(nota)
        if out is None:
            typer.echo(f"---\n{text}")
        else:
            out.mkdir(parents=True, exist_ok=True)
            (out / f"{nota.id}.yaml").write_text(text, encoding="utf-8")
            typer.echo(f"wrote {out / (nota.id + '.yaml')}")
