---
name: copy-edit
description: Use when changing any reader-facing text in TLDRists (interface strings, profiles, theme and salon texts, the about page, editorial notes) in English or German, or when editing a Nota by hand. Covers where copy lives, the style rules, the fact and fiction rules and which checks to run.
---

# Editing reader-facing copy

## Where text lives

| Text | File |
| --- | --- |
| Interface strings, labels, about page, client messages | `website/src/i18n/ui.ts` (same keys in `en` and `de`; client strings under `client`) |
| Persona facts, summary, history, stations, works, attribute, voice note | `content/personae/<slug>.yaml` |
| Notae | `content/notae/<ULID>.yaml` |
| Theme and circle names and descriptions | `content/themes.yaml`, `content/circles.yaml` |
| Salon question and introduction | `content/salons/<id>.yaml` |
| Home page picks and their notes | `content/featured.yaml` |
| Documented connections | `content/connections.yaml` |
| The brand book and docs | `design/README.md`, `docs/` |

`rg -n "<text>" website/src content` finds where a sentence lives.

## Rules

1. Read `docs/STYLE_GUIDE.md` first: plain present-day language, no dashes as punctuation, no "not X but Y", no stock words, never a fixed number of Personae.
2. Change English and German in the same edit. German must read naturally on its own; it is not a word-for-word translation.
3. Facts and fiction stay apart. A date, work, place or connection is changed only with a source checked by a person; never from memory and never because a model said so. Fiction is labelled where it appears.
4. A Persona's voice note and voice sheet shape every generated Nota. Changes to them are content decisions for Felix.
5. Notae are fiction in a real person's voice: no quotation or paraphrase of their famous sentences, at most 280 characters per language, no hashtags or emoji in the text.
6. Typography: ’ apostrophe; “…” in English, „…“ in German.

## After editing

- Last step on any copy you wrote: run the `unslop` skill over the changed text in each language.
- `uv run --directory generator tldrists-gen content validate ../content` for content changes; `pnpm --dir website vitest run tests/unit/copy.test.ts` for interface strings; then `mise run check`.
- Text that e2e tests assert (headings, buttons, labels): `mise run check:e2e` and update the expectations.
- Reader-visible changes go under `## [Unreleased]` in `CHANGELOG.md`.
