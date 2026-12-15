# Design archive

Frozen records of how the TLDRists design was found. They are history, not instructions: when the archive and `design/README.md` disagree, the brand book wins.

| File | What it is |
| --- | --- |
| `brand-spec-2026-10.md` | The original brand and visual design brief. Superseded where the brand book decided otherwise (for example IBM Plex Sans and Fira Mono were dropped, and Overpass now carries the interface). |
| `product-spec-2026-10.md` | The original product brief for the first prototype (Hugo, vanilla TypeScript). The stack moved to Astro (docs/adr/0004). |
| `studies-1-type-and-avatars.html` | Design study, round 1: type roles in real interface fragments and the first avatar directions. |
| `studies-2-overpass-and-silhouettes.html` | Design study, round 2: Overpass metric overrides, scherenschnitt silhouettes with low-poly facets and the logarithmic time scale. |
| `prototype-v2.html` | The clickable prototype, version 2. The Astro site was ported from it. Open it in a browser; it is self-contained. |

The studies and the prototype were built as claude.ai artifacts during the design interviews. Their working labels are partly German, and they load fonts from Google Fonts; neither applies to the site.

Files are kept byte for byte and listed with their SHA-256 in `manifest.json`. `pnpm --dir website design check` fails when one changes. To add a new record, copy the file here and run `pnpm --dir website design archive <file> "<what it is>"`.
