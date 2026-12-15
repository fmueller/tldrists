import { z } from 'astro/zod'

/**
 * Zod schemas for content/, the contract between the generator and the
 * website (docs/adr/0006-content-contract.md). They mirror the Pydantic
 * models in generator/src/tldrists_generator/content/models.py; change both
 * in the same commit.
 */

export const LANGUAGES = ['en', 'de'] as const
export type Language = (typeof LANGUAGES)[number]
export const CANONICAL_LANGUAGE: Language = 'en'

const SLUG_PATTERN = /^[a-z][a-z0-9-]*$/
const NOTA_ID_PATTERN = /^[0-9A-HJKMNP-TV-Z]{26}$/

const text = z.string().refine((value) => value.trim().length > 0, {
  message: 'must not be blank',
})
const slug = z.string().regex(SLUG_PATTERN)
const notaId = z.string().regex(NOTA_ID_PATTERN)

export const localizedSchema = z.strictObject({ en: text, de: text })
export const partlyLocalizedSchema = z.strictObject({
  en: text,
  de: text.nullish(),
})
const localizedListSchema = z
  .strictObject({ en: z.array(text).min(1), de: z.array(text).min(1) })
  .refine((lists) => lists.en.length === lists.de.length, {
    message: 'en and de lists must have the same length',
  })
const localizedUrlSchema = z.strictObject({
  en: z.url().nullish(),
  de: z.url().nullish(),
})

export const SILHOUETTE_OVERLAYS = [
  'augustine-hair',
  'short-beard',
  'bun',
  'hypatia-hair',
  'guan',
  'long-beard',
  'turban',
  'full-beard',
  'swept-hair',
  'moustache',
  'bob',
  'cowl',
  'jowl',
  'tonsure',
  'quiff',
  'high-collar',
  'parted-hair',
  'thin-moustache',
  'long-hair',
  'dense-bob',
  'upswept',
] as const
export type SilhouetteOverlay = (typeof SILHOUETTE_OVERLAYS)[number]

export const ATTRIBUTE_ICONS = [
  'heart',
  'sun',
  'scales',
  'mask',
  'hammer',
  'table',
  'typewriter',
  'astrolabe',
  'lens',
  'cog',
  'pen',
  'slips',
] as const
export type AttributeIcon = (typeof ATTRIBUTE_ICONS)[number]

export const personaSchema = z
  .strictObject({
    slug,
    handle: z.string().regex(/^[a-z][a-z0-9_]*$/),
    name: localizedSchema,
    born: z.number().int(),
    died: z.number().int(),
    circa: z.boolean().default(false),
    traditional_dates: z.boolean().default(false),
    place: localizedSchema,
    traditions: localizedListSchema,
    themes: localizedListSchema,
    summary: localizedSchema,
    history: localizedSchema,
    circles: z.array(slug).min(1),
    stations: z
      .array(
        z.strictObject({
          year: z.number().int(),
          circa: z.boolean().default(false),
          text: localizedSchema,
        }),
      )
      .default([]),
    works_note: localizedSchema.nullish(),
    works: z
      .array(
        z.strictObject({
          year: text,
          title: localizedSchema,
          url: localizedUrlSchema.default({}),
        }),
      )
      .min(1),
    attribute: z.strictObject({
      icon: z.enum(ATTRIBUTE_ICONS),
      traditional: z.boolean(),
      name: localizedSchema,
      note: localizedSchema,
    }),
    silhouette: z.strictObject({
      nose: z.number().int().min(-2).max(2),
      overlays: z.array(z.enum(SILHOUETTE_OVERLAYS)),
      glasses: z.boolean().default(false),
    }),
    voice: z.strictObject({
      note: localizedSchema,
      sheet: z.strictObject({
        style: text,
        moves: text,
        never: text,
        check: text,
      }),
    }),
  })
  .refine((persona) => persona.died > persona.born, {
    message: 'died must be after born',
  })

export const NOTA_TYPES = ['original', 'reply', 'quote', 'repost'] as const

export const notaSchema = z
  .strictObject({
    id: notaId,
    author: slug,
    type: z.enum(NOTA_TYPES),
    published_at: z.iso.datetime({ offset: true }),
    themes: z.array(slug).default([]),
    parent: notaId.nullish(),
    ref: notaId.nullish(),
    salon: slug.nullish(),
    text: partlyLocalizedSchema.nullish(),
  })
  .superRefine((nota, context) => {
    function fail(message: string) {
      context.addIssue({ code: 'custom', message })
    }
    if (nota.type === 'reply' && !nota.parent) fail('a reply needs a parent')
    if (nota.type !== 'reply' && nota.parent) fail('only replies have a parent')
    if ((nota.type === 'quote' || nota.type === 'repost') && !nota.ref) {
      fail(`a ${nota.type} needs a ref`)
    }
    if ((nota.type === 'original' || nota.type === 'reply') && nota.ref) {
      fail(`a ${nota.type} has no ref`)
    }
    if (nota.type === 'repost' && (nota.text || nota.themes.length > 0)) {
      fail('a repost carries neither text nor themes')
    }
    if (nota.type !== 'repost' && !nota.text) fail('needs text')
  })

export const themeSchema = z.strictObject({
  id: slug,
  name: localizedSchema,
  description: localizedSchema,
})

export const circleSchema = themeSchema

export const connectionSchema = z.strictObject({
  from: slug,
  to: slug,
  kind: z.enum(['influence', 'reception']),
  note: localizedSchema,
})

export const salonSchema = z.strictObject({
  id: slug,
  question: localizedSchema,
  intro: localizedSchema,
  contributions: z.array(notaId).min(2),
  themes: z.array(slug).default([]),
})

const featuredSelectionSchema = z.strictObject({
  notae: z.array(notaId).min(1),
  note: localizedSchema,
})

export const featuredSchema = z.strictObject({
  conversation: featuredSelectionSchema,
  quotes: featuredSelectionSchema,
})

export type Localized = z.infer<typeof localizedSchema>
export type PartlyLocalized = z.infer<typeof partlyLocalizedSchema>
export type Persona = z.infer<typeof personaSchema>
export type Nota = z.infer<typeof notaSchema>
export type Theme = z.infer<typeof themeSchema>
export type Circle = z.infer<typeof circleSchema>
export type Connection = z.infer<typeof connectionSchema>
export type Salon = z.infer<typeof salonSchema>
export type Featured = z.infer<typeof featuredSchema>
