import {
  LANGUAGES,
  type Language,
  type Localized,
  type PartlyLocalized,
  type Persona,
  type Theme,
} from '../content/schema'

export interface LocalizedText {
  value: string
  language: Language
  isFallback: boolean
}

/** Localized text with an explicit fallback flag, never a silent substitution. */
export function localize(
  value: Localized | PartlyLocalized | null | undefined,
  language: Language,
): LocalizedText {
  const preferred = value?.[language]
  if (preferred) return { value: preferred, language, isFallback: false }
  for (const fallback of LANGUAGES) {
    const candidate = value?.[fallback]
    if (candidate)
      return { value: candidate, language: fallback, isFallback: true }
  }
  return { value: '', language, isFallback: true }
}

export function text(value: Localized, language: Language): string {
  return value[language]
}

export function paragraphs(value: string): string[] {
  return value
    .split(/\n{2,}/)
    .filter((paragraph) => paragraph.trim().length > 0)
}

export function formatYear(
  year: number,
  language: Language,
  isCirca = false,
): string {
  const circa = isCirca ? `${language === 'de' ? 'um' : 'c.'} ` : ''
  if (year >= 0) return `${circa}${year}`
  return `${circa}${Math.abs(year)} ${language === 'de' ? 'v. Chr.' : 'BCE'}`
}

export function formatLifespan(persona: Persona, language: Language): string {
  const circa = persona.circa ? `${language === 'de' ? 'um' : 'c.'} ` : ''
  const era =
    persona.born < 0 ? ` ${language === 'de' ? 'v. Chr.' : 'BCE'}` : ''
  return `${circa}${Math.abs(persona.born)}–${Math.abs(persona.died)}${era}`
}

/** Absolute fictional timestamp, in UTC so the build output does not depend on the build machine. */
export function formatAbsoluteTimestamp(
  isoTimestamp: string,
  language: Language,
  includeYear = false,
): string {
  return new Intl.DateTimeFormat(language === 'de' ? 'de-DE' : 'en-GB', {
    day: 'numeric',
    month: 'short',
    ...(includeYear ? { year: 'numeric' } : {}),
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'UTC',
  }).format(new Date(isoTimestamp))
}

export function themeName(theme: Theme, language: Language): string {
  return theme.name[language]
}

export function themeHashtag(theme: Theme, language: Language): string {
  return `#${themeName(theme, language).replace(/\s+/g, '')}`
}

/** A plain-text excerpt for titles and descriptions. */
export function excerpt(value: string, maximumLength = 120): string {
  const flat = value.replace(/\s+/g, ' ').trim()
  if (flat.length <= maximumLength) return flat
  const cut = flat.slice(0, maximumLength)
  return `${cut.slice(0, Math.max(cut.lastIndexOf(' '), maximumLength - 20))}…`
}
