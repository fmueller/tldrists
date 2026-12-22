# Architecture

How TLDRists is built, where things live and why. Decisions are recorded in [`docs/adr/`](adr/); scope in the active spec under [`specs/`](../specs/).

## Overview

```mermaid
flowchart TB
  subgraph repo[Repository]
    content[(content/ YAML)]
    design[design/ brand book, tokens, archive]
    subgraph gen[generator/ Python 3.15]
      cli[cli.py Typer]
      models[content/ Pydantic models + reference checks]
      drafting[generation/ drafting with pydantic-ai]
    end
    subgraph web[website/ Astro + TypeScript]
      schema[src/content schema.ts + load.ts]
      domain[src/domain pure rules]
      views[src/views, components, layouts]
      scripts[src/scripts client enhancements]
      tools[tools/ design check, page budget]
    end
  end
  provider[(Model provider<br/>MiniMax by default)]
  cli --> models --> content
  cli --> drafting --> provider
  drafting -->|validated drafts| content
  content --> schema --> domain --> views
  design -->|tokens.css| views
  tools -.checks.-> design
  views -->|static HTML| dist[(website/dist)]
  scripts -.enhance.-> dist
```

## Content contract

`content/` is the only thing the two stacks share (docs/adr/0006).

| File | Holds |
| --- | --- |
| `personae/<slug>.yaml` | Facts (dates, place, traditions, works with links, life stations, circles), the attribute, silhouette parameters, the voice note shown on the profile and the voice sheet used as prompt material |
| `notae/<ULID>.yaml` | One Nota: author, type (original, reply, quote, repost), fictional timestamp, themes, parent or ref, salon, English and optional German text |
| `themes.yaml`, `circles.yaml` | Hashtag themes and the circles that group Personae |
| `connections.yaml` | Documented historical relations (influence, reception) with a sourced note |
| `salons/<id>.yaml` | A staged conversation: question, introduction, contributions in order, themes |
| `featured.yaml` | Editorial picks for the home page |

Validation runs on both sides. `generator/src/tldrists_generator/content/` (Pydantic) backs `tldrists-gen content validate`, which runs in `mise run check` and the pre-commit hook. `website/src/content/schema.ts` (Zod) and `website/src/domain/library.ts` (`checkReferences`) run during every build, so a broken reference stops the build.

## Website

- **Routing:** `src/pages/[...lang]/…` renders each page type for every language from one file; `[...lang]` is empty for English and `de` for German. `src/domain/routes.ts` builds every internal URL and maps a page to its counterpart in the other language.
- **Domain:** `src/domain/` holds pure functions: the library index and relations (threads, quotes, reposts, conversation partners, themes), the logarithmic time scale, feed filters, reader state, formatting and the silhouette generator. Nothing there imports Astro, the DOM or the file system, except `src/content/load.ts`, which reads the YAML.
- **Rendering:** `src/views/` holds one view per page type; `src/components/` the shared parts (Nota card, avatar, time strip, rail, navigation). `src/site.ts` loads and checks the content once per build.
- **Client scripts:** `src/scripts/app.ts` runs on every page (appearance, settings sheet, follow and bookmark buttons, citations, relative timestamps, clickable cards). Page scripts handle feed filters, the directory filter, profile tabs, the salon progress, Contempla's keyboard control and the saved page. They read copy from a JSON block the layout renders and never import content loading (guarded by `tests/unit/copy.test.ts`).
- **Reader state:** `localStorage` key `tldrists:v1` with follows, bookmarks and appearance. `src/domain/state.ts` sanitises whatever it finds; a corrupt or foreign value becomes an empty state. An inline script applies the appearance before the first paint.
- **Silhouettes:** `pnpm avatars` (`tools/avatars.ts`, run by `dev`, `build` and `typecheck`) draws every Persona from `src/domain/silhouette.ts` into `src/generated/avatars/` (gitignored): one WebP sheet per theme with all small avatars, a framed portrait per Persona and theme, and the stylesheet that places them. `Avatar.astro` renders a plain element with the Persona's class. Inline SVG looked the same but put about 150 polygons per avatar on a page, 8,500 in the feed, and made page changes slow on an iPad. A style query on `--avatar-scheme` picks the theme, because `light-dark()` takes colours only and a host may force a scheme that `prefers-color-scheme` does not report. The e2e suite checks the silhouettes in WebKit.
- **Appearance:** the switch sets `data-appearance` on the root element, never `data-theme`, and forces `color-scheme` so hosts that set their own theme (the claude.ai viewer) cannot override it.
- **Page transitions:** cross-document view transitions (`@view-transition`) cross-fade the visible part of the page. No element has its own `view-transition-name`; naming the main column made the browser capture its full height. Browsers without view transitions get a load animation; reduced motion turns both off.
- **Installable app:** `src/pages/manifest.webmanifest.ts` builds the web app manifest from the tokens; `pnpm icons` renders the app icons in `public/icons/` from the brand font. `public/sw.js` serves pages network first and hashed assets from a cache, and falls back to `/offline/` (or `/de/offline/`) for pages it never saw. `app.ts` registers it only on the real origin, not in the preview copy.
- **Styles:** `src/styles/tokens.css` is generated from `design/tokens.json`; `src/styles/global.css` is ported from the prototype; `src/styles/fonts.css` declares the self-hosted fonts.
- **Budgets:** `tools/budget.ts` fails the check when a page's HTML or script grows past its budget. The saved page renders every Nota hidden and shows the bookmarked ones; that is fine for the current cast and will need a data endpoint when the archive grows.

## Generator

- `cli.py` parses arguments and calls the modules; it holds no logic.
- `content/` loads `content/`, validates it and checks references (`models.py`, `library.py`).
- `generation/models.py` turns `<provider>:<model>` into a pydantic-ai model; MiniMax and Ollama use their OpenAI-compatible endpoints, other providers resolve through pydantic-ai. Missing keys fail with a clear error.
- `generation/drafting.py` builds the prompt from `prompts/nota-generator.yaml` and the Persona's facts and voice sheet, asks for structured output (`DraftText`) and turns drafts into Nota YAML with new ULIDs.

## Quality gates

| Gate | Where |
| --- | --- |
| Commit message, author identity, attribution | lefthook `commit-msg` and `pre-push`, `Commit policy` workflow |
| Ruff, mypy, pytest, content validation | lefthook `pre-commit`, `mise run check`, CI `generator` |
| Typecheck, ESLint, Prettier, Vitest, build, page budget | lefthook `pre-commit` (partly), `mise run check`, CI `website` |
| Design check (brand book, tokens, archive, site styles) | Vitest, lefthook `pre-commit`, CI |
| Playwright journeys, axe in light and dark, phone width | `mise run check:e2e`, CI `e2e` |
| Taskrail ledger and spec coverage | lefthook `pre-commit`, `mise run check`, CI `guards` |
| Dependency and workflow audit | `Security` workflow (pnpm audit, pip-audit, zizmor) |

## Later

The roadmap in the active spec adds an evaluation harness (docs/adr/0009), an admin review queue and reader feedback on Astro server endpoints with Postgres in the EU (tested with Testcontainers, docs/adr/0008), and daily generation from a scheduled workflow. Approved Notae keep landing in `content/`, so the static site stays the published form.
