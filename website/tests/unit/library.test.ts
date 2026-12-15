import { describe, expect, it } from 'vitest'
import { loadContent } from '../../src/content/load'
import {
  contemplaSequence,
  conversationPartnersOf,
  createLibrary,
  displayedNota,
  findAncestors,
  findDescendants,
  relatedThemes,
  sortNewestFirst,
  themeUsageCounts,
} from '../../src/domain/library'

const library = createLibrary(loadContent())

describe('library relations', () => {
  it('sorts the feed newest first', () => {
    const sorted = sortNewestFirst(library.notae)
    const times = sorted.map((nota) => Date.parse(nota.published_at))
    expect(times).toEqual([...times].sort((left, right) => right - left))
  })

  it('shows the original for a repost', () => {
    const repost = library.notae.find((nota) => nota.type === 'repost')
    if (!repost) throw new Error('no repost in content')
    expect(displayedNota(library, repost)?.id).toBe(repost.ref)
  })

  it('walks a thread up and down', () => {
    const reply = library.notae.find(
      (nota) =>
        nota.type === 'reply' && findAncestors(library, nota).length > 0,
    )
    if (!reply) throw new Error('no reply in content')
    const [root] = findAncestors(library, reply)
    if (!root) throw new Error('reply without root')
    const descendantIds = findDescendants(library, root.id).map(
      (entry) => entry.nota.id,
    )
    expect(descendantIds).toContain(reply.id)
  })

  it('never counts a Persona as their own conversation partner', () => {
    for (const persona of library.personae) {
      const partners = conversationPartnersOf(library, persona.slug)
      expect(partners.map((partner) => partner.slug)).not.toContain(
        persona.slug,
      )
    }
  })

  it('relates themes without listing the theme itself', () => {
    for (const { theme } of themeUsageCounts(library)) {
      expect(
        relatedThemes(library, theme.id).map((other) => other.id),
      ).not.toContain(theme.id)
    }
  })

  it('orders Contempla newest first and leaves reposts out', () => {
    const sequence = contemplaSequence(library)
    const originals = library.notae.filter((nota) => nota.type !== 'repost')
    expect(sequence.some((nota) => nota.type === 'repost')).toBe(false)
    expect(sequence.map((nota) => nota.id)).toEqual(
      sortNewestFirst(originals).map((nota) => nota.id),
    )
  })
})
