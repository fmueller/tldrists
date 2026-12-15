import type { Persona, SilhouetteOverlay } from '../content/schema'

/**
 * Interpretive scherenschnitt silhouettes (design/README.md, "Silhouettes").
 * One profile shape for everyone; headwear, hair and beard overlays tell the
 * Personae apart. Nothing invents a face. The figure is filled with muted
 * low-poly facets that mix the Persona's time tone (`--tone`) with ink; a
 * seeded random generator keeps every build identical.
 *
 * The output is one SVG sprite of <symbol>s, served as /avatars.svg and used
 * with <use>. Colours come only from inherited custom properties, because
 * page styles do not reach into a <use> shadow tree.
 */

export const OVERLAY_PATHS: Record<SilhouetteOverlay, string> = {
  'augustine-hair':
    'M32 44C27 30 37 14 56 14C67 14 74 21 75 30C70 26 62 22 54 23C44 24 37 32 36 44Z',
  'short-beard':
    'M61 58C69 58 75 60 74.5 64C73.5 71 68 74 61 73C59 68 59 62 61 58Z',
  bun: 'M20 38a10 10 0 1 0 20 0a10 10 0 1 0 -20 0Z',
  'hypatia-hair':
    'M30 46C26 30 38 15 57 15C67 15 73 21 74 29C68 24 60 22 52 23C42 25 35 33 34 46Z',
  guan: 'M45 21L46 5L64 5L66 19Z M36 9.5h37v3h-37Z',
  'long-beard': 'M62 58C70 58 75 61 74 66C73 80 67 92 58 97C58 85 57 72 60 63Z',
  turban:
    'M27 46C20 30 29 8 54 7C73 6 82 19 78 35C71 31 61 30 51 31C40 32 33 38 32 47Z',
  'full-beard': 'M60 57C70 57 76 60 75 66C75 75 69 82 60 82C55 79 54 71 57 64Z',
  'swept-hair':
    'M30 48C22 28 38 9 59 10C70 11 76 18 75 27L71 25C61 18 44 20 37 33C35 38 34 43 34 48Z',
  moustache: 'M69 50C76 50 80 53 79.5 58C76 56 72 56 68 56Z',
  bob: 'M28 60C20 42 27 13 56 12C71 12 78 22 76 33C71 27 64 24 57 24C47 26 40 36 41 51C40 57 35 61 28 60Z',
  cowl: 'M22 82C18 68 26 58 38 58C42 64 44 71 46 78L30 88Z',
  jowl: 'M63 60C70 62 71 70 64 73C62 69 62 64 63 60Z',
  tonsure:
    'M31 46C28 36 31 27 37 22C36 28 36 36 37 44Z M73 31C71 26 68 22 64 20C67 23 70 27 74 34Z',
  quiff:
    'M31 44C26 26 36 6 56 8C68 9 76 18 74 30C70 24 62 20 54 21C44 22 37 32 35 44Z',
  'high-collar': 'M44 66L63 69L66 79L42 79Z',
  'parted-hair':
    'M32 44C29 28 40 15 57 15C68 15 74 22 75 30C68 26 58 23 50 24C42 26 36 34 35 44Z',
  'thin-moustache':
    'M70 51.5C74 51.5 76.5 52.5 76.5 54C73.5 53.6 71.5 53.6 69 53.6Z',
  'long-hair':
    'M28 68C17 50 24 13 56 13C70 13 76 22 75 30C68 25 60 22 52 24C42 27 37 38 40 54C41 63 37 71 28 70Z',
  'dense-bob':
    'M29 56C22 37 32 11 56 11C70 11 77 21 76 31C70 26 63 23 56 24C46 26 41 36 42 48C40 54 35 58 29 56Z',
  upswept:
    'M24 56C14 40 22 9 52 7C70 6 79 18 76 30C70 25 62 22 54 23C44 25 38 34 39 46C36 54 30 58 24 56Z',
}

const GLASSES_PATH =
  'M54 42.5L66 43M66.5 43a4.2 3.6 0 1 0 8.4 0a4.2 3.6 0 1 0 -8.4 0'

export function basePath(noseOffset: number): string {
  const nose = noseOffset
  return `M12 100C14 84 27 78 42 75C44 72 45 69 45 66C36 62 31 53 31 43C31 27 43 17 57 17C67 17 73 24 74 33C74 36 75 38 76 40L${77 + nose} 49C${76 + nose} 51 74.5 51 73.5 51L74.5 54L72.5 56L74 58.5C74 63 70 66 65 66C63 68 62 70 62 72C70 75 84 78 90 84L93 100Z`
}

/** FNV-1a seeded generator; the same slug always yields the same facets. */
export function createRandom(seedText: string): () => number {
  let seed = 2166136261
  for (const character of seedText)
    seed = Math.imul(seed ^ character.charCodeAt(0), 16777619)
  return function nextRandom() {
    seed = Math.imul(seed ^ (seed >>> 15), 2246822507)
    seed = Math.imul(seed ^ (seed >>> 13), 3266489909)
    seed ^= seed >>> 16
    return (seed >>> 0) / 4294967296
  }
}

function shadeAt(x: number, y: number): number {
  return Math.min(1, Math.max(0, (Math.hypot(x - 88, y - 14) - 18) / 85))
}

function mixStyle(tonePercent: number, other: string): string {
  const share = Math.round(Math.min(100, Math.max(0, tonePercent)))
  return `fill:color-mix(in srgb, var(--tone) ${share}%, ${other})`
}

type Point = [number, number]

function facets(
  random: () => number,
  clipId: string,
  lightTone: number,
  darkTone: number,
): string {
  const cellSize = 14
  const cellCount = Math.ceil(100 / cellSize) + 2
  const points: Point[][] = []
  for (let row = 0; row <= cellCount; row++) {
    const rowPoints: Point[] = []
    for (let column = 0; column <= cellCount; column++) {
      rowPoints.push([
        (column - 1) * cellSize + (random() - 0.5) * cellSize * 0.8,
        (row - 1) * cellSize + (random() - 0.5) * cellSize * 0.8,
      ])
    }
    points.push(rowPoints)
  }
  const pointAt = (row: number, column: number): Point =>
    points[row]?.[column] ?? [0, 0]
  const polygons: string[] = []
  for (let row = 0; row < cellCount; row++) {
    for (let column = 0; column < cellCount; column++) {
      const topLeft = pointAt(row, column)
      const topRight = pointAt(row, column + 1)
      const bottomLeft = pointAt(row + 1, column)
      const bottomRight = pointAt(row + 1, column + 1)
      const triangles: [Point, Point, Point][] =
        random() > 0.5
          ? [
              [topLeft, topRight, bottomRight],
              [topLeft, bottomRight, bottomLeft],
            ]
          : [
              [topLeft, topRight, bottomLeft],
              [topRight, bottomRight, bottomLeft],
            ]
      for (const triangle of triangles) {
        const centroidX = (triangle[0][0] + triangle[1][0] + triangle[2][0]) / 3
        const centroidY = (triangle[0][1] + triangle[1][1] + triangle[2][1]) / 3
        const tone =
          lightTone +
          (darkTone - lightTone) * shadeAt(centroidX, centroidY) +
          (random() - 0.5) * 5
        const pointList = triangle
          .map((point) => point.map((value) => value.toFixed(1)).join(','))
          .join(' ')
        polygons.push(
          `<polygon points="${pointList}" style="${mixStyle(tone, 'var(--color-avatar-ink)')}"/>`,
        )
      }
    }
  }
  return `<g clip-path="url(#${clipId})">${polygons.join('')}</g>`
}

export function avatarSymbolId(slug: string): string {
  return `avatar-${slug}`
}

export function renderAvatarSymbol(persona: Persona): string {
  const { silhouette } = persona
  const id = avatarSymbolId(persona.slug)
  const overlays = silhouette.overlays.map((overlay) => OVERLAY_PATHS[overlay])
  const random = createRandom(persona.slug)
  const parts = [
    `<symbol id="${id}" viewBox="0 0 100 100">`,
    '<defs>',
    `<clipPath id="${id}-circle"><circle cx="50" cy="50" r="50"/></clipPath>`,
    `<clipPath id="${id}-figure"><path d="${basePath(silhouette.nose)}"/>${overlays.map((path) => `<path d="${path}"/>`).join('')}</clipPath>`,
    `<clipPath id="${id}-hair">${overlays.map((path) => `<path d="${path}"/>`).join('')}</clipPath>`,
    '</defs>',
    `<g clip-path="url(#${id}-circle)">`,
    `<rect width="100" height="100" style="${mixStyle(18, 'var(--color-avatar-paper)')}"/>`,
    '<ellipse cx="50" cy="50" rx="44" ry="46" fill="none" stroke-width="1.2" style="stroke:color-mix(in srgb, var(--tone) 55%, transparent);opacity:var(--avatar-frame, 1)"/>',
    facets(random, `${id}-figure`, 82, 56),
    overlays.length > 0 ? facets(random, `${id}-hair`, 58, 40) : '',
    silhouette.glasses
      ? `<path d="${GLASSES_PATH}" fill="none" stroke-width="1.3" style="stroke:color-mix(in srgb, var(--tone) 22%, var(--color-avatar-paper))"/>`
      : '',
    '</g>',
    '</symbol>',
  ]
  return parts.join('')
}

export function renderAvatarSprite(personae: Persona[]): string {
  const symbols = [...personae]
    .sort((left, right) => left.slug.localeCompare(right.slug))
    .map(renderAvatarSymbol)
    .join('\n')
  return `<svg xmlns="http://www.w3.org/2000/svg">\n${symbols}\n</svg>\n`
}
