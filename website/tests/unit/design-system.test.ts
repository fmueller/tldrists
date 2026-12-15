import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import {
  DESIGN_DIR,
  checkArchive,
  checkContrastTables,
  checkFontFamilies,
  checkSiteStyles,
  checkTokenReferences,
  readArchive,
  runAllChecks,
} from '../../tools/design/check'
import {
  TOKENS_CSS,
  readTokens,
  renderTokensCss,
  type TokensFile,
} from '../../tools/design/tokens-css'

const readme = readFileSync(join(DESIGN_DIR, 'README.md'), 'utf8')
const tokens = readTokens()

function withColour(name: string, light: string): TokensFile {
  const copy = structuredClone(tokens)
  const token = copy.color.tokens.find((candidate) => candidate.name === name)
  if (!token) throw new Error(`no colour token ${name}`)
  token.value.light = light
  return copy
}

it('design/ matches its own rules (run `pnpm design check`)', () => {
  expect(runAllChecks()).toEqual([])
})

it('src/styles/tokens.css matches design/tokens.json (run `pnpm tokens`)', () => {
  expect(readFileSync(TOKENS_CSS, 'utf8')).toBe(renderTokensCss(tokens))
})

// Each case breaks one rule, so a check that silently stopped working fails.
describe('drift is caught', () => {
  it.each([
    [
      'a stated ratio that no longer matches the tokens',
      () => checkContrastTables(readme, withColour('text-muted', '#8a857d')),
    ],
    [
      'a forbidden pair that became readable in both themes',
      () =>
        checkContrastTables(
          readme.replace(
            '| background | border-strong | 1.6:1 | 2.4:1 |',
            '| background | text | 16.5:1 | 12.3:1 |',
          ),
          tokens,
        ),
    ],
    [
      'prose naming a custom property that does not exist',
      () => checkTokenReferences(`${readme}\nUse \`--color-sepia\`.`, tokens),
    ],
    [
      'a font token whose family the site does not load',
      () => checkFontFamilies(tokens, ['Literata', 'Overpass']),
    ],
    [
      'an edited archive file',
      () => {
        const { manifest, files } = readArchive()
        files['prototype-v2.html'] = Buffer.concat([
          files['prototype-v2.html'] ?? Buffer.alloc(0),
          Buffer.from(' '),
        ])
        return checkArchive(manifest, files)
      },
    ],
    [
      'a file added to the archive without the manifest',
      () => {
        const { manifest, files } = readArchive()
        return checkArchive(manifest, { ...files, 'x.html': Buffer.from('') })
      },
    ],
    [
      'a hard-coded colour in site styles',
      () => checkSiteStyles({ 'a.astro': '<style>p { color: #fff }</style>' }),
    ],
    [
      'a hard-coded colour in an SVG attribute',
      () => checkSiteStyles({ 'a.astro': '<path fill="#123456" />' }),
    ],
    [
      'a font family outside the tokens',
      () => checkSiteStyles({ 'a.css': 'p { font-family: Georgia, serif }' }),
    ],
    [
      'a retired brand font',
      () => checkSiteStyles({ 'a.css': "/* 'IBM Plex Sans' */" }),
    ],
    [
      'a second shadow',
      () =>
        checkSiteStyles({
          'a.css': 'p { box-shadow: 0 4px 12px var(--color-border) }',
        }),
    ],
    [
      'a font from another host',
      () =>
        checkSiteStyles({
          'a.css': '@import url(https://fonts.googleapis.com/css2);',
        }),
    ],
  ])('%s', (_name, run) => {
    expect(run()).not.toEqual([])
  })
})
