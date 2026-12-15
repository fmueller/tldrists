import { createHash } from 'node:crypto'
import { readdirSync, readFileSync } from 'node:fs'
import { join, relative } from 'node:path'
import {
  REPOSITORY_ROOT,
  customPropertyNames,
  readTokens,
  type TokensFile,
} from './tokens-css'

/**
 * Drift checks for the design system in design/ (docs/adr/0005).
 *
 * - The brand book's contrast tables match the colours in tokens.json, and
 *   allowed pairs really reach 4.5:1 in both themes.
 * - Every custom property the brand book names exists.
 * - The archive stays byte for byte as recorded in its manifest.
 * - The site's styles take colours, fonts and shadows from tokens, load
 *   fonts only from its own domain and load every family a token names.
 *
 * Each check takes contents, not paths, so the unit test can feed it a broken
 * copy and prove that the check fails.
 */

export const DESIGN_DIR = join(REPOSITORY_ROOT, 'design')
export const ARCHIVE_DIR = join(DESIGN_DIR, 'archive')
export const ARCHIVE_MANIFEST = join(ARCHIVE_DIR, 'manifest.json')
const SITE_SRC = join(REPOSITORY_ROOT, 'website/src')

const MIN_TEXT_CONTRAST = 4.5

type Theme = 'light' | 'dark'

export interface ArchiveManifest {
  description: string
  files: Record<string, { sha256: string; source: string; archivedAt: string }>
}

function colorOf(tokens: TokensFile, name: string, theme: Theme): string {
  const token = tokens.color.tokens.find((candidate) => candidate.name === name)
  if (!token) throw new Error(`unknown colour token "${name}"`)
  return token.value[theme]
}

function relativeLuminance(hex: string): number {
  const digits = hex.replace('#', '')
  if (!/^[0-9a-fA-F]{6}$/.test(digits)) {
    throw new Error(`contrast needs a #rrggbb colour, got "${hex}"`)
  }
  const channels = [0, 2, 4].map((offset) => {
    const channel = parseInt(digits.slice(offset, offset + 2), 16) / 255
    return channel <= 0.04045
      ? channel / 12.92
      : ((channel + 0.055) / 1.055) ** 2.4
  })
  const [red = 0, green = 0, blue = 0] = channels
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue
}

/** WCAG 2.x contrast ratio between two #rrggbb colours. */
export function contrastRatio(first: string, second: string): number {
  const lighter = Math.max(relativeLuminance(first), relativeLuminance(second))
  const darker = Math.min(relativeLuminance(first), relativeLuminance(second))
  return (lighter + 0.05) / (darker + 0.05)
}

interface ContrastRow {
  background: string
  text: string
  stated: Record<Theme, number>
}

/** Reads the markdown table that follows `heading` in the brand book. */
function contrastRows(readme: string, heading: string): ContrastRow[] {
  const start = readme.indexOf(heading)
  if (start === -1) throw new Error(`brand book has no "${heading}"`)
  const lines = readme.slice(start).split('\n')
  const tableStart = lines.findIndex((line) => line.startsWith('|'))
  const rows: ContrastRow[] = []
  for (const line of lines.slice(tableStart + 2)) {
    if (!line.startsWith('|')) break
    const [background = '', text = '', light = '', dark = ''] = line
      .split('|')
      .slice(1, -1)
      .map((cell) => cell.trim())
    const ratio = (cell: string): number => {
      const match = /^([\d.]+):1$/.exec(cell)
      if (!match?.[1]) throw new Error(`unreadable ratio "${cell}"`)
      return Number(match[1])
    }
    rows.push({
      background,
      text,
      stated: { light: ratio(light), dark: ratio(dark) },
    })
  }
  if (rows.length === 0) throw new Error(`no table after "${heading}"`)
  return rows
}

function round1(value: number): number {
  return Math.round(value * 10) / 10
}

export function checkContrastTables(
  readme: string,
  tokens: TokensFile,
): string[] {
  const problems: string[] = []
  const themes: Theme[] = ['light', 'dark']

  function measure(row: ContrastRow): Record<Theme, number> {
    const ratioIn = (theme: Theme): number =>
      contrastRatio(
        colorOf(tokens, row.background, theme),
        colorOf(tokens, row.text, theme),
      )
    return { light: ratioIn('light'), dark: ratioIn('dark') }
  }

  function compareStated(row: ContrastRow, actual: Record<Theme, number>) {
    for (const theme of themes) {
      if (round1(actual[theme]) !== row.stated[theme]) {
        problems.push(
          `${row.text} on ${row.background} (${theme}): brand book says ${row.stated[theme]}:1, tokens give ${round1(actual[theme])}:1`,
        )
      }
    }
  }

  for (const row of contrastRows(readme, '### Allowed text pairings')) {
    const actual = measure(row)
    compareStated(row, actual)
    for (const theme of themes) {
      if (actual[theme] < MIN_TEXT_CONTRAST) {
        problems.push(
          `${row.text} on ${row.background} is allowed but only ${round1(actual[theme])}:1 in the ${theme} theme`,
        )
      }
    }
  }

  for (const row of contrastRows(readme, '### Forbidden for text')) {
    const actual = measure(row)
    compareStated(row, actual)
    if (Math.min(actual.light, actual.dark) >= MIN_TEXT_CONTRAST) {
      problems.push(
        `${row.text} on ${row.background} is forbidden but passes in both themes; move it to the allowed pairs`,
      )
    }
  }
  return problems
}

/**
 * Every custom property the brand book puts in backticks must exist, so a
 * renamed or removed token cannot linger in the prose.
 */
export function checkTokenReferences(
  readme: string,
  tokens: TokensFile,
): string[] {
  const names = new Set(customPropertyNames(tokens))
  const problems: string[] = []
  for (const match of readme.matchAll(/`(--[a-z0-9-]+)`/g)) {
    const name = match[1] ?? ''
    if (!names.has(name)) {
      problems.push(
        `brand book names ${name}, which tokens.json does not define`,
      )
    }
  }
  return problems
}

export function sha256(content: Buffer | string): string {
  return createHash('sha256').update(content).digest('hex')
}

export function checkArchive(
  manifest: ArchiveManifest,
  archiveFiles: Record<string, Buffer>,
): string[] {
  const problems: string[] = []
  for (const [path, file] of Object.entries(manifest.files)) {
    const content = archiveFiles[path]
    if (content === undefined) {
      problems.push(`design/archive/${path} is in the manifest but missing`)
    } else if (sha256(content) !== file.sha256) {
      problems.push(
        `design/archive/${path} changed; the archive is frozen (record a new design decision in design/README.md instead)`,
      )
    }
  }
  for (const path of Object.keys(archiveFiles)) {
    if (!(path in manifest.files)) {
      problems.push(`design/archive/${path} is not listed in manifest.json`)
    }
  }
  return problems
}

const COLOUR_LITERAL =
  /#[0-9a-fA-F]{3,8}\b|\b(?:rgba?|hsla?|oklch|oklab|lab|lch|hwb)\(/
const SVG_COLOUR_ATTRIBUTE =
  /\b(?:fill|stroke|stop-color)=["']#[0-9a-fA-F]{3,8}["']/
const FONT_HOSTS =
  /fonts\.(?:googleapis|gstatic|bunny)\.(?:com|net)|use\.typekit\.net|fonts\.cdnfonts\.com/
const RETIRED_FAMILIES = /IBM Plex|Fira (?:Mono|Sans|Code)|\bInter\b|Roboto/

/** Parts of a file where CSS lives: all of a .css file, or the style parts of a template. */
function styleParts(path: string, content: string): string[] {
  if (path.endsWith('.css')) return [content]
  return [
    ...content.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g),
    ...content.matchAll(/\sstyle=["']([^"']*)["']/g),
  ].map((match) => match[1] ?? '')
}

function declarations(css: string, property: string): string[] {
  const pattern = new RegExp(`(?:^|[;{\\s])${property}\\s*:\\s*([^;}]+)`, 'g')
  return [...css.matchAll(pattern)].map((match) => (match[1] ?? '').trim())
}

/**
 * The one elevation shadow uses --color-shadow (toasts, the settings sheet).
 * Everything else drawn with box-shadow must be a ring: no offset, no blur,
 * only a spread (avatar outlines, selected states).
 */
function isAllowedShadow(value: string): boolean {
  if (value === 'none' || value.includes('var(--color-shadow)')) return true
  const layers = value.split(/,(?![^(]*\))/).map((layer) => layer.trim())
  return layers.every((layer) =>
    /^(?:inset\s+)?0\s+0\s+0\s+[\d.]+px\s+\S/.test(layer),
  )
}

export function checkSiteStyles(files: Record<string, string>): string[] {
  const problems: string[] = []
  for (const [path, content] of Object.entries(files)) {
    if (FONT_HOSTS.test(content)) {
      problems.push(
        `${path} loads a font from another host; serve it from the site`,
      )
    }
    if (RETIRED_FAMILIES.test(content)) {
      problems.push(
        `${path} names a font family outside the brand (Playfair Display, Literata, Overpass)`,
      )
    }
    if (path.endsWith('styles/tokens.css')) continue
    const svgColour = SVG_COLOUR_ATTRIBUTE.exec(content)
    if (svgColour) {
      problems.push(
        `${path} hard-codes "${svgColour[0]}"; use currentColor or a token`,
      )
    }
    for (const part of styleParts(path, content)) {
      const withoutFontFaces = part.replace(/@font-face\s*\{[^}]*\}/g, '')
      const literal = COLOUR_LITERAL.exec(withoutFontFaces)
      if (literal) {
        problems.push(
          `${path} hard-codes the colour "${literal[0]}"; use a token from design/tokens.json`,
        )
      }
      for (const value of declarations(withoutFontFaces, 'font-family')) {
        if (!/^(?:var\(--font-[a-z]+\)|inherit)$/.test(value)) {
          problems.push(
            `${path} sets font-family: ${value}; use var(--font-brand), var(--font-reading) or var(--font-ui)`,
          )
        }
      }
      for (const value of declarations(withoutFontFaces, 'box-shadow')) {
        if (!isAllowedShadow(value)) {
          problems.push(
            `${path} sets box-shadow: ${value}; the only shadow uses var(--color-shadow), other box-shadows are blur-free rings`,
          )
        }
      }
    }
  }
  return problems
}

/** Font family names declared by @font-face rules in a stylesheet. */
export function declaredFamilies(css: string): string[] {
  return [
    ...css.matchAll(/@font-face\s*\{[^}]*font-family:\s*['"]([^'"]+)['"]/g),
  ].map((match) => match[1] ?? '')
}

/**
 * The first family of every font token must be a face the site declares;
 * otherwise the stack silently falls back to Georgia or Arial.
 */
export function checkFontFamilies(
  tokens: TokensFile,
  loadedFamilies: string[],
): string[] {
  const loaded = new Set(loadedFamilies)
  return tokens.font.tokens.flatMap((token) => {
    const first = token.value
      .split(',')[0]
      ?.trim()
      .replace(/^['"]|['"]$/g, '')
    return first && loaded.has(first)
      ? []
      : [
          `font token "${token.name}" starts with "${first}", which the site does not load (loaded: ${[...loaded].join(', ')})`,
        ]
  })
}

function filesUnder(dir: string, keep: (path: string) => boolean) {
  const files: Record<string, string> = {}
  for (const entry of readdirSync(dir, {
    recursive: true,
    withFileTypes: true,
  })) {
    if (!entry.isFile()) continue
    const path = join(entry.parentPath, entry.name)
    if (keep(path)) files[relative(dir, path)] = readFileSync(path, 'utf8')
  }
  return files
}

export function readArchive(): {
  manifest: ArchiveManifest
  files: Record<string, Buffer>
} {
  const manifest = JSON.parse(
    readFileSync(ARCHIVE_MANIFEST, 'utf8'),
  ) as ArchiveManifest
  const files: Record<string, Buffer> = {}
  for (const entry of readdirSync(ARCHIVE_DIR, { withFileTypes: true })) {
    if (!entry.isFile()) continue
    if (entry.name === 'manifest.json' || entry.name === 'README.md') continue
    files[entry.name] = readFileSync(join(ARCHIVE_DIR, entry.name))
  }
  return { manifest, files }
}

export function readSiteStyles(): Record<string, string> {
  return filesUnder(SITE_SRC, (path) => /\.(css|astro|ts)$/.test(path))
}

export function runAllChecks(): string[] {
  const readme = readFileSync(join(DESIGN_DIR, 'README.md'), 'utf8')
  const tokens = readTokens()
  const archive = readArchive()
  const siteFiles = readSiteStyles()
  const loadedFamilies = Object.entries(siteFiles)
    .filter(([path]) => path.endsWith('.css'))
    .flatMap(([, css]) => declaredFamilies(css))
  return [
    ...checkContrastTables(readme, tokens),
    ...checkTokenReferences(readme, tokens),
    ...checkFontFamilies(tokens, loadedFamilies),
    ...checkArchive(archive.manifest, archive.files),
    ...checkSiteStyles(siteFiles),
  ]
}
