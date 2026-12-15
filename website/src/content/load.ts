import { readdirSync, readFileSync } from 'node:fs'
import { basename, join, resolve } from 'node:path'
import { parse } from 'yaml'
import type { z } from 'astro/zod'
import {
  circleSchema,
  connectionSchema,
  featuredSchema,
  notaSchema,
  personaSchema,
  salonSchema,
  themeSchema,
  type Circle,
  type Connection,
  type Featured,
  type Nota,
  type Persona,
  type Salon,
  type Theme,
} from './schema'

/**
 * Reads content/ at build time. The files live outside website/ because the
 * generator writes them too (docs/adr/0006-content-contract.md), so they are
 * read directly instead of through Astro content collections, and the domain
 * code stays testable without Astro.
 */

export interface RawContent {
  personae: Persona[]
  notae: Nota[]
  themes: Theme[]
  circles: Circle[]
  connections: Connection[]
  salons: Salon[]
  featured: Featured
}

export class ContentError extends Error {
  constructor(problems: string[]) {
    super(
      `content/ is invalid:\n${problems.map((problem) => `- ${problem}`).join('\n')}`,
    )
    this.name = 'ContentError'
  }
}

/** content/ next to website/, or TLDRISTS_CONTENT_DIR when set (tests use a copy). */
export function contentDirectory(): string {
  const override = process.env['TLDRISTS_CONTENT_DIR']
  return override ? resolve(override) : resolve(process.cwd(), '..', 'content')
}

function readYaml(path: string): unknown {
  return parse(readFileSync(path, 'utf8'))
}

function describe(error: z.ZodError): string {
  return error.issues
    .map((issue) => `${issue.path.join('.') || '<root>'}: ${issue.message}`)
    .join('; ')
}

function loadDirectory<Item>(
  directory: string,
  schema: z.ZodType<Item>,
  keyOf: (item: Item) => string,
  problems: string[],
): Item[] {
  const items: Item[] = []
  const files = readdirSync(directory)
    .filter((name) => name.endsWith('.yaml'))
    .sort()
  for (const name of files) {
    const result = schema.safeParse(readYaml(join(directory, name)))
    if (!result.success) {
      problems.push(`${name}: ${describe(result.error)}`)
      continue
    }
    if (keyOf(result.data) !== basename(name, '.yaml')) {
      problems.push(
        `${name}: key ${keyOf(result.data)} does not match the file name`,
      )
    }
    items.push(result.data)
  }
  return items
}

function loadList<Item>(
  path: string,
  schema: z.ZodType<Item>,
  problems: string[],
): Item[] {
  const raw = readYaml(path)
  if (!Array.isArray(raw)) {
    problems.push(`${basename(path)}: expected a list`)
    return []
  }
  const items: Item[] = []
  raw.forEach((entry, index) => {
    const result = schema.safeParse(entry)
    if (result.success) items.push(result.data)
    else problems.push(`${basename(path)}[${index}]: ${describe(result.error)}`)
  })
  return items
}

export function loadContent(root: string = contentDirectory()): RawContent {
  const problems: string[] = []
  const featured = featuredSchema.safeParse(
    readYaml(join(root, 'featured.yaml')),
  )
  if (!featured.success) {
    problems.push(`featured.yaml: ${describe(featured.error)}`)
  }
  const content = {
    personae: loadDirectory(
      join(root, 'personae'),
      personaSchema,
      (persona) => persona.slug,
      problems,
    ),
    notae: loadDirectory(
      join(root, 'notae'),
      notaSchema,
      (nota) => nota.id,
      problems,
    ),
    themes: loadList(join(root, 'themes.yaml'), themeSchema, problems),
    circles: loadList(join(root, 'circles.yaml'), circleSchema, problems),
    connections: loadList(
      join(root, 'connections.yaml'),
      connectionSchema,
      problems,
    ),
    salons: loadDirectory(
      join(root, 'salons'),
      salonSchema,
      (salon) => salon.id,
      problems,
    ),
  }
  if (problems.length > 0 || !featured.success) throw new ContentError(problems)
  return { ...content, featured: featured.data }
}
