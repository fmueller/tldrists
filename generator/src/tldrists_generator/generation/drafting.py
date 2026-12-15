"""Drafting Notae for a Persona. Drafts are validated against the content models before they are saved."""

from __future__ import annotations

import hashlib
import os
from dataclasses import dataclass
from datetime import UTC, datetime
from pathlib import Path
from typing import Any

import yaml
from pydantic import BaseModel, Field
from pydantic_ai import Agent
from pydantic_ai.models import Model
from pydantic_ai.settings import ModelSettings

from ..content.models import Nota, NotaType, PartlyLocalized, Persona

MAX_CHARACTERS = 280
ULID_ALPHABET = "0123456789ABCDEFGHJKMNPQRSTVWXYZ"


class DraftText(BaseModel):
    """What the model returns for one Nota."""

    en: str = Field(min_length=1, max_length=MAX_CHARACTERS)
    de: str = Field(min_length=1, max_length=MAX_CHARACTERS)


@dataclass(frozen=True)
class PromptConfig:
    system_prompt: str
    temperature: float
    top_p: float

    @classmethod
    def load(cls, path: Path) -> PromptConfig:
        with path.open(encoding="utf-8") as handle:
            raw: Any = yaml.safe_load(handle)
        if not isinstance(raw, dict) or not str(raw.get("system-prompt", "")).strip():
            raise ValueError(f"{path}: 'system-prompt' is missing or empty")
        settings = raw.get("model-settings") or {}
        return cls(
            system_prompt=str(raw["system-prompt"]),
            temperature=float(settings.get("temperature", 0.8)),
            top_p=float(settings.get("top_p", 0.8)),
        )


def persona_brief(persona: Persona) -> str:
    """Facts and voice sheet the model needs, in English."""
    sheet = persona.voice.sheet
    works = "; ".join(f"{work.title.en} ({work.year})" for work in persona.works)
    return "\n".join(
        [
            f"Persona: {persona.name.en} ({persona.born}-{persona.died})",
            f"Places: {persona.place.en}",
            f"Traditions: {', '.join(persona.traditions.en)}",
            f"Themes: {', '.join(persona.themes.en)}",
            f"Works: {works}",
            f"History: {persona.history.en}",
            f"Style: {sheet.style}",
            f"Typical moves: {sheet.moves}",
            f"Never: {sheet.never}",
            f"Self-check: {sheet.check}",
        ]
    )


def new_nota_id(moment: datetime, entropy: bytes | None = None) -> str:
    """A ULID: 48 bits of milliseconds and 80 bits of randomness, Crockford base32."""
    millis = int(moment.timestamp() * 1000)
    randomness = int.from_bytes((entropy or os.urandom(10))[:10], "big")
    value = (millis << 80) | randomness
    return "".join(ULID_ALPHABET[(value >> (5 * index)) & 31] for index in reversed(range(26)))


def draft_notae(
    persona: Persona,
    topic: str,
    count: int,
    model: Model | str,
    prompt: PromptConfig,
    now: datetime | None = None,
) -> list[Nota]:
    """Ask the model for `count` original Notae on `topic` and return them as validated content."""
    agent = Agent(
        model,
        output_type=DraftText,
        instructions=f"{prompt.system_prompt}\n\n{persona_brief(persona)}",
        model_settings=ModelSettings(temperature=prompt.temperature, top_p=prompt.top_p),
    )
    moment = now or datetime.now(UTC)
    drafts: list[Nota] = []
    for index in range(count):
        result = agent.run_sync(f"Write one post. Topic: {topic}")
        entropy = hashlib.sha256(f"{persona.slug}:{topic}:{index}:{moment.isoformat()}".encode()).digest()
        drafts.append(
            Nota(
                id=new_nota_id(moment, entropy if now else None),
                author=persona.slug,
                type=NotaType.ORIGINAL,
                published_at=moment,
                text=PartlyLocalized(en=result.output.en, de=result.output.de),
            )
        )
    return drafts


def nota_to_yaml(nota: Nota) -> str:
    payload = nota.model_dump(mode="json", exclude_none=True, exclude_defaults=True)
    payload["type"] = nota.type.value
    return yaml.safe_dump(payload, allow_unicode=True, sort_keys=False, width=110)
