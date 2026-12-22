import { mkdir, rm, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
import { loadContent } from '../src/content/load'
import type { Persona } from '../src/content/schema'
import { mixOklab } from '../src/domain/colour'
import { renderAvatarSvg, type AvatarColours } from '../src/domain/silhouette'
import { createTimeScale, timeMix, type TimeScale } from '../src/domain/time'
import { tokenColour } from '../src/pwa/manifest'

/**
 * `pnpm avatars` draws every silhouette into `src/generated/avatars/`
 * (gitignored; dev, build and typecheck run it first): one sheet per theme
 * with all small avatars side by side, one framed portrait per Persona and
 * theme for the profiles, and the stylesheet that places them. Images keep
 * page changes fast; the same silhouettes as SVG cost thousands of polygons
 * per page.
 */

const TARGET = fileURLToPath(
  new URL('../src/generated/avatars', import.meta.url),
)
const THEMES = ['light', 'dark'] as const
type Theme = (typeof THEMES)[number]

/** Three device pixels per CSS pixel for the largest avatar of each kind. */
const SMALL_PIXELS = 56 * 3
const PORTRAIT_PIXELS = 104 * 3
/** Drawn larger and scaled down, so the seams between facets stay fine. */
const OVERSAMPLING = 4

function coloursFor(
  persona: Persona,
  scale: TimeScale,
  theme: Theme,
): AvatarColours {
  const { first, second, share } = timeMix(scale, persona.born)
  return {
    tone: mixOklab(
      tokenColour(first, theme),
      tokenColour(second, theme),
      share,
    ),
    paper: tokenColour('avatar-paper', theme),
    ink: tokenColour('avatar-ink', theme),
    // Tone and ink are both dark in the light theme, so the fills alone
    // barely differ; a faint paper line keeps the cut visible there.
    seamOpacity: theme === 'light' ? 0.24 : 0,
  }
}

function draw(
  persona: Persona,
  colours: AvatarColours,
  options: { size: number; framed: boolean },
): Promise<Buffer> {
  const svg = renderAvatarSvg(persona, colours, {
    ...options,
    size: options.size * OVERSAMPLING,
  })
  return sharp(Buffer.from(svg))
    .resize(options.size, options.size)
    .png()
    .toBuffer()
}

function stylesheet(personae: Persona[]): string {
  function images(theme: Theme): string {
    return [
      `.avatar { background-image: url('./sheet-${theme}.webp'); }`,
      ...personae.map(
        ({ slug }) =>
          `.avatar.is-framed.avatar-of-${slug} { background-image: url('./${slug}-${theme}.webp'); }`,
      ),
    ].join('\n')
  }
  const step = 100 / Math.max(1, personae.length - 1)
  return `/* Written by \`pnpm avatars\` (tools/avatars.ts). Do not edit. */

.avatar { background-size: ${personae.length * 100}% 100%; }
${personae.map(({ slug }, index) => `.avatar-of-${slug} { background-position: ${Number((index * step).toFixed(4))}% 0; }`).join('\n')}
.avatar.is-framed { background-size: 100% 100%; background-position: 0 0; }

${images('light')}
@media (prefers-color-scheme: dark) {
${images('dark')}
}

/* light-dark() takes colours only, so a registered colour reports which
   scheme is really in use. That covers the appearance switch and hosts that
   force a scheme on the page, where the media query above would be wrong. */
@property --avatar-scheme {
  syntax: '<color>';
  inherits: true;
  initial-value: white;
}
:root { --avatar-scheme: light-dark(white, black); }
@container style(--avatar-scheme: white) {
${images('light')}
}
@container style(--avatar-scheme: black) {
${images('dark')}
}
`
}

async function main() {
  const personae = [...loadContent().personae].sort((left, right) =>
    left.slug.localeCompare(right.slug),
  )
  const scale = createTimeScale(personae)
  await rm(TARGET, { recursive: true, force: true })
  await mkdir(TARGET, { recursive: true })
  for (const theme of THEMES) {
    const cells = await Promise.all(
      personae.map((persona) =>
        draw(persona, coloursFor(persona, scale, theme), {
          size: SMALL_PIXELS,
          framed: false,
        }),
      ),
    )
    await sharp({
      create: {
        width: SMALL_PIXELS * personae.length,
        height: SMALL_PIXELS,
        channels: 4,
        background: { r: 0, g: 0, b: 0, alpha: 0 },
      },
    })
      .composite(
        cells.map((input, index) => ({
          input,
          left: index * SMALL_PIXELS,
          top: 0,
        })),
      )
      .webp({ quality: 88 })
      .toFile(join(TARGET, `sheet-${theme}.webp`))
    for (const persona of personae) {
      const portrait = await draw(persona, coloursFor(persona, scale, theme), {
        size: PORTRAIT_PIXELS,
        framed: true,
      })
      await sharp(portrait)
        .webp({ quality: 88 })
        .toFile(join(TARGET, `${persona.slug}-${theme}.webp`))
    }
  }
  await writeFile(join(TARGET, 'avatars.css'), stylesheet(personae))
  console.log(`drew ${personae.length} silhouettes in ${THEMES.length} themes`)
}

await main()
