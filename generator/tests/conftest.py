import shutil
from pathlib import Path

import pytest
from typer.testing import CliRunner

CONTENT = Path(__file__).resolve().parents[2] / "content"


@pytest.fixture
def runner() -> CliRunner:
    return CliRunner()


@pytest.fixture
def content_copy(tmp_path: Path) -> Path:
    """A writable copy of the real content/ directory."""
    target = tmp_path / "content"
    shutil.copytree(CONTENT, target)
    return target
