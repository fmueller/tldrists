import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

/**
 * Turns design/tokens.json (docs/adr/0005) into CSS custom properties.
 * Each group has a prefix: the colour token "primary" becomes
 * `--color-primary`, the space token "4" becomes `--space-4`.
 * Colours use light-dark(), so the theme follows `color-scheme`, which the
 * theme setting switches on the root element.
 * Run `pnpm tokens` after changing design/tokens.json; a unit test fails when
 * src/styles/tokens.css is stale.
 */

export interface ThemedValue {
  light: string
  dark: string
}

export interface ColorToken {
  name: string
  value: ThemedValue
  usage: string
}

export interface PlainToken {
  name: string
  value: string
  usage?: string
}

export interface TokenGroup<TokenType> {
  prefix: string
  tokens: TokenType[]
}

export interface TokensFile {
  color: TokenGroup<ColorToken>
  font: TokenGroup<PlainToken>
  space: TokenGroup<PlainToken>
  radius: TokenGroup<PlainToken>
  duration: TokenGroup<PlainToken>
  layout: TokenGroup<PlainToken>
}

export const REPOSITORY_ROOT = fileURLToPath(
  new URL('../../../', import.meta.url),
)
export const TOKENS_JSON = `${REPOSITORY_ROOT}design/tokens.json`
export const TOKENS_CSS = `${REPOSITORY_ROOT}website/src/styles/tokens.css`

function colorValue(token: ColorToken): string {
  const { light, dark } = token.value
  if (!light || !dark) {
    throw new Error(
      `colour token "${token.name}" needs a light and a dark value`,
    )
  }
  return light === dark ? light : `light-dark(${light}, ${dark})`
}

export function plainGroups(tokens: TokensFile): TokenGroup<PlainToken>[] {
  return [
    tokens.font,
    tokens.space,
    tokens.radius,
    tokens.duration,
    tokens.layout,
  ]
}

/** Every custom property name the generated stylesheet defines. */
export function customPropertyNames(tokens: TokensFile): string[] {
  const groups: TokenGroup<{ name: string }>[] = [
    tokens.color,
    ...plainGroups(tokens),
  ]
  return groups.flatMap((group) =>
    group.tokens.map((token) => `--${group.prefix}-${token.name}`),
  )
}

export function renderTokensCss(tokens: TokensFile): string {
  const lines = [
    '/* Generated from design/tokens.json by `pnpm tokens`. Do not edit. */',
    ':root {',
    '  color-scheme: light dark;',
  ]
  for (const token of tokens.color.tokens) {
    lines.push(
      `  --${tokens.color.prefix}-${token.name}: ${colorValue(token)};`,
    )
  }
  for (const group of plainGroups(tokens)) {
    for (const token of group.tokens) {
      lines.push(`  --${group.prefix}-${token.name}: ${token.value};`)
    }
  }
  lines.push(
    '}',
    '',
    ":root[data-theme='light'] {",
    '  color-scheme: light;',
    '}',
    '',
    ":root[data-theme='dark'] {",
    '  color-scheme: dark;',
    '}',
    '',
  )
  return lines.join('\n')
}

export function readTokens(): TokensFile {
  return JSON.parse(readFileSync(TOKENS_JSON, 'utf8')) as TokensFile
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  writeFileSync(TOKENS_CSS, renderTokensCss(readTokens()))
  console.log(`wrote ${TOKENS_CSS}`)
}
