import { cpSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { parse, stringify } from 'yaml'
import {
  ContentError,
  contentDirectory,
  loadContent,
} from '../../src/content/load'
import { checkReferences, createLibrary } from '../../src/domain/library'

function contentCopy(): string {
  const directory = mkdtempSync(join(tmpdir(), 'tldrists-content-'))
  cpSync(contentDirectory(), directory, { recursive: true })
  return directory
}

function editYaml(
  path: string,
  change: (data: Record<string, unknown>) => void,
) {
  const data = parse(readFileSync(path, 'utf8')) as Record<string, unknown>
  change(data)
  writeFileSync(path, stringify(data))
}

describe('content/', () => {
  it('loads and every reference resolves', () => {
    const library = createLibrary(loadContent())
    expect(checkReferences(library)).toEqual([])
    expect(library.personae.length).toBeGreaterThan(0)
    expect(library.notae.length).toBeGreaterThan(0)
  })

  it('rejects a Nota whose shape does not match its type', () => {
    const directory = contentCopy()
    const library = createLibrary(loadContent(directory))
    const original = library.notae.find((nota) => nota.type === 'original')
    if (!original) throw new Error('no original Nota in content')
    editYaml(join(directory, 'notae', `${original.id}.yaml`), (data) => {
      data['parent'] = original.id
    })
    expect(() => loadContent(directory)).toThrow(ContentError)
  })

  it('reports a dangling reference', () => {
    const directory = contentCopy()
    const library = createLibrary(loadContent(directory))
    const reply = library.notae.find((nota) => nota.type === 'reply')
    if (!reply) throw new Error('no reply in content')
    editYaml(join(directory, 'notae', `${reply.id}.yaml`), (data) => {
      data['parent'] = '01ZZZZZZZZZZZZZZZZZZZZZZZZ'
    })
    const problems = checkReferences(createLibrary(loadContent(directory)))
    expect(problems.join('\n')).toContain('dangling parent')
  })

  it('rejects a silhouette overlay the design system does not know', () => {
    const directory = contentCopy()
    editYaml(join(directory, 'personae', 'arendt.yaml'), (data) => {
      data['silhouette'] = { nose: 0, overlays: ['crown'] }
    })
    expect(() => loadContent(directory)).toThrow(/silhouette/)
  })
})
