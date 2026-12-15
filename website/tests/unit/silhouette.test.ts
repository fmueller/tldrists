import { describe, expect, it } from 'vitest'
import { loadContent } from '../../src/content/load'
import {
  renderAvatarDefinitions,
  renderAvatarSymbol,
} from '../../src/domain/silhouette'

const personae = loadContent().personae

describe('silhouette definitions', () => {
  it('is identical on every build', () => {
    expect(renderAvatarDefinitions(personae)).toBe(
      renderAvatarDefinitions([...personae].reverse()),
    )
  })

  it('has one symbol per Persona and no colour literals', () => {
    const definitions = renderAvatarDefinitions(personae)
    for (const persona of personae)
      expect(definitions).toContain(`id="avatar-${persona.slug}"`)
    expect(definitions).not.toMatch(/#[0-9a-fA-F]{3,8}\b|rgba?\(/)
  })

  it('differs between Personae', () => {
    const [first, second] = personae
    if (!first || !second) throw new Error('need two Personae')
    expect(renderAvatarSymbol(first)).not.toBe(
      renderAvatarSymbol(second).replaceAll(second.slug, first.slug),
    )
  })
})
