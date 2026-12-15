# 0007: A model-agnostic generator with MiniMax as default

Status: accepted (2026-12-15)

## Context

The old generator called a local Ollama model directly. Felix wants to use his MiniMax subscription now and keep the freedom to compare or switch models, and evaluations need judges from other model families than the writer (0009).

## Decision

The generator uses [pydantic-ai](https://ai.pydantic.dev/) as the model port. A model is named as `<provider>:<model>`; the default is `minimax:MiniMax-M3.1-Flash` through MiniMax's OpenAI-compatible endpoint, overridable with `--model` or `TLDRISTS_MODEL`. Keys come from the environment (`MINIMAX_API_KEY`, or the provider's own variable). Structured output is validated with Pydantic before anything is written.

The generator runs on Python 3.15, the newest stable Python, with every dependency available for it.

## Consequences

- Tests use pydantic-ai's `TestModel` and never call a provider.
- Switching the writer model is a configuration change; evaluations make the effect visible.
