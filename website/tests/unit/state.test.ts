import { describe, expect, it } from 'vitest'
import {
  createEmptyState,
  deserializeState,
  fillTemplate,
  serializeState,
  toggleId,
} from '../../src/domain/state'

describe('reader state', () => {
  it.each([
    ['nothing stored', null],
    ['broken JSON', '{"version":'],
    ['another version', '{"version":2,"follows":["arendt"]}'],
    ['not an object', '"arendt"'],
  ])('falls back to an empty state for %s', (_label, raw) => {
    expect(deserializeState(raw)).toEqual(createEmptyState())
  })

  it('keeps only well-formed, unique ids and known themes', () => {
    const state = deserializeState(
      JSON.stringify({
        version: 1,
        follows: ['arendt', 'arendt', 42, '<script>'],
        bookmarks: ['01M5MZ9660PY527ZWQR2TPGXJ5', 'n01'],
        theme: 'neon',
      }),
    )
    expect(state).toEqual({
      version: 1,
      follows: ['arendt'],
      bookmarks: ['01M5MZ9660PY527ZWQR2TPGXJ5'],
      theme: 'system',
    })
  })

  it('round-trips through storage', () => {
    const state = {
      ...createEmptyState(),
      follows: ['weil'],
      theme: 'dark' as const,
    }
    expect(deserializeState(serializeState(state))).toEqual(state)
  })

  it('toggles ids', () => {
    expect(toggleId(['a'], 'b')).toEqual(['a', 'b'])
    expect(toggleId(['a', 'b'], 'a')).toEqual(['b'])
  })

  it('fills templates and leaves unknown placeholders alone', () => {
    expect(
      fillTemplate('{shown} of {total} {unknown}', { shown: 3, total: 9 }),
    ).toBe('3 of 9 {unknown}')
  })
})
