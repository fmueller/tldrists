import type {
  Circle,
  Connection,
  Featured,
  Nota,
  Persona,
  Salon,
  Theme,
} from '../content/schema'
import type { RawContent } from '../content/load'

/**
 * The content as one consistent, indexed library, with the relations the
 * pages need (threads, quotes, themes, conversation partners). Pure: no
 * file access, no Astro, no DOM.
 */

export interface ThreadEntry {
  nota: Nota
  depth: number
}

export interface ThemeUsage {
  theme: Theme
  count: number
}

export interface ConversationPartner {
  slug: string
  count: number
}

export interface Library {
  personae: Persona[]
  notae: Nota[]
  themes: Theme[]
  circles: Circle[]
  connections: Connection[]
  salons: Salon[]
  featured: Featured
  personaBySlug: Map<string, Persona>
  notaById: Map<string, Nota>
  themeById: Map<string, Theme>
  circleById: Map<string, Circle>
  salonById: Map<string, Salon>
}

function indexBy<Item>(
  items: Item[],
  keyOf: (item: Item) => string,
): Map<string, Item> {
  return new Map(items.map((item) => [keyOf(item), item]))
}

export function createLibrary(content: RawContent): Library {
  return {
    ...content,
    personaBySlug: indexBy(content.personae, (persona) => persona.slug),
    notaById: indexBy(content.notae, (nota) => nota.id),
    themeById: indexBy(content.themes, (theme) => theme.id),
    circleById: indexBy(content.circles, (circle) => circle.id),
    salonById: indexBy(content.salons, (salon) => salon.id),
  }
}

export function requirePersona(library: Library, slug: string): Persona {
  const persona = library.personaBySlug.get(slug)
  if (!persona) throw new Error(`unknown persona ${slug}`)
  return persona
}

export function requireNota(library: Library, id: string): Nota {
  const nota = library.notaById.get(id)
  if (!nota) throw new Error(`unknown nota ${id}`)
  return nota
}

function timestampOf(nota: Nota): number {
  return Date.parse(nota.published_at)
}

export function sortNewestFirst(notae: Nota[]): Nota[] {
  return [...notae].sort(
    (left, right) => timestampOf(right) - timestampOf(left),
  )
}

export function sortOldestFirst(notae: Nota[]): Nota[] {
  return [...notae].sort(
    (left, right) => timestampOf(left) - timestampOf(right),
  )
}

export function sortChronologically(personae: Persona[]): Persona[] {
  return [...personae].sort((left, right) => left.born - right.born)
}

/** The Nota whose content a card shows: a repost shows its original. */
export function displayedNota(library: Library, nota: Nota): Nota | undefined {
  return nota.type === 'repost' && nota.ref
    ? library.notaById.get(nota.ref)
    : nota
}

export function findReplies(library: Library, notaId: string): Nota[] {
  return sortOldestFirst(
    library.notae.filter(
      (candidate) => candidate.type === 'reply' && candidate.parent === notaId,
    ),
  )
}

export function findQuotesOf(library: Library, notaId: string): Nota[] {
  return library.notae.filter(
    (candidate) => candidate.type === 'quote' && candidate.ref === notaId,
  )
}

export function findRepostsOf(library: Library, notaId: string): Nota[] {
  return library.notae.filter(
    (candidate) => candidate.type === 'repost' && candidate.ref === notaId,
  )
}

/** Walks up the parent chain; stops on missing parents and on cycles. */
export function findAncestors(library: Library, nota: Nota): Nota[] {
  const ancestors: Nota[] = []
  const visited = new Set([nota.id])
  let current = nota
  while (current.type === 'reply' && current.parent) {
    const parent = library.notaById.get(current.parent)
    if (!parent || visited.has(parent.id)) break
    visited.add(parent.id)
    ancestors.unshift(parent)
    current = parent
  }
  return ancestors
}

/** Depth-first descendants with their nesting depth, cycle-safe. */
export function findDescendants(
  library: Library,
  notaId: string,
): ThreadEntry[] {
  const descendants: ThreadEntry[] = []
  const visited = new Set([notaId])
  function visit(parentId: string, depth: number) {
    for (const reply of findReplies(library, parentId)) {
      if (visited.has(reply.id)) continue
      visited.add(reply.id)
      descendants.push({ nota: reply, depth })
      visit(reply.id, depth + 1)
    }
  }
  visit(notaId, 0)
  return descendants
}

export function countThreadReplies(library: Library, notaId: string): number {
  return findDescendants(library, notaId).length
}

export function threadRootOf(library: Library, nota: Nota): Nota {
  return findAncestors(library, nota)[0] ?? nota
}

export function participantsOfThread(
  library: Library,
  rootId: string,
): Persona[] {
  const slugs = [
    library.notaById.get(rootId)?.author,
    ...findDescendants(library, rootId).map((entry) => entry.nota.author),
  ]
  return [...new Set(slugs)]
    .map((slug) => (slug ? library.personaBySlug.get(slug) : undefined))
    .filter((persona): persona is Persona => persona !== undefined)
}

export function connectionsOf(library: Library, slug: string): Connection[] {
  return library.connections.filter(
    (connection) => connection.from === slug || connection.to === slug,
  )
}

/** Fictional encounters: who replied to, quoted or reposted whom, counted per pair. */
export function conversationPartnersOf(
  library: Library,
  slug: string,
): ConversationPartner[] {
  const counts = new Map<string, number>()
  function count(otherSlug: string) {
    if (otherSlug === slug) return
    counts.set(otherSlug, (counts.get(otherSlug) ?? 0) + 1)
  }
  for (const nota of library.notae) {
    const targetId = nota.type === 'reply' ? nota.parent : nota.ref
    const target = targetId ? library.notaById.get(targetId) : undefined
    if (!target) continue
    if (nota.author === slug) count(target.author)
    else if (target.author === slug) count(nota.author)
  }
  return [...counts.entries()]
    .map(([otherSlug, interactions]) => ({
      slug: otherSlug,
      count: interactions,
    }))
    .sort(
      (left, right) =>
        right.count - left.count || left.slug.localeCompare(right.slug),
    )
}

export function notaeWithTheme(library: Library, themeId: string): Nota[] {
  return library.notae.filter(
    (nota) => nota.type !== 'repost' && nota.themes.includes(themeId),
  )
}

export function personaeForTheme(library: Library, themeId: string): Persona[] {
  const slugs = new Set(
    notaeWithTheme(library, themeId).map((nota) => nota.author),
  )
  return sortChronologically(
    library.personae.filter((persona) => slugs.has(persona.slug)),
  )
}

/** Themes that share Notae with the given theme, by number of shared Notae. */
export function relatedThemes(library: Library, themeId: string): Theme[] {
  const counts = new Map<string, number>()
  for (const nota of notaeWithTheme(library, themeId)) {
    for (const otherId of nota.themes) {
      if (otherId !== themeId)
        counts.set(otherId, (counts.get(otherId) ?? 0) + 1)
    }
  }
  return [...counts.entries()]
    .sort(
      (left, right) => right[1] - left[1] || left[0].localeCompare(right[0]),
    )
    .map(([otherId]) => library.themeById.get(otherId))
    .filter((theme): theme is Theme => theme !== undefined)
}

/** Conversations touching a theme: thread roots with at least two replies, outside salons. */
export function threadsForTheme(library: Library, themeId: string): Nota[] {
  const roots = new Map<string, Nota>()
  for (const nota of notaeWithTheme(library, themeId)) {
    const root = threadRootOf(library, nota)
    if (root.salon) continue
    if (countThreadReplies(library, root.id) >= 2) roots.set(root.id, root)
  }
  return sortNewestFirst([...roots.values()])
}

export function themeUsageCounts(library: Library): ThemeUsage[] {
  return library.themes
    .map((theme) => ({
      theme,
      count: notaeWithTheme(library, theme.id).length,
    }))
    .sort(
      (left, right) =>
        right.count - left.count || left.theme.id.localeCompare(right.theme.id),
    )
}

export function salonParticipants(library: Library, salon: Salon): Persona[] {
  const slugs = salon.contributions
    .map((notaId) => library.notaById.get(notaId)?.author)
    .filter((slug): slug is string => slug !== undefined)
  return [...new Set(slugs)]
    .map((slug) => library.personaBySlug.get(slug))
    .filter((persona): persona is Persona => persona !== undefined)
}

/** Notae Contempla shows, newest first like the feed; reposts repeat what is already there. */
export function contemplaSequence(library: Library): Nota[] {
  return sortNewestFirst(library.notae.filter((nota) => nota.type !== 'repost'))
}

/**
 * Every broken reference. The build fails when the list is not empty, so a
 * broken content change never reaches the site.
 */
export function checkReferences(library: Library): string[] {
  const problems: string[] = []
  const handles = new Set<string>()
  for (const persona of library.personae) {
    if (handles.has(persona.handle))
      problems.push(`duplicate handle @${persona.handle}`)
    handles.add(persona.handle)
    for (const circle of persona.circles) {
      if (!library.circleById.has(circle))
        problems.push(`persona ${persona.slug}: unknown circle ${circle}`)
    }
  }
  for (const nota of library.notae) {
    const where = `nota ${nota.id}`
    if (!library.personaBySlug.has(nota.author))
      problems.push(`${where}: unknown author ${nota.author}`)
    for (const theme of nota.themes) {
      if (!library.themeById.has(theme))
        problems.push(`${where}: unknown theme ${theme}`)
    }
    if (nota.parent && !library.notaById.has(nota.parent)) {
      problems.push(`${where}: dangling parent ${nota.parent}`)
    }
    if (nota.ref) {
      const target = library.notaById.get(nota.ref)
      if (!target) problems.push(`${where}: dangling ref ${nota.ref}`)
      else if (target.type === 'repost')
        problems.push(`${where}: refers to a repost`)
    }
    if (nota.salon && !library.salonById.has(nota.salon)) {
      problems.push(`${where}: unknown salon ${nota.salon}`)
    }
  }
  for (const salon of library.salons) {
    for (const contribution of salon.contributions) {
      if (library.notaById.get(contribution)?.salon !== salon.id) {
        problems.push(
          `salon ${salon.id}: ${contribution} is not a contribution of this salon`,
        )
      }
    }
  }
  for (const connection of library.connections) {
    for (const slug of [connection.from, connection.to]) {
      if (!library.personaBySlug.has(slug))
        problems.push(`connection: unknown persona ${slug}`)
    }
  }
  for (const id of [
    ...library.featured.conversation.notae,
    ...library.featured.quotes.notae,
  ]) {
    if (!library.notaById.has(id)) problems.push(`featured: unknown nota ${id}`)
  }
  return problems
}
