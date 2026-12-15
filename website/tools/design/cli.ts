import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import {
  ARCHIVE_DIR,
  ARCHIVE_MANIFEST,
  readArchive,
  runAllChecks,
  sha256,
} from './check'

/**
 * `pnpm design check`    runs the drift checks (also part of the unit tests).
 * `pnpm design archive <file> <source>`  records a file added to
 *                        design/archive with its hash and where it came from.
 *                        Only for new archive entries; archived files never
 *                        change.
 */

function check(): number {
  const problems = runAllChecks()
  for (const problem of problems) console.error(problem)
  if (problems.length === 0) console.log('design: all checks passed')
  return problems.length === 0 ? 0 : 1
}

function archive(file: string | undefined, source: string | undefined): number {
  if (!file || !source) {
    console.error(
      'usage: pnpm design archive <file in design/archive> <source>',
    )
    return 1
  }
  if (!readdirSync(ARCHIVE_DIR).includes(file)) {
    console.error(`design/archive/${file} does not exist`)
    return 1
  }
  const { manifest } = readArchive()
  if (file in manifest.files) {
    console.error(
      `design/archive/${file} is already archived; it never changes`,
    )
    return 1
  }
  manifest.files[file] = {
    sha256: sha256(readFileSync(join(ARCHIVE_DIR, file))),
    source,
    archivedAt: new Date().toISOString().slice(0, 10),
  }
  writeFileSync(ARCHIVE_MANIFEST, `${JSON.stringify(manifest, null, 2)}\n`)
  console.log(`archived ${file}`)
  return 0
}

const [command, ...rest] = process.argv.slice(2)
const commands: Record<string, () => number> = {
  check,
  archive: () => archive(rest[0], rest[1]),
}
const run = command ? commands[command] : undefined
if (!run) {
  console.error('usage: pnpm design <check|archive <file> <source>>')
  process.exit(1)
}
process.exit(run())
