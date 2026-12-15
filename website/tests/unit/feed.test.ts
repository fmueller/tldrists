import { describe, expect, it } from 'vitest'
import {
  matchesFilters,
  readFilters,
  writeFilters,
} from '../../src/domain/feed'

describe('feed filters', () => {
  it('round-trips through the URL', () => {
    const filters = { persona: 'weil', theme: 'work', followingOnly: true }
    expect(readFilters(writeFilters(filters))).toEqual(filters)
    expect(writeFilters({ persona: '', theme: '', followingOnly: false })).toBe(
      '',
    )
  })

  it('filters by author, theme and follows', () => {
    const entry = { author: 'weil', themes: ['work', 'machines'] }
    const none = { persona: '', theme: '', followingOnly: false }
    expect(matchesFilters(entry, none, [])).toBe(true)
    expect(matchesFilters(entry, { ...none, persona: 'arendt' }, [])).toBe(
      false,
    )
    expect(matchesFilters(entry, { ...none, theme: 'machines' }, [])).toBe(true)
    expect(matchesFilters(entry, { ...none, followingOnly: true }, [])).toBe(
      false,
    )
    expect(
      matchesFilters(entry, { ...none, followingOnly: true }, ['weil']),
    ).toBe(true)
  })
})
