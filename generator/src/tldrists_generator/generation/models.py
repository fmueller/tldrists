"""Model selection. Generation is model-agnostic; MiniMax M3.1 Flash is the default (docs/adr/0007)."""

from __future__ import annotations

import os
from dataclasses import dataclass

from pydantic_ai.models import Model
from pydantic_ai.models.openai import OpenAIChatModel
from pydantic_ai.providers.openai import OpenAIProvider

DEFAULT_MODEL = "minimax:MiniMax-M3.1-Flash"

# Providers reached through an OpenAI-compatible API: base URL and the variable holding the key.
OPENAI_COMPATIBLE: dict[str, tuple[str, str]] = {
    "minimax": ("https://api.minimax.io/v1", "MINIMAX_API_KEY"),
    "ollama": ("http://localhost:11434/v1", "OLLAMA_API_KEY"),
}


class ModelConfigurationError(Exception):
    """Raised when a model reference cannot be turned into a usable model."""


@dataclass(frozen=True)
class ModelReference:
    provider: str
    name: str

    @classmethod
    def parse(cls, reference: str) -> ModelReference:
        provider, separator, name = reference.partition(":")
        if not separator or not provider or not name:
            raise ModelConfigurationError(f"expected '<provider>:<model>', got {reference!r}")
        return cls(provider=provider, name=name)


def configured_reference(explicit: str | None = None) -> ModelReference:
    """The explicit reference, else TLDRISTS_MODEL, else the default."""
    return ModelReference.parse(explicit or os.environ.get("TLDRISTS_MODEL") or DEFAULT_MODEL)


def build_model(reference: ModelReference, environment: dict[str, str] | None = None) -> Model | str:
    """Build a model for an OpenAI-compatible provider, or hand other providers to pydantic-ai by name.

    Ollama needs no key; every other OpenAI-compatible provider must have its key set.
    """
    env = dict(os.environ) if environment is None else environment
    if reference.provider not in OPENAI_COMPATIBLE:
        return f"{reference.provider}:{reference.name}"
    default_url, key_variable = OPENAI_COMPATIBLE[reference.provider]
    base_url = env.get(f"{reference.provider.upper()}_BASE_URL", default_url)
    api_key = env.get(key_variable)
    if reference.provider == "ollama":
        api_key = api_key or "ollama"
    if not api_key:
        raise ModelConfigurationError(f"{key_variable} is not set")
    return OpenAIChatModel(reference.name, provider=OpenAIProvider(base_url=base_url, api_key=api_key))
