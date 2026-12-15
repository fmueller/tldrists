import {
  cp,
  mkdir,
  readFile,
  readdir,
  rename,
  rm,
  writeFile,
} from 'node:fs/promises'
import { join, relative, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

/**
 * `pnpm build:preview` turns `dist/` into `dist-preview/`, a copy that works
 * from any base path: as a private claude.ai artifact or straight from the
 * file system. Root-relative links become relative and point at index.html
 * files, because a preview host neither serves the site at its root nor
 * resolves directory URLs. `_astro/` becomes `assets/`, because artifact
 * hosting reserves names that start with an underscore.
 */

const website = fileURLToPath(new URL('../', import.meta.url))
const source = join(website, 'dist')
const target = join(website, 'dist-preview')

/** `/notae/abc/?x=1#y` seen from a page `depth` folders deep. */
export function relativeUrl(url: string, depth: number): string {
  const match = /^\/([^?#]*)(\?[^#]*)?(#.*)?$/.exec(url)
  if (!match) return url
  const [, path = '', query = '', hash = ''] = match
  const file = path === '' || path.endsWith('/') ? `${path}index.html` : path
  const prefix = depth === 0 ? './' : '../'.repeat(depth)
  return `${prefix}${file}${query}${hash}`
}

export function rewriteHtml(html: string, depth: number): string {
  return html
    .replaceAll('/_astro/', '/assets/')
    .replace(
      /(\s(?:href|src|data-card-href))="(\/(?!\/)[^"]*)"/g,
      (_match, attribute: string, url: string) =>
        `${attribute}="${relativeUrl(url, depth)}"`,
    )
    .replace(
      /(<script type="application\/json" id="contempla-sequence">)([^<]*)(<\/script>)/,
      (_match, open: string, json: string, close: string) => {
        const paths = JSON.parse(json) as string[]
        return `${open}${JSON.stringify(paths.map((path) => relativeUrl(path, depth)))}${close}`
      },
    )
}

async function main() {
  await rm(target, { recursive: true, force: true })
  await mkdir(target, { recursive: true })
  await cp(source, target, { recursive: true })
  await rename(join(target, '_astro'), join(target, 'assets'))
  const entries = await readdir(target, { recursive: true })
  let pages = 0
  for (const entry of entries) {
    const file = join(target, entry)
    if (entry.endsWith('.html')) {
      const depth = relative(target, file).split(sep).length - 1
      await writeFile(file, rewriteHtml(await readFile(file, 'utf8'), depth))
      pages++
    } else if (entry.endsWith('.css')) {
      // Stylesheets live in assets/ next to the fonts they name.
      const css = await readFile(file, 'utf8')
      await writeFile(file, css.replaceAll('url(/_astro/', 'url(./'))
    }
  }
  console.log(
    `wrote ${pages} pages to dist-preview/ (${entries.length} entries)`,
  )
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await main()
