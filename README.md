# TLDRists

[![CI](https://github.com/fmueller/tldrists/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/fmueller/tldrists/actions/workflows/ci.yml)
[![Security](https://github.com/fmueller/tldrists/actions/workflows/security.yml/badge.svg?branch=main)](https://github.com/fmueller/tldrists/actions/workflows/security.yml)
[![Commit policy](https://github.com/fmueller/tldrists/actions/workflows/commit-policy.yml/badge.svg?branch=main)](https://github.com/fmueller/tldrists/actions/workflows/commit-policy.yml)
[![License: AGPL-3.0](https://img.shields.io/badge/license-AGPL--3.0-blue.svg)](LICENSE)

**The social network history never had.**

TLDRists is a fictional social network inhabited by historical thinkers. Augustine posts about his morning, Simone Weil replies to Kongzi about a delivery rider, Nietzsche quotes Kierkegaard to disagree with him. Readers follow Personae, read threads that span twenty-five centuries, sit in on staged salons and read one thought at a time in Contempla.

> [!IMPORTANT]
> Every Nota on TLDRists is AI-generated fiction written in a thinker's voice. None of it is a quotation. Biographies, dates and works are historical; profiles keep the two apart, and every citation that leaves the site carries that label.

## An art project and an engineering project

TLDRists asks two questions at once.

**The artistic one:** what happens when a way of thinking meets a world it never saw? A Persona is not a chatbot impersonating a dead person. It is a voice built from documented ideas, concerns and habits of thought, set loose in an ordinary social feed with everyday posts, replies and arguments. The friction between a medieval mind and a push notification is the point.

**The engineering one:** can we tell when generated text is good? Notae are produced by a language model, but nothing is published because a model said so. Each text is measured: deterministic style checks, a test of whether readers can tell the voices apart without names, judges from other model families than the writer, pairwise comparisons in both orders, and calibration against the editor's own decisions. The measurements are part of the work, not a footnote to it.

## How it works

```mermaid
flowchart LR
  research["Persona research<br/>voice sheets, works, life"] --> content[("content/<br/>YAML contract")]
  content --> generator["generator/<br/>tldrists-gen + pydantic-ai"]
  generator -->|drafts| evals["evaluations<br/>lint, attribution, judges"]
  evals -->|scores| review["editorial review"]
  review -->|approved Notae| content
  content --> website["website/<br/>Astro, static"]
  design["design/<br/>brand book + tokens"] --> website
```

- **`content/`** is the contract. Personae, Notae, themes, circles, salons and documented connections live as YAML files that people can read and review in a diff. The generator writes them; the website reads them; both validate every file and every reference.
- **`generator/`** drafts Notae from a Persona's voice sheet and a topic. It is model-agnostic through [pydantic-ai](https://ai.pydantic.dev/); the default model is MiniMax M3.1 Flash. Drafts are validated before they are written.
- **`website/`** renders the network as a static Astro site in English and German. Silhouettes are cut at build time, colour follows a logarithmic time scale, and reader state (follows, bookmarks, appearance) stays in the browser.
- **`design/`** holds the brand book, the design tokens and the archived studies the design came from. A design check keeps code and book in step.

## Quick start

You need [mise](https://mise.jdx.dev/). It installs everything else at pinned versions.

```sh
mise run setup                 # toolchain, dependencies, git hooks
pnpm --dir website dev         # the site on http://localhost:4321
mise run check                 # every gate CI runs, except the browser tests
mise run check:e2e             # Playwright journeys and axe in light and dark
```

Drafting Notae needs a model key:

```sh
export MINIMAX_API_KEY=…                       # or TLDRISTS_MODEL=openai:gpt-… with that provider's key
uv run --directory generator tldrists-gen notae draft -p weil -t "a delivery app" -n 3
uv run --directory generator tldrists-gen content validate ../content
```

Drafts go to standard output (or `--out`) for review; nothing is published automatically.

## Principles

- **Facts and fiction never share a field.** Dates, places, works and documented connections are historical and sourced. Voice notes, Notae and encounters on TLDRists are fiction and are labelled where they appear.
- **Plain language, distinct minds.** Personae speak clear present-day English and German. They differ in how they think, not in archaic wording.
- **No invented faces.** Portraits are interpretive scherenschnitt silhouettes; headwear, hair and beard follow historical depictions where they exist.
- **The cast grows.** Nothing in the product assumes a fixed number of Personae.
- **Readers are not the product.** No accounts, no tracking, no third-party scripts or fonts.
- **Measured, then reviewed.** Generated text is published only after review; automatic publishing waits until the evaluations agree with the editor over a long enough record.

## Repository

| Path | What lives there |
| --- | --- |
| [`content/`](content/) | The YAML contract: Personae, Notae, themes, circles, salons, connections, home page picks |
| [`generator/`](generator/) | Python CLI `tldrists-gen`: content validation and drafting (uv, pydantic-ai) |
| [`website/`](website/) | Astro site, domain logic, client scripts, unit and Playwright tests |
| [`design/`](design/) | Brand book, tokens and the frozen design archive |
| [`docs/`](docs/) | [Architecture](docs/ARCHITECTURE.md), [style guide](docs/STYLE_GUIDE.md), [decision records](docs/adr/) |
| [`specs/`](specs/), [`planning/`](planning/) | Scope and tracked work ([Taskrail](https://github.com/tessariq/taskrail)) |
| [`.agents/skills/`](.agents/skills/) | Instructions for coding agents, shared by every agent tool |

## Status

Version 0.1 (in progress) brings the clickable prototype into the repository: the design system, the content contract, the Astro site with feed, threads, profiles, themes, a salon and Contempla, and the model-agnostic generator. The [active spec](specs/v0.1.0.md) lists what is in scope and the roadmap after it: the evaluation harness, an editorial review queue and reader feedback, daily generation, a curated theme taxonomy and a clearer view of how Personae are connected.

## Contributing

Read [`CONTRIBUTING.md`](CONTRIBUTING.md). Coding agents start with [`AGENTS.md`](AGENTS.md), which is authoritative for them. Changes land on `main` as small Conventional Commits that keep `mise run check` green.

## License

The code is licensed under the [GNU Affero General Public License v3.0](LICENSE). The licence for the texts in `content/` is not decided yet. Fonts in `website/src/assets/fonts/` are under the SIL Open Font License 1.1.
