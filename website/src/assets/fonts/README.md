# Brand fonts

Self-hosted WOFF2 files for the three brand families (design/README.md, "Typography"), taken from Fontsource 5.2: Playfair Display, Literata and Overpass, Latin and Latin Extended subsets. Each family is licensed under the SIL Open Font License 1.1; the licence texts are the `OFL-*.txt` files next to them.

`src/styles/fonts.css` declares the faces. Overpass carries metric overrides (`ascent-override: 96%`, `descent-override: 30%`, `line-gap-override: 0%`) so it centres in buttons and pills; keep them when replacing the files.

Overpass classes the middle dot (U+00B7) as a combining mark, which gives it no width in browsers. Two extra faces at the end of `fonts.css` take that one character from Literata; keep them unless a new Overpass release fixes its GDEF table. `tests/e2e/layout.spec.ts` checks the spacing.
