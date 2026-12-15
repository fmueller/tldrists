# 0005: The design system lives in the repository

Status: accepted (2026-12-15)

## Context

The design was worked out with Felix in claude.ai artifacts: two rounds of studies and a clickable prototype. Agents in other sessions cannot read those artifacts, and nothing noticed when code drifted from the design. The original brand brief also named fonts the studies later dropped (IBM Plex Sans, Fira Mono).

## Decision

`design/` is the source of truth: the brand book `design/README.md`, `design/tokens.json`, and the archive `design/archive/` with the original briefs, the studies and the prototype, frozen by SHA-256 in a manifest. There is no claude.ai design system artifact to keep in sync; the repository is the only copy.

`website/src/styles/tokens.css` is generated from the tokens. `pnpm design check` runs as a unit test, a pre-commit hook and in CI. It fails when a contrast ratio in the brand book no longer matches the tokens, when an allowed text pair drops below 4.5:1 in either theme, when the brand book names a custom property that does not exist, when an archived file changes or a file is added without the manifest, when site styles hard-code a colour, font family or shadow, when a font loads from another host, and when a font token's family is not declared by the site. The brand fonts (Playfair Display, Literata, Overpass with corrected metrics) are self-hosted.

## Consequences

- Design changes go through commits, the check and Felix's approval (skill `design-change`).
- The archived HTML loads Google Fonts and carries German working labels; it is never served and the site check does not cover it.
