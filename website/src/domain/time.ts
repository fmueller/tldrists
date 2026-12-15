import type { Persona } from '../content/schema'

/**
 * The logarithmic time scale (design/README.md, "Time scale"). Personae span
 * 2,500 years, most of them in the last 400. Measuring "years before 2000"
 * on a log scale keeps both ends readable: equal distances mean equal ratios
 * of age.
 */

const REFERENCE_YEAR = 2000

export interface TimeScale {
  oldest: number
  newest: number
}

function logAge(year: number): number {
  return Math.log(Math.max(1, REFERENCE_YEAR - year))
}

export function createTimeScale(personae: Persona[]): TimeScale {
  const logAges = personae.flatMap((persona) => [
    logAge(persona.born),
    logAge(persona.died),
  ])
  if (logAges.length === 0) return { oldest: 1, newest: 0 }
  return { oldest: Math.max(...logAges), newest: Math.min(...logAges) }
}

/** 0 is the oldest point on the scale, 1 the newest. */
export function timePosition(scale: TimeScale, year: number): number {
  const span = scale.oldest - scale.newest
  if (span <= 0) return 0.5
  const position = (scale.oldest - logAge(year)) / span
  return Math.min(1, Math.max(0, position))
}

/** A CSS colour mixing the three time tokens for a position on the scale. */
export function timeTone(scale: TimeScale, year: number): string {
  const position = timePosition(scale, year)
  if (position <= 0.5) {
    const share = Math.round(position * 200)
    return `color-mix(in oklab, var(--color-time-mid) ${share}%, var(--color-time-old))`
  }
  const share = Math.round((position - 0.5) * 200)
  return `color-mix(in oklab, var(--color-time-new) ${share}%, var(--color-time-mid))`
}

export interface PlacedPersona {
  persona: Persona
  position: number
  row: number
}

/** Places dots on the strip; Personae born close together stack into rows. */
export function placeOnStrip(
  scale: TimeScale,
  personae: Persona[],
): PlacedPersona[] {
  const rowEnds: number[] = []
  return [...personae]
    .sort((left, right) => left.born - right.born)
    .map((persona) => {
      const position = timePosition(scale, persona.born) * 100
      let row = rowEnds.findIndex((rowEnd) => position - rowEnd >= 7)
      if (row === -1) {
        row = rowEnds.length
        rowEnds.push(position)
      } else {
        rowEnds[row] = position
      }
      return { persona, position, row }
    })
}

export const STRIP_TICK_YEARS = [-500, 1000, 1500, 1800, 1900]

export type RelativeUnit = 'year' | 'month' | 'week' | 'day' | 'hour' | 'minute'

const RELATIVE_STEPS: { unit: RelativeUnit; seconds: number }[] = [
  { unit: 'year', seconds: 31_536_000 },
  { unit: 'month', seconds: 2_592_000 },
  { unit: 'week', seconds: 604_800 },
  { unit: 'day', seconds: 86_400 },
  { unit: 'hour', seconds: 3_600 },
  { unit: 'minute', seconds: 60 },
]

/** A unit and a negative value for the past, ready for Intl.RelativeTimeFormat. */
export function relativeTimeParts(
  isoTimestamp: string,
  nowInMilliseconds: number,
): { value: number; unit: RelativeUnit } {
  const elapsedSeconds = Math.round(
    (Date.parse(isoTimestamp) - nowInMilliseconds) / 1000,
  )
  for (const step of RELATIVE_STEPS) {
    if (Math.abs(elapsedSeconds) >= step.seconds) {
      return {
        value: Math.round(elapsedSeconds / step.seconds),
        unit: step.unit,
      }
    }
  }
  return { value: 0, unit: 'minute' }
}
