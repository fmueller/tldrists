import { describe, expect, it } from 'vitest'
import { loadContent } from '../../src/content/load'
import { mixOklab, mixSrgb } from '../../src/domain/colour'
import { renderAvatarSvg } from '../../src/domain/silhouette'

const personae = loadContent().personae
const colours = {
  tone: '#66703a',
  paper: '#f3eee4',
  ink: '#23201c',
  seamOpacity: 0.24,
}
const options = { size: 100, framed: false }

describe('silhouettes', () => {
  it('are identical on every build and differ between Personae', () => {
    const drawings = personae.map((persona) =>
      renderAvatarSvg(persona, colours, options),
    )
    expect(drawings).toEqual(
      personae.map((persona) => renderAvatarSvg(persona, colours, options)),
    )
    expect(new Set(drawings).size).toBe(personae.length)
  })
})

describe('colour mixing', () => {
  // Expected values computed by a browser's color-mix().
  it.each([
    [mixSrgb, '#1f6f8b', '#23201c', 72, '#20596c'],
    [mixSrgb, '#ffffff', '#000000', 50, '#808080'],
    [mixOklab, '#ffffff', '#000000', 50, '#636363'],
    [mixOklab, '#1f6f8b', '#66703a', 40, '#4f715f'],
    [mixOklab, '#1f6f8b', '#66703a', 100, '#1f6f8b'],
  ])('%o mixes like CSS', (mix, first, second, percent, expected) => {
    expect(mix(first, second, percent)).toBe(expected)
  })
})
