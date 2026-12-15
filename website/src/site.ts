import { LANGUAGES, type Language, type Persona } from './content/schema'
import { ContentError, loadContent } from './content/load'
import { checkReferences, createLibrary, type Library } from './domain/library'
import { createTimeScale, timeTone, type TimeScale } from './domain/time'

/**
 * The build-time entry point for pages: content is loaded, validated and
 * indexed once per build. Broken references stop the build.
 */

export interface Site {
  library: Library
  timeScale: TimeScale
}

let cached: Site | undefined

export function getSite(): Site {
  if (cached) return cached
  const library = createLibrary(loadContent())
  const problems = checkReferences(library)
  if (problems.length > 0) throw new ContentError(problems)
  cached = { library, timeScale: createTimeScale(library.personae) }
  return cached
}

export function personaTone(site: Site, persona: Persona): string {
  return timeTone(site.timeScale, persona.born)
}

/** Static paths for one page in every language: English at the root, others under /<language>/. */
export function languagePaths<Props extends object>(
  build: (
    language: Language,
  ) => { params: Record<string, string>; props: Props }[],
) {
  return LANGUAGES.flatMap((language) =>
    build(language).map((entry) => ({
      params: {
        lang: language === 'en' ? undefined : language,
        ...entry.params,
      },
      props: { ...entry.props, language },
    })),
  )
}

export const REPOSITORY_URL = 'https://github.com/fmueller/tldrists'
export const SITE_URL = 'https://tldrists.net'
