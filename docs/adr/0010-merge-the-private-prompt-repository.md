# 0010: The private prompt repository moves into this one

Status: accepted (2026-12-15)

## Context

`fmueller/tldrists-internal` held the Nota prompt and Persona notes. CI checked it out with a personal access token, contributors without access could not run the generator, and the prompt could not be reviewed next to the code that used it. TLDRists is an open art project; the prompts are part of the work.

## Decision

The prompt moves to `generator/prompts/`, the Persona material to `content/personae/`. CI no longer needs the token. After the move is verified, the private repository is deleted, with Felix's explicit confirmation.

## Consequences

- Prompt changes are reviewed like code and can be evaluated against the previous version.
- Nothing secret may be added to prompts; keys stay in the environment.
