# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

Release notes are extracted from the section matching the release tag, so every
tag must have a non-empty `## [<version>]` section here before it is pushed. The
release workflow refuses to publish otherwise.

## [Unreleased]

### Added

- Repository foundation: mise tasks for both stacks, lefthook guards for
  commit messages, author identity, formatting, lint and types, a commit
  policy workflow, tagged releases, Taskrail specs and tasks, architecture
  decision records and skills for coding agents.
- Design system in `design/`: brand book, tokens with contrast tables
  checked against both themes, self-hosted brand fonts and a frozen archive
  of the prototype and design studies. A design check runs as a unit test,
  a pre-commit hook and in CI.
- Content contract in `content/`: Personae with historical facts, voice
  notes and voice sheets kept apart, Notae with stable ids, themes,
  circles, a salon, documented connections and editorial picks for the
  home page. Both the generator and the website validate every file and
  reference.
- Astro website in English and German: home page, feed with filters kept
  in the URL, Nota threads, Persona directory with the time strip,
  profiles with works and historical context, themes, salons, Contempla,
  saved items and an about page. Silhouettes are cut at build time and
  coloured by a logarithmic time scale.
- Follows, bookmarks and appearance stay in the browser, survive corrupt
  stored data and apply before the first paint.
- Copying a Nota copies a citation labelled as fiction with its permalink.
- The site can be installed as an app on phones and desktops and opens
  pages already visited without a connection; other pages show an offline
  notice.
- Pages change with a short fade while the navigation stays in place,
  unless the reader asks for reduced motion.
- CI for the generator, the website, Playwright journeys with axe in light
  and dark, the guard suites, and a security workflow that audits
  dependencies and workflows.

### Changed

- The generator drafts Notae through pydantic-ai with any provider; the
  default model is MiniMax M3.1 Flash. It runs on Python 3.15.
- Prompts and Persona data from the former private repository live here;
  CI no longer needs a personal access token.
- Copy no longer names a fixed number of Personae.
- Contempla starts with the newest Nota, like the feed.

### Fixed

- Silhouettes show on iPhones and iPads instead of dark discs.
- The appearance switch works when the site runs inside another page that
  sets its own theme.
- Contempla's title and long Notae stay inside their box on tablets, and
  avatars in threads fit their column on phones.
- Middle dots between words have even space on both sides again.
- The low-poly facets of the silhouettes show in light mode again.
- Page changes are much faster and smoother on tablets and phones:
  silhouettes are images now, and only the visible part of a page fades.
- Stacked Personae on the time strip are easier to tap.

### Removed

- The Hugo site.

### Security

- Actions are pinned to commit SHAs and check out without persisted
  credentials. Dependabot waits seven days before proposing a new release.
- `css-what` is raised to 8.1 for the stack exhaustion advisories
  GHSA-2xp8-p559-r942 and GHSA-9j36-46c5-8qff.
