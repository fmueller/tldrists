from datetime import UTC, datetime
from pathlib import Path

import pytest
from pydantic_ai.models.openai import OpenAIChatModel
from pydantic_ai.models.test import TestModel

from tldrists_generator.cli import DEFAULT_PROMPT
from tldrists_generator.content.library import load_library
from tldrists_generator.content.models import Nota
from tldrists_generator.generation.drafting import PromptConfig, draft_notae
from tldrists_generator.generation.models import (
    ModelConfigurationError,
    ModelReference,
    build_model,
    configured_reference,
)

from .conftest import CONTENT


def test_default_model_is_minimax(monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.delenv("TLDRISTS_MODEL", raising=False)
    assert configured_reference() == ModelReference("minimax", "MiniMax-M3.1-Flash")


@pytest.mark.parametrize(
    ("reference", "environment", "expected"),
    [
        ("minimax:MiniMax-M3.1-Flash", {"MINIMAX_API_KEY": "key"}, OpenAIChatModel),
        ("ollama:qwen3", {}, OpenAIChatModel),
        ("anthropic:claude-haiku-5-5", {}, str),
    ],
)
def test_build_model(reference: str, environment: dict[str, str], expected: type) -> None:
    assert isinstance(build_model(ModelReference.parse(reference), environment), expected)


@pytest.mark.parametrize("reference", ["minimax", ":model", "minimax:"])
def test_malformed_references_are_rejected(reference: str) -> None:
    with pytest.raises(ModelConfigurationError):
        ModelReference.parse(reference)


def test_missing_key_is_rejected() -> None:
    with pytest.raises(ModelConfigurationError, match="MINIMAX_API_KEY"):
        build_model(ModelReference("minimax", "MiniMax-M3.1-Flash"), {})


def test_drafts_are_valid_content(tmp_path: Path) -> None:
    persona = load_library(CONTENT).personae["spinoza"]
    model = TestModel(custom_output_args={"en": "Lenses again today.", "de": "Heute wieder Linsen."})
    moment = datetime(2026, 12, 15, 9, 0, tzinfo=UTC)
    drafts = draft_notae(persona, "work", 2, model, PromptConfig.load(DEFAULT_PROMPT), now=moment)
    assert len({draft.id for draft in drafts}) == 2
    for draft in drafts:
        assert Nota.model_validate(draft.model_dump()) == draft
        assert draft.author == "spinoza"
        assert draft.text is not None and draft.text.de == "Heute wieder Linsen."
