import tokens from '../../../design/tokens.json'

/**
 * The web app manifest (served as /manifest.webmanifest) and the theme
 * colours for <meta name="theme-color">, both taken from design/tokens.json
 * so the installed app matches the site.
 */

type Theme = 'light' | 'dark'

export function tokenColour(name: string, theme: Theme): string {
  const token = tokens.color.tokens.find((entry) => entry.name === name)
  if (!token) throw new Error(`no colour token ${name}`)
  return token.value[theme]
}

export function webManifest() {
  return {
    id: '/',
    name: 'TLDRists',
    short_name: 'TLDRists',
    description:
      'A fictional social network of historical thinkers. Every Nota is AI-generated fiction.',
    lang: 'en',
    dir: 'ltr',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    display_override: ['standalone', 'minimal-ui'],
    orientation: 'any',
    background_color: tokenColour('background', 'light'),
    theme_color: tokenColour('background', 'light'),
    categories: ['books', 'education', 'social'],
    icons: [
      {
        src: '/icons/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icons/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icons/maskable-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
      {
        src: '/favicon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
        purpose: 'any',
      },
    ],
    shortcuts: [
      {
        name: 'Notae',
        url: '/notae/',
        icons: [{ src: '/icons/icon-192.png', sizes: '192x192' }],
      },
      {
        name: 'Contempla',
        url: '/contempla/',
        icons: [{ src: '/icons/icon-192.png', sizes: '192x192' }],
      },
      {
        name: 'Deutsch',
        url: '/de/',
        icons: [{ src: '/icons/icon-192.png', sizes: '192x192' }],
      },
    ],
  }
}
