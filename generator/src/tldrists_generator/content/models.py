"""Pydantic models for content/, the contract between the generator and the website.

The website validates the same files with Zod schemas (website/src/content/schema.ts). When a field
changes here, change it there in the same commit; the content check and the website build both fail
on a mismatch.
"""

from __future__ import annotations

from datetime import datetime
from enum import StrEnum
from typing import Annotated, Self

from pydantic import AfterValidator, BaseModel, ConfigDict, Field, HttpUrl, model_validator

LANGUAGES = ("en", "de")
CANONICAL_LANGUAGE = "en"

SLUG_PATTERN = r"^[a-z][a-z0-9-]*$"
NOTA_ID_PATTERN = r"^[0-9A-HJKMNP-TV-Z]{26}$"


def _non_blank(value: str) -> str:
    if not value.strip():
        raise ValueError("must not be blank")
    return value


Text = Annotated[str, AfterValidator(_non_blank)]
Slug = Annotated[str, Field(pattern=SLUG_PATTERN)]
NotaId = Annotated[str, Field(pattern=NOTA_ID_PATTERN)]


class StrictModel(BaseModel):
    model_config = ConfigDict(extra="forbid", frozen=True)


class Localized(StrictModel):
    """Text in every supported language."""

    en: Text
    de: Text


class PartlyLocalized(StrictModel):
    """Text that must exist in the canonical language; other languages may be missing."""

    en: Text
    de: Text | None = None


class LocalizedList(StrictModel):
    en: list[Text] = Field(min_length=1)
    de: list[Text] = Field(min_length=1)

    @model_validator(mode="after")
    def _same_length(self) -> Self:
        if len(self.en) != len(self.de):
            raise ValueError("en and de lists must have the same length")
        return self


class LocalizedUrl(StrictModel):
    en: HttpUrl | None = None
    de: HttpUrl | None = None


class Work(StrictModel):
    year: Text
    title: Localized
    url: LocalizedUrl = LocalizedUrl()


class Station(StrictModel):
    year: int
    circa: bool = False
    text: Localized


class Attribute(StrictModel):
    """An iconographic attribute shown on the profile. `traditional` marks attributes from art history."""

    icon: Slug
    traditional: bool
    name: Localized
    note: Localized


class Silhouette(StrictModel):
    """Parameters for the interpretive silhouette avatar; overlay names come from the design system."""

    nose: int = Field(ge=-2, le=2)
    overlays: list[Slug]
    glasses: bool = False


class VoiceSheet(StrictModel):
    """Prompt material describing how TLDRists writes the Persona. Editorial, never shown as fact."""

    style: Text
    moves: Text
    never: Text
    check: Text


class Voice(StrictModel):
    note: Localized
    sheet: VoiceSheet


class Persona(StrictModel):
    slug: Slug
    handle: Annotated[str, Field(pattern=r"^[a-z][a-z0-9_]*$")]
    name: Localized
    born: int
    died: int
    circa: bool = False
    traditional_dates: bool = False
    place: Localized
    traditions: LocalizedList
    themes: LocalizedList
    summary: Localized
    history: Localized
    circles: list[Slug] = Field(min_length=1)
    stations: list[Station] = []
    works_note: Localized | None = None
    works: list[Work] = Field(min_length=1)
    attribute: Attribute
    silhouette: Silhouette
    voice: Voice

    @model_validator(mode="after")
    def _lifespan(self) -> Self:
        if self.died <= self.born:
            raise ValueError("died must be after born")
        for station in self.stations:
            if not self.born <= station.year <= self.died:
                raise ValueError(f"station {station.year} lies outside the lifespan")
        return self


class NotaType(StrEnum):
    ORIGINAL = "original"
    REPLY = "reply"
    QUOTE = "quote"
    REPOST = "repost"


class Nota(StrictModel):
    id: NotaId
    author: Slug
    type: NotaType
    published_at: datetime
    themes: list[Slug] = []
    parent: NotaId | None = None
    ref: NotaId | None = None
    salon: Slug | None = None
    text: PartlyLocalized | None = None

    @model_validator(mode="after")
    def _shape(self) -> Self:
        if self.published_at.tzinfo is None:
            raise ValueError("published_at needs a time zone")
        if self.type is NotaType.REPLY and self.parent is None:
            raise ValueError("a reply needs a parent")
        if self.type is not NotaType.REPLY and self.parent is not None:
            raise ValueError("only replies have a parent")
        if self.type in (NotaType.QUOTE, NotaType.REPOST) and self.ref is None:
            raise ValueError(f"a {self.type} needs a ref")
        if self.type in (NotaType.ORIGINAL, NotaType.REPLY) and self.ref is not None:
            raise ValueError(f"a {self.type} has no ref")
        if self.type is NotaType.REPOST and (self.text is not None or self.themes):
            raise ValueError("a repost carries neither text nor themes")
        if self.type is not NotaType.REPOST and self.text is None:
            raise ValueError("needs text")
        return self


class Theme(StrictModel):
    id: Slug
    name: Localized
    description: Localized


class Circle(StrictModel):
    id: Slug
    name: Localized
    description: Localized


class ConnectionKind(StrEnum):
    INFLUENCE = "influence"
    RECEPTION = "reception"


class Connection(StrictModel):
    """A documented historical relation. Fictional encounters are derived from Notae, never stored here."""

    source: Slug = Field(alias="from")
    target: Slug = Field(alias="to")
    kind: ConnectionKind
    note: Localized

    model_config = ConfigDict(extra="forbid", frozen=True, populate_by_name=True)


class Salon(StrictModel):
    id: Slug
    question: Localized
    intro: Localized
    contributions: list[NotaId] = Field(min_length=2)
    themes: list[Slug] = []


class FeaturedSelection(StrictModel):
    notae: list[NotaId] = Field(min_length=1)
    note: Localized


class Featured(StrictModel):
    """Editorial picks for the home page: one conversation shown in order and a few quotes."""

    conversation: FeaturedSelection
    quotes: FeaturedSelection
