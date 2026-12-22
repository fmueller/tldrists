# 0004: Astro for the website, static first

Status: accepted (2026-12-15)

## Context

The first website was a Hugo skeleton; the prototype that Felix approved was vanilla TypeScript in one HTML file. The site needs typed components shared across many page types, build-time data from YAML, two languages, small client scripts and, later, server endpoints for an admin review queue and reader feedback.

## Decision

Astro with TypeScript in `website/`. Pages are prerendered. English lives at the root and German under `/de/`; routes come from one module (`src/domain/routes.ts`), and every page knows its counterpart in the other language. Interactive behaviour is a handful of client scripts that enhance rendered HTML: filters, tabs, follow and bookmark buttons, Contempla's keyboard control. There is no client framework.

Content is read from `content/` at build time (0006). Silhouette avatars are generated at build time into one SVG sprite. (Amended 2026-12-15: each page now inlines the symbols it uses, because Safari ignores clip paths inside an external sprite. Amended 2026-12-22: silhouettes are WebP images drawn before each build, because thousands of inline polygons made page changes slow on an iPad.)

## Considered options

- Hugo: fast and simple, but its templates are untyped, the domain logic would live in Go templates, and server endpoints would need a second application.
- A single-page application: the prototype worked this way, but it needs JavaScript for every page and gives search engines and readers without JavaScript nothing.
- Next.js or SvelteKit: more runtime than a mostly static site needs.

## Consequences

- When the review backend arrives, Astro server endpoints run on a Node container with Postgres in the EU; static pages stay static.
- The page budget (`pnpm budget`) keeps client JavaScript small.
