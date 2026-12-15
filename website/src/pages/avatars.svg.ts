import type { APIRoute } from 'astro'
import { renderAvatarSprite } from '../domain/silhouette'
import { getSite } from '../site'

/** The silhouette sprite every avatar uses (design/README.md, "Silhouettes"). */
export const GET: APIRoute = () =>
  new Response(renderAvatarSprite(getSite().library.personae), {
    headers: { 'Content-Type': 'image/svg+xml' },
  })
