"""Loading content/ into memory and checking that every reference resolves."""

from __future__ import annotations

from collections import Counter
from dataclasses import dataclass, field
from pathlib import Path
from typing import Any

import yaml
from pydantic import BaseModel, ValidationError

from .models import LANGUAGES, Circle, Connection, Featured, Nota, NotaType, Persona, Salon, Theme


class ContentError(Exception):
    """Raised when content/ cannot be loaded at all."""


@dataclass(frozen=True)
class Library:
    personae: dict[str, Persona]
    notae: dict[str, Nota]
    themes: dict[str, Theme]
    circles: dict[str, Circle]
    connections: list[Connection]
    salons: dict[str, Salon]
    featured: Featured | None
    load_problems: list[str] = field(default_factory=list)


def _read_yaml(path: Path) -> Any:
    try:
        with path.open(encoding="utf-8") as handle:
            return yaml.safe_load(handle)
    except yaml.YAMLError as error:
        raise ContentError(f"{path}: invalid YAML: {error}") from error


def _describe(error: ValidationError) -> str:
    return "; ".join(
        f"{'.'.join(str(part) for part in issue['loc']) or '<root>'}: {issue['msg']}" for issue in error.errors()
    )


def _load_files[ModelT: BaseModel](
    directory: Path, model: type[ModelT], key_field: str, problems: list[str]
) -> dict[str, ModelT]:
    items: dict[str, ModelT] = {}
    for path in sorted(directory.glob("*.yaml")):
        try:
            item = model.model_validate(_read_yaml(path))
        except ValidationError as error:
            problems.append(f"{path.name}: {_describe(error)}")
            continue
        key = str(getattr(item, key_field))
        if key != path.stem:
            problems.append(f"{path.name}: {key_field} {key!r} does not match the file name")
        if key in items:
            problems.append(f"{path.name}: duplicate {key_field} {key!r}")
        items[key] = item
    return items


def _load_list[ModelT: BaseModel](path: Path, model: type[ModelT], problems: list[str]) -> list[ModelT]:
    raw = _read_yaml(path)
    if not isinstance(raw, list):
        raise ContentError(f"{path}: expected a list")
    items: list[ModelT] = []
    for index, entry in enumerate(raw):
        try:
            items.append(model.model_validate(entry))
        except ValidationError as error:
            problems.append(f"{path.name}[{index}]: {_describe(error)}")
    return items


def _load_featured(path: Path, problems: list[str]) -> Featured | None:
    try:
        return Featured.model_validate(_read_yaml(path))
    except ValidationError as error:
        problems.append(f"{path.name}: {_describe(error)}")
        return None


def load_library(root: Path) -> Library:
    """Load every content file. Schema problems are collected, not raised, so one run reports them all."""
    if not root.is_dir():
        raise ContentError(f"{root} is not a directory")
    problems: list[str] = []
    themes_list = _load_list(root / "themes.yaml", Theme, problems)
    circles_list = _load_list(root / "circles.yaml", Circle, problems)
    for label, entries in (("theme", themes_list), ("circle", circles_list)):
        for duplicate, count in Counter(entry.id for entry in entries).items():
            if count > 1:
                problems.append(f"duplicate {label} id {duplicate!r}")
    return Library(
        personae=_load_files(root / "personae", Persona, "slug", problems),
        notae=_load_files(root / "notae", Nota, "id", problems),
        themes={theme.id: theme for theme in themes_list},
        circles={circle.id: circle for circle in circles_list},
        connections=_load_list(root / "connections.yaml", Connection, problems),
        salons=_load_files(root / "salons", Salon, "id", problems),
        featured=_load_featured(root / "featured.yaml", problems),
        load_problems=problems,
    )


def check_references(library: Library) -> list[str]:
    """Return every broken reference. An empty list means the content is consistent."""
    problems = list(library.load_problems)
    personae, notae = library.personae, library.notae

    handles = Counter(persona.handle for persona in personae.values())
    problems += [f"duplicate handle @{handle}" for handle, count in handles.items() if count > 1]
    for persona in personae.values():
        problems += [
            f"persona {persona.slug}: unknown circle {circle}"
            for circle in persona.circles
            if circle not in library.circles
        ]

    for nota in notae.values():
        where = f"nota {nota.id}"
        if nota.author not in personae:
            problems.append(f"{where}: unknown author {nota.author}")
        problems += [f"{where}: unknown theme {theme}" for theme in nota.themes if theme not in library.themes]
        if nota.parent is not None and nota.parent not in notae:
            problems.append(f"{where}: dangling parent {nota.parent}")
        if nota.ref is not None:
            target = notae.get(nota.ref)
            if target is None:
                problems.append(f"{where}: dangling ref {nota.ref}")
            elif target.type is NotaType.REPOST:
                problems.append(f"{where}: refers to a repost; refer to the original instead")
        if nota.salon is not None and nota.salon not in library.salons:
            problems.append(f"{where}: unknown salon {nota.salon}")
        problems += _check_reply_chain(nota, notae)
        parent = notae.get(nota.parent) if nota.parent else None
        if parent is not None and parent.published_at >= nota.published_at:
            problems.append(f"{where}: published before its parent")

    for salon in library.salons.values():
        for contribution_id in salon.contributions:
            contribution = notae.get(contribution_id)
            if contribution is None:
                problems.append(f"salon {salon.id}: unknown contribution {contribution_id}")
            elif contribution.salon != salon.id:
                problems.append(f"salon {salon.id}: {contribution_id} is not marked as a contribution")
        problems += [
            f"salon {salon.id}: unknown theme {theme}" for theme in salon.themes if theme not in library.themes
        ]

    if library.featured is not None:
        for label, selection in (
            ("conversation", library.featured.conversation),
            ("quotes", library.featured.quotes),
        ):
            problems += [
                f"featured {label}: unknown nota {nota_id}" for nota_id in selection.notae if nota_id not in notae
            ]

    for connection in library.connections:
        for slug in (connection.source, connection.target):
            if slug not in personae:
                problems.append(f"connection {connection.source} -> {connection.target}: unknown persona {slug}")
    return problems


def _check_reply_chain(nota: Nota, notae: dict[str, Nota]) -> list[str]:
    seen = {nota.id}
    current = nota
    while current.parent is not None:
        parent = notae.get(current.parent)
        if parent is None:
            return []
        if parent.id in seen:
            return [f"nota {nota.id}: reply chain contains a cycle"]
        seen.add(parent.id)
        current = parent
    return []


def translation_gaps(library: Library) -> list[tuple[str, str]]:
    """Notae without text in a supported language. Allowed; the website shows a labelled fallback."""
    gaps: list[tuple[str, str]] = []
    for nota in library.notae.values():
        if nota.text is None:
            continue
        gaps += [(nota.id, language) for language in LANGUAGES if getattr(nota.text, language) is None]
    return gaps
