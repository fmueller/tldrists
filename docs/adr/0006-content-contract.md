# 0006: Content is a YAML contract in content/

Status: accepted (2026-12-15)

## Context

The generator produces Notae and the website shows them. Both need the same Personae, themes and references, and an editor must be able to read and review every generated text before it appears.

## Decision

`content/` holds one YAML file per Persona (`personae/<slug>.yaml`), per Nota (`notae/<ULID>.yaml`) and per salon, plus lists of themes, circles and documented connections, and `featured.yaml` for the home page. Nota ids are ULIDs, so they sort by creation and never collide between generator runs.

Both sides validate the same shape: Pydantic models in the generator and Zod schemas in the website, changed in the same commit. Both check every reference (authors, parents, quotes, reposts, salon contributions, themes, connections, featured picks). The website reads the files directly at build time instead of through Astro content collections, because the files live outside `website/` and the domain code must be testable without Astro.

Each Persona separates historical facts (dates, places, works with links, life stations) from fictional characterisation (the voice note shown on the profile and the voice sheet used as prompt material). Fictional encounters are derived from Notae, never stored as facts.

## Considered options

- A database from the start: the review queue will need one (later spec), but files make every change reviewable in a diff and keep the static site independent of a running service.
- JSON: harder to read and review for long texts.
- Markdown with front matter: suits long prose, but most fields here are structured.

## Consequences

- When the review backend arrives, approved Notae are still exported to `content/`, so the site keeps building from files.
- English is the canonical language; a missing German text is allowed and shown with a labelled fallback.
