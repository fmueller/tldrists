import type { Language } from '../content/schema'

/**
 * Every internal URL goes through these functions, so English and German
 * pages always link within their language and the language switch can map a
 * page onto its counterpart.
 */

function prefix(language: Language): string {
  return language === 'en' ? '' : `/${language}`
}

export const routes = {
  home: (language: Language) => `${prefix(language)}/`,
  feed: (language: Language) => `${prefix(language)}/notae/`,
  nota: (language: Language, id: string) =>
    `${prefix(language)}/notae/${id.toLowerCase()}/`,
  personae: (language: Language) => `${prefix(language)}/personae/`,
  persona: (language: Language, slug: string) =>
    `${prefix(language)}/personae/${slug}/`,
  themes: (language: Language) => `${prefix(language)}/themes/`,
  theme: (language: Language, id: string) =>
    `${prefix(language)}/themes/${id}/`,
  salons: (language: Language) => `${prefix(language)}/salons/`,
  salon: (language: Language, id: string) =>
    `${prefix(language)}/salons/${id}/`,
  contempla: (language: Language) => `${prefix(language)}/contempla/`,
  contemplaNota: (language: Language, id: string) =>
    `${prefix(language)}/contempla/${id.toLowerCase()}/`,
  saved: (language: Language) => `${prefix(language)}/saved/`,
  about: (language: Language) => `${prefix(language)}/about/`,
}

/** The same page in another language: swaps or adds the language prefix. */
export function translatePath(
  path: string,
  from: Language,
  to: Language,
): string {
  const withoutPrefix =
    from === 'en'
      ? path
      : path.replace(new RegExp(`^/${from}(?=/|$)`), '') || '/'
  return `${prefix(to)}${withoutPrefix}`
}
