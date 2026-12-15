import { describe, expect, it } from 'vitest'
import { loadContent } from '../../src/content/load'
import {
  renderAvatarSprite,
  renderAvatarSymbol,
} from '../../src/domain/silhouette'

const personae = loadContent().personae

describe('silhouette sprite', () => {
  it('is identical on every build', () => {
    expect(renderAvatarSprite(personae)).toBe(
      renderAvatarSprite([...personae].reverse()),
    )
  })

  it('has one symbol per Persona and no colour literals', () => {
    const sprite = renderAvatarSprite(personae)
    for (const persona of personae)
      expect(sprite).toContain(`id="avatar-${persona.slug}"`)
    expect(sprite).not.toMatch(/#[0-9a-fA-F]{3,8}\b|rgba?\(/)
  })

  it('differs between Personae', () => {
    const [first, second] = personae
    if (!first || !second) throw new Error('need two Personae')
    expect(renderAvatarSymbol(first)).not.toBe(
      renderAvatarSymbol(second).replaceAll(second.slug, first.slug),
    )
  })
})
