import { describe, expect, it } from 'vitest'
import { routes, translatePath } from '../../src/domain/routes'

describe('routes', () => {
  it('puts English at the root and German under /de/', () => {
    expect(routes.persona('en', 'weil')).toBe('/personae/weil/')
    expect(routes.persona('de', 'weil')).toBe('/de/personae/weil/')
    expect(routes.nota('en', '01M5MZ9660PY527ZWQR2TPGXJ5')).toBe(
      '/notae/01m5mz9660py527zwqr2tpgxj5/',
    )
  })

  it.each([
    ['/', 'en', 'de', '/de/'],
    ['/de/', 'de', 'en', '/'],
    ['/de', 'de', 'en', '/'],
    ['/personae/weil/', 'en', 'de', '/de/personae/weil/'],
    ['/de/personae/weil/', 'de', 'en', '/personae/weil/'],
    ['/de/', 'de', 'de', '/de/'],
  ] as const)('maps %s from %s to %s', (path, from, to, expected) => {
    expect(translatePath(path, from, to)).toBe(expected)
  })
})
