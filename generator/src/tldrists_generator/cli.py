"""The `tldrists-gen` command line."""

from __future__ import annotations

from pathlib import Path
from typing import Annotated

import typer

from .content.library import ContentError, check_references, load_library, translation_gaps

REPOSITORY_ROOT = Path(__file__).resolve().parents[3]
DEFAULT_CONTENT = REPOSITORY_ROOT / "content"

app = typer.Typer(no_args_is_help=True, help="Generate and validate TLDRists content.")
content_app = typer.Typer(no_args_is_help=True, help="Work with content/.")
app.add_typer(content_app, name="content")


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
