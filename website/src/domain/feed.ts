/**
 * Feed filters, kept in the URL so a filtered feed can be linked. Persona and
 * following filters apply to whoever put the entry in the feed (the reposter
 * for a repost); the theme filter applies to the Nota shown.
 */

export interface FeedFilters {
  persona: string
  theme: string
  followingOnly: boolean
}

export interface FeedEntryFacts {
  author: string
  themes: string[]
}

export function readFilters(search: string): FeedFilters {
  const params = new URLSearchParams(search)
  return {
    persona: params.get('persona') ?? '',
    theme: params.get('theme') ?? '',
    followingOnly: params.get('following') === '1',
  }
}

export function writeFilters(filters: FeedFilters): string {
  const params = new URLSearchParams()
  if (filters.persona) params.set('persona', filters.persona)
  if (filters.theme) params.set('theme', filters.theme)
  if (filters.followingOnly) params.set('following', '1')
  const query = params.toString()
  return query ? `?${query}` : ''
}

export function hasActiveFilters(filters: FeedFilters): boolean {
  return Boolean(filters.persona || filters.theme || filters.followingOnly)
}

export function matchesFilters(
  entry: FeedEntryFacts,
  filters: FeedFilters,
  follows: string[],
): boolean {
  if (filters.persona && entry.author !== filters.persona) return false
  if (filters.theme && !entry.themes.includes(filters.theme)) return false
  if (filters.followingOnly && !follows.includes(entry.author)) return false
  return true
}
