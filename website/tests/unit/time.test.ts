import { describe, expect, it } from 'vitest'
import { loadContent } from '../../src/content/load'
import {
  createTimeScale,
  placeOnStrip,
  relativeTimeParts,
  timePosition,
  timeTone,
} from '../../src/domain/time'

const personae = loadContent().personae
const scale = createTimeScale(personae)

describe('time scale', () => {
  it('runs from the oldest birth to the latest death', () => {
    const oldest = Math.min(...personae.map((persona) => persona.born))
    const newest = Math.max(...personae.map((persona) => persona.died))
    expect(timePosition(scale, oldest)).toBe(0)
    expect(timePosition(scale, newest)).toBe(1)
  })

  it('gives recent centuries more room than ancient ones', () => {
    const ancient = timePosition(scale, 500) - timePosition(scale, 0)
    const modern = timePosition(scale, 1900) - timePosition(scale, 1400)
    expect(modern).toBeGreaterThan(ancient)
  })

  it('mixes only design tokens', () => {
    for (const persona of personae) {
      expect(timeTone(scale, persona.born)).toMatch(
        /^color-mix\(in oklab, var\(--color-time-\w+\) \d+%, var\(--color-time-\w+\)\)$/,
      )
    }
  })

  it('stacks Personae born close together into rows', () => {
    const placed = placeOnStrip(scale, personae)
    expect(placed).toHaveLength(personae.length)
    expect(Math.max(...placed.map((entry) => entry.row))).toBeGreaterThan(0)
  })
})

describe('relative time', () => {
  const now = Date.parse('2026-12-15T12:00:00Z')

  it.each([
    ['2026-12-15T11:59:30Z', 0, 'minute'],
    ['2026-12-15T09:00:00Z', -3, 'hour'],
    ['2026-12-12T12:00:00Z', -3, 'day'],
    ['2026-10-15T12:00:00Z', -2, 'month'],
    ['2024-12-15T12:00:00Z', -2, 'year'],
  ])('%s is %i %s', (timestamp, value, unit) => {
    expect(relativeTimeParts(timestamp, now)).toEqual({ value, unit })
  })
})
