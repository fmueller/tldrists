import { mkdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from '@playwright/test'
import { readTokens } from './design/tokens-css'

/**
 * `pnpm icons` renders the app icons in public/icons/ from the compact
 * wordmark ("T" in Playfair Display 700 with the petrol italic "r"), in the
 * light theme's colours. The PNGs are committed, because building them needs
 * a browser. Run it again after changing the wordmark, the fonts or the
 * background, text or primary colour.
 *
 * Without a downloaded Chromium, set PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH.
 */

const website = fileURLToPath(new URL('../', import.meta.url))
const fonts = join(website, 'src/assets/fonts')
const target = join(website, 'public/icons')

interface IconSpec {
  file: string
  size: number
  /** Share of the canvas the letters may fill; maskable icons keep a safe zone. */
  scale: number
  rounded: boolean
}

export const ICONS: IconSpec[] = [
  { file: 'icon-192.png', size: 192, scale: 0.62, rounded: false },
  { file: 'icon-512.png', size: 512, scale: 0.62, rounded: false },
  { file: 'maskable-512.png', size: 512, scale: 0.46, rounded: false },
  { file: 'apple-touch-icon.png', size: 180, scale: 0.58, rounded: false },
]

function fontFace(family: string, file: string, style: string, weight: number) {
  const data = readFileSync(join(fonts, file)).toString('base64')
  return `@font-face{font-family:'${family}';font-style:${style};font-weight:${weight};src:url(data:font/woff2;base64,${data}) format('woff2')}`
}

function colour(name: string): string {
  const token = readTokens().color.tokens.find((entry) => entry.name === name)
  if (!token) throw new Error(`no colour token ${name}`)
  return token.value.light
}

function page(spec: IconSpec): string {
  const fontSize = Math.round(spec.size * spec.scale)
  return `<!doctype html><html><head><style>
${fontFace('Playfair Display', 'playfair-display-latin-700-normal.woff2', 'normal', 700)}
${fontFace('Playfair Display', 'playfair-display-latin-400-italic.woff2', 'italic', 400)}
html,body{margin:0;width:${spec.size}px;height:${spec.size}px;background:${colour('background')}}
body{display:grid;place-items:center;font-family:'Playfair Display';font-weight:700;font-size:${fontSize}px;line-height:1;color:${colour('text')};letter-spacing:-0.02em}
em{font-style:italic;font-weight:400;color:${colour('primary')};margin-left:0.02em}
span{transform:translateY(-0.04em)}
</style></head><body><span>T<em>r</em></span></body></html>`
}

async function main() {
  mkdirSync(target, { recursive: true })
  const executablePath = process.env['PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH']
  const browser = await chromium.launch(
    executablePath ? { executablePath } : {},
  )
  for (const spec of ICONS) {
    const tab = await browser.newPage({
      viewport: { width: spec.size, height: spec.size },
      deviceScaleFactor: 1,
    })
    await tab.setContent(page(spec))
    await tab.evaluate(() => document.fonts.ready)
    await tab.screenshot({
      path: join(target, spec.file),
      omitBackground: false,
    })
    await tab.close()
    console.log(`wrote public/icons/${spec.file}`)
  }
  await browser.close()
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await main()
