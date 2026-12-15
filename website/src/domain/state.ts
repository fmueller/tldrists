/**
 * Reader state kept in the browser (localStorage). The format is versioned;
 * anything unreadable or from another version falls back to an empty state,
 * so a corrupt entry never breaks a page.
 */

export const STORAGE_KEY = 'tldrists:v1'
export const STORAGE_VERSION = 1
export const THEME_CHOICES = ['system', 'light', 'dark'] as const
export type ThemeChoice = (typeof THEME_CHOICES)[number]

export interface ReaderState {
  version: typeof STORAGE_VERSION
  follows: string[]
  bookmarks: string[]
  theme: ThemeChoice
}

const SLUG_PATTERN = /^[a-z][a-z0-9-]*$/
const NOTA_ID_PATTERN = /^[0-9A-HJKMNP-TV-Z]{26}$/

export function createEmptyState(): ReaderState {
  return {
    version: STORAGE_VERSION,
    follows: [],
    bookmarks: [],
    theme: 'system',
  }
}

function uniqueMatching(candidates: unknown, pattern: RegExp): string[] {
  if (!Array.isArray(candidates)) return []
  const kept: string[] = []
  for (const candidate of candidates) {
    if (typeof candidate !== 'string' || !pattern.test(candidate)) continue
    if (!kept.includes(candidate)) kept.push(candidate)
  }
  return kept
}

function isThemeChoice(value: unknown): value is ThemeChoice {
  return (
    typeof value === 'string' &&
    (THEME_CHOICES as readonly string[]).includes(value)
  )
}

export function sanitizeState(candidate: unknown): ReaderState {
  if (typeof candidate !== 'object' || candidate === null)
    return createEmptyState()
  const record = candidate as Record<string, unknown>
  if (record['version'] !== STORAGE_VERSION) return createEmptyState()
  return {
    version: STORAGE_VERSION,
    follows: uniqueMatching(record['follows'], SLUG_PATTERN),
    bookmarks: uniqueMatching(record['bookmarks'], NOTA_ID_PATTERN),
    theme: isThemeChoice(record['theme']) ? record['theme'] : 'system',
  }
}

export function deserializeState(raw: string | null): ReaderState {
  if (!raw) return createEmptyState()
  try {
    return sanitizeState(JSON.parse(raw))
  } catch {
    return createEmptyState()
  }
}

export function serializeState(state: ReaderState): string {
  return JSON.stringify(sanitizeState(state))
}

export function toggleId(ids: string[], id: string): string[] {
  return ids.includes(id)
    ? ids.filter((existing) => existing !== id)
    : [...ids, id]
}

export function fillTemplate(
  template: string,
  values: Record<string, string | number>,
): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  )
}
