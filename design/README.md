# TLDRists brand book

This folder is the source of truth for how TLDRists looks (docs/adr/0005-design-system-in-the-repository.md). Code follows it; it never follows code.

- `tokens.json`: colours, type families, spacing, radii, durations and layout sizes. `pnpm --dir website tokens` writes `website/src/styles/tokens.css`; never edit that file by hand.
- `archive/`: the prototype, the design studies and the original briefs the design came from. Frozen; see `archive/README.md`.
- `pnpm --dir website design check` keeps this book, the tokens, the archive and the site's styles in line. It runs as a unit test, a pre-commit hook and in CI.

Agents building UI load the `design-system` skill; agents changing the design itself load `design-change`.

## Idea

TLDRists is a social network where historical thinkers post, reply and meet. The design holds one tension and keeps both sides of it:

- **The platform is contemporary.** Feeds, profiles, threads, handles and icons behave like a social network people already know.
- **The content is literary.** Typography, restraint and a quiet palette tell the reader that the thoughts deserve attention.
- **The fiction is visible.** Every Nota is invented. The design never pretends otherwise: the fiction label, the attribute line and the editorial notes are part of the brand, not small print.

### Principles

1. **Social first, editorially refined.** Familiar patterns where they help orientation; editorial care in type and spacing.
2. **Content is the main visual element.** No decoration competes with the text of a Nota.
3. **Historical without historicism.** No parchment, no blackletter, no coats of arms. History shows in the time scale, the silhouettes and the words.
4. **Familiar where useful, experimental where meaningful.** The feed is conventional. Contempla, salons and the time strip may experiment.
5. **Restraint over decoration.** One shadow, hairline borders, modest radii, three accent colours.

### Avoid

- SaaS dashboard looks: big shadowed cards, large radii everywhere, gradient buttons.
- A purely academic or institutional website.
- Manuscript or parchment themes; neon AI gradients on dark backgrounds.
- Generic system or Inter typography in place of the three families below.
- Engagement counters, fake metrics, follower numbers.
- Cartoon or fantasy portraits, robot heads, neural-network motifs.
- A homepage that reads like a startup landing page.

## Colour

Warm antique white and warm charcoal carry the page. Three accents have fixed jobs:

| Accent | Token | Job |
| --- | --- | --- |
| Petrol | `--color-primary` | Links, active navigation, selected filters, focus rings, hashtags. The only interactive colour. |
| Olive | `--color-olive` | Circles and thematic groupings. Text in olive uses `--color-olive-text`. |
| Burgundy | `--color-burgundy` | Editorial emphasis, sparingly: eyebrows, the fiction label, salons. Never interactive. |

### Time scale

Each Persona has a tone on a logarithmic time scale from umbra (oldest) through olive to petrol (most recent): `--color-time-old`, `--color-time-mid`, `--color-time-new`. The website computes the tone from the Persona's birth year, so a new Persona needs no colour decision. The tone colours the silhouette facets, the time strip and the dot before a lifespan. It is a reading aid; it never carries information alone (the dates are always written).

### Themes

Light and dark are both first-class. The site follows the system setting; the settings sheet can force either. `tokens.css` defines every colour with `light-dark()`; the appearance switch sets `data-appearance` on the root element, which sets `color-scheme`. It never uses `data-theme`, because hosts such as the claude.ai viewer set that attribute themselves. Check every screen in both themes.

### Allowed text pairings

Each pair reaches at least 4.5:1 in both themes. Ratios are WCAG 2 contrast, rounded to one decimal; the design check recomputes them from `tokens.json`.

| Background | Text | Light | Dark |
| --- | --- | --- | --- |
| background | text | 16.5:1 | 12.3:1 |
| background | text-secondary | 6.8:1 | 8.1:1 |
| background | text-muted | 5.3:1 | 5.6:1 |
| background | primary | 5.4:1 | 6.4:1 |
| background | olive-text | 5.8:1 | 7.0:1 |
| background | burgundy | 7.0:1 | 5.4:1 |
| background | time-old | 7.9:1 | 6.4:1 |
| background | time-mid | 5.8:1 | 7.0:1 |
| background | time-new | 5.4:1 | 6.4:1 |
| surface | text | 17.3:1 | 10.6:1 |
| surface | text-secondary | 7.1:1 | 7.0:1 |
| surface | text-muted | 5.6:1 | 4.8:1 |
| surface | primary | 5.6:1 | 5.5:1 |
| surface | burgundy | 7.3:1 | 4.7:1 |
| surface-muted | text | 15.2:1 | 9.6:1 |
| surface-muted | primary | 4.9:1 | 5.0:1 |
| surface-hover | text | 14.5:1 | 8.9:1 |
| surface-hover | primary | 4.7:1 | 4.6:1 |
| primary | on-primary | 5.7:1 | 6.8:1 |
| primary-subtle | primary | 4.9:1 | 4.6:1 |
| primary-subtle | text | 15.0:1 | 8.9:1 |
| olive-subtle | olive-text | 5.3:1 | 4.8:1 |
| burgundy-subtle | burgundy | 6.2:1 | 4.8:1 |
| burgundy-subtle | text | 14.7:1 | 10.9:1 |
| avatar-paper | text | 15.1:1 | 8.4:1 |

### Forbidden for text

These pairs fall below 4.5:1 in at least one theme. Use them for fills, lines and decoration only.

| Background | Text | Light | Dark |
| --- | --- | --- | --- |
| surface-muted | text-muted | 4.9:1 | 4.4:1 |
| surface-hover | text-muted | 4.7:1 | 4.0:1 |
| background | olive | 4.4:1 | 7.0:1 |
| background | border-strong | 1.6:1 | 2.4:1 |

In practice: metadata inside a hovered row switches to `--color-text-secondary`; olive text always uses `--color-olive-text`.

## Typography

Three families, all served from the site's own domain:

| Role | Token | Family | Used for |
| --- | --- | --- | --- |
| Brand | `--font-brand` | Playfair Display 700, italic 400 | Wordmark, page titles, Persona names on profiles, salon and Contempla titles. |
| Reading | `--font-reading` | Literata 400, 600, italic | Nota text, summaries, history, works, editorial notes. |
| Interface | `--font-ui` | Overpass 400 to 700 | Navigation, names and handles in the feed, timestamps, buttons, tags, labels. |

- Overpass sits high in its em box. The site loads it with `ascent-override: 96%`, `descent-override: 30%` and `line-gap-override: 0%` so it centres in buttons and pills next to the other faces. Keep those values when changing the font files.
- Body text in the feed: Literata 16.5 px, line height 1.55. Contempla: Literata from 24 px up to 34 px, set with `clamp()`. Metadata: Overpass 13 to 13.5 px, never below 12 px.
- Running text stays within `--layout-reading-measure`.
- No fourth family. A monospace face is not part of the brand.
- German and English share every size and layout; nothing is sized around English word lengths.

## Wordmark

"TLDRists" set in Playfair Display 700, `--color-text` on `--color-background`. No symbol, no robot, no crest. The favicon is the letter T in the same face. The app icon (home screen, installed app) is "Tr": the "T" in 700 and an italic "r" in `--color-primary` on `--color-background`, in the light colours for both themes (approved by Felix, 2026-12-15). `pnpm --dir website icons` renders it.

## Layout

- Desktop: left navigation, central feed of `--layout-feed-width`, right context rail of `--layout-rail-width`.
- Tablet: navigation collapses to an icon rail; the context rail drops below 1100 px.
- Phone: compact top bar (`--layout-topbar-height`), full-width feed, bottom navigation (`--layout-bottom-nav-height`), settings as a bottom sheet.
- Spacing comes from the 4 px scale (`--space-1` to `--space-12`). Dense social UI uses `--space-3` to `--space-5`; Contempla uses `--space-8` and up.
- Every tap target is at least `--layout-target-min`.

## Components

- **Surfaces** are flat. Feed items are separated by `--color-border` hairlines, not boxes. Raised panels (quoted Notae, rail blocks) use `--color-surface` and `--radius-lg`.
- **Radii:** `--radius-sm` for focus rings and small tags, `--radius-md` for inputs, `--radius-lg` for panels, `--radius-pill` for avatars, chips and pills.
- **Shadow:** `--color-shadow` only, only for toasts and the settings sheet. `--color-backdrop` sits behind the sheet. Rings drawn with `box-shadow` (no offset, no blur, only a spread) are outlines, not shadows: they separate stacked avatars and mark the current salon step.
- **Nota:** silhouette, name (Overpass 600), handle and relative time (Overpass, `--color-text-muted`), text (Literata), optional reply or quote context, action row. Reply and repost icons navigate to the thread or the quoted Nota. Their small counts are navigation hints; there are no likes, follower numbers or other engagement metrics.
- **Icons:** one outline set, 1.75 px stroke at 20 px, round caps. No emoji in the interface, no filled icons next to outline icons.
- **Tags:** hashtags in `--color-primary`; circles as olive chips (`--color-olive-subtle` fill, `--color-olive-text` text).
- **Fiction label:** burgundy eyebrow on `--color-burgundy-subtle`. It appears on every profile, every shared quote and the about page.
- **Focus:** 2 px `--color-primary` outline with 2 px offset on every interactive element.

## Silhouettes

Personae appear as scherenschnitt silhouettes: a cut-paper profile in ink, filled with muted low-poly facets in the Persona's time tone, on `--color-avatar-paper`. In light mode a faint paper line separates the facets, because the dark tone and the ink alone barely differ there; dark mode needs no line. The silhouette is interpretive on purpose; it does not claim to show what anyone looked like. Small avatars hide the frame; profile headers show it. Every silhouette has a text alternative naming the Persona.

The attribute line under a silhouette (an object or symbol linked to the Persona) says in words what it stands for; the profile explains whether the attribute is traditional or our invention.

## Special experiences

- **Salons** are curated conversations: an editorial introduction, clear participants, contributions in order. Burgundy frames the salon; the rest of the page is the normal feed language.
- **Contempla** is one Nota at a time: almost no chrome, large Literata, previous and next. It links back into profiles, threads and themes so a reader can leave the quiet view without searching.
- **Time strip:** a horizontal strip of lifespans on the logarithmic time scale. Historical dates are always distinct from the fictional relative timestamps of Notae.

## Motion

- Durations: `--duration-small` for hovers, `--duration-component` for menus and sheets, `--duration-view` for view changes.
- Page changes use cross-document view transitions so the site feels like an app: the visible part of the page cross-fades over `--duration-view` (160 ms), and the navigation, identical on both pages, seems to stay in place. Never give a tall element such as the main column its own `view-transition-name`: the browser captures its full height, which stalls an iPad. Browsers without view transitions show a short fade on load instead. (Felix, 2026-12-22)
- No bouncing, parallax or constantly moving decoration.
- With `prefers-reduced-motion: reduce`, transitions drop to none; everything stays usable.

## Accessibility floor

- WCAG 2.2 AA in both themes; axe runs on every page in light and dark in the end-to-end tests.
- Real links and buttons; visible focus; labels on every control.
- Colour never carries information alone: dates next to time tones, text next to icons in the settings sheet, line styles next to colours in connection views.
