from pathlib import Path

import pytest
import yaml
from typer.testing import CliRunner

from tldrists_generator.cli import app
from tldrists_generator.content.library import check_references, load_library, translation_gaps

from .conftest import CONTENT


def test_repository_content_is_consistent() -> None:
    library = load_library(CONTENT)
    assert check_references(library) == []
    assert translation_gaps(library), "one Nota stays untranslated to exercise the language fallback"


def _first_reply(root: Path) -> Path:
    for path in sorted((root / "notae").glob("*.yaml")):
        if yaml.safe_load(path.read_text())["type"] == "reply":
            return path
    raise AssertionError("no reply in content")


def _edit(path: Path, **changes: object) -> None:
    data = yaml.safe_load(path.read_text())
    data.update(changes)
    path.write_text(yaml.safe_dump(data, allow_unicode=True))


@pytest.mark.parametrize(
    ("change", "expected"),
    [
        ({"parent": "01ZZZZZZZZZZZZZZZZZZZZZZZZ"}, "dangling parent"),
        ({"author": "nobody"}, "unknown author"),
        ({"themes": ["no-such-theme"]}, "unknown theme"),
        ({"published_at": "1999-01-01T00:00:00Z"}, "published before its parent"),
        ({"ref": "01ZZZZZZZZZZZZZZZZZZZZZZZZ"}, "has no ref"),
    ],
)
def test_broken_references_are_reported(content_copy: Path, change: dict[str, object], expected: str) -> None:
    _edit(_first_reply(content_copy), **change)
    problems = check_references(load_library(content_copy))
    assert any(expected in problem for problem in problems), problems


def test_validate_command_fails_on_problems(runner: CliRunner, content_copy: Path) -> None:
    _edit(_first_reply(content_copy), author="nobody")
    result = runner.invoke(app, ["content", "validate", str(content_copy)])
    assert result.exit_code == 1
    assert "unknown author" in result.output


def test_unknown_featured_nota_is_reported(content_copy: Path) -> None:
    featured_path = content_copy / "featured.yaml"
    featured = yaml.safe_load(featured_path.read_text())
    featured["quotes"]["notae"].append("01ZZZZZZZZZZZZZZZZZZZZZZZZ")
    featured_path.write_text(yaml.safe_dump(featured, allow_unicode=True))
    problems = check_references(load_library(content_copy))
    assert any("featured quotes: unknown nota" in problem for problem in problems), problems
