import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { LANGUAGES } from '../../src/content/schema'
import { getUi, type UiStrings } from '../../src/i18n/ui'

/** Copy rules from docs/STYLE_GUIDE.md that a machine can check. */

function strings(value: unknown): string[] {
  if (typeof value === 'string') return [value]
  if (typeof value === 'function') {
    const sample = (value as (...parameters: unknown[]) => unknown)(2, 3, 4)
    return strings(sample)
  }
  if (Array.isArray(value)) return value.flatMap(strings)
  if (value && typeof value === 'object')
    return Object.values(value).flatMap(strings)
  return []
}

const FIXED_CAST = /\b(?:twelve|zwölf|12)\s+(?:thinkers|personae|denker)/i
const DASH_PUNCTUATION = /\s[–—]\s|—/

describe('interface copy', () => {
  it('has the same keys in every language', () => {
    const keysOf = (ui: UiStrings) => Object.keys(ui).sort()
    for (const language of LANGUAGES)
      expect(keysOf(getUi(language))).toEqual(keysOf(getUi('en')))
  })

  it.each(LANGUAGES)(
    'never names a fixed number of Personae (%s)',
    (language) => {
      for (const text of strings(getUi(language)))
        expect(text).not.toMatch(FIXED_CAST)
    },
  )

  it.each(LANGUAGES)('uses no dashes as punctuation (%s)', (language) => {
    for (const text of strings(getUi(language)))
      expect(text).not.toMatch(DASH_PUNCTUATION)
  })
})

describe('client scripts', () => {
  const scriptsDirectory = join(import.meta.dirname, '../../src/scripts')

  it.each(readdirSync(scriptsDirectory))(
    '%s imports nothing that reads files',
    (file) => {
      const source = readFileSync(join(scriptsDirectory, file), 'utf8')
      const imports = [...source.matchAll(/from '([^']+)'/g)].map(
        (match) => match[1] ?? '',
      )
      for (const specifier of imports) {
        expect(specifier).not.toMatch(
          /node:|content\/load|\/site$|domain\/library/,
        )
      }
    },
  )
})
