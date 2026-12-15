import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

/**
 * Fails when a built page outgrows its HTML or JavaScript budget. Slim the
 * page instead of raising a budget; the sprite has its own limit because
 * every page shares one cached copy.
 */

const DIST = fileURLToPath(new URL('../dist/', import.meta.url))
const BUDGETS = {
  htmlBytes: 400_000,
  scriptBytesPerPage: 30_000,
  spriteBytes: 800_000,
}

function files(directory: string): string[] {
  return readdirSync(directory, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => join(entry.parentPath, entry.name))
}

const problems: string[] = []
for (const path of files(DIST).filter((file) => file.endsWith('.html'))) {
  const html = readFileSync(path, 'utf8')
  const name = relative(DIST, path)
  if (html.length > BUDGETS.htmlBytes) {
    problems.push(`${name}: HTML ${html.length} bytes > ${BUDGETS.htmlBytes}`)
  }
  const scripts = [...html.matchAll(/<script[^>]+src="([^"]+)"/g)].map(
    (match) => match[1] ?? '',
  )
  const scriptBytes = scripts.reduce((sum, src) => {
    const file = join(DIST, src)
    return sum + statSync(file).size
  }, 0)
  if (scriptBytes > BUDGETS.scriptBytesPerPage) {
    problems.push(
      `${name}: JavaScript ${scriptBytes} bytes > ${BUDGETS.scriptBytesPerPage}`,
    )
  }
}
const sprite = statSync(join(DIST, 'avatars.svg')).size
if (sprite > BUDGETS.spriteBytes)
  problems.push(`avatars.svg: ${sprite} bytes > ${BUDGETS.spriteBytes}`)

for (const problem of problems) console.error(problem)
if (problems.length > 0) process.exit(1)
console.log('budget: every page within budget')
