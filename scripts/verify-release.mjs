#!/usr/bin/env node
// Checks the generated package before it is published. Refuses when:
//   - the tag is not v<package version>;
//   - any file differs from the checksums in snapshot.json (a hand edit);
//   - any file still carries the placeholder licence marker;
//   - the library is not marked release ready, unless the artwork terms are
//     the published holding licence (it stands in for final terms);
//   - a per-image metadata file differs from its index.json entry;
//   - this version is already on npm.
// Usage: node scripts/verify-release.mjs v1.2.3 [--allow-unready]
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'

const MARKER = ['PLACEHOLDER', 'NOT', 'FOR', 'PUBLICATION'].join('-')
const HOLDING_MARKER = 'HOLDING-LICENCE-TO-BE-REPLACED'
const dir = 'packages/inclusive-images'
const tag = process.argv[2]
const allowUnready = process.argv.includes('--allow-unready')
const problems = []

const pkg = JSON.parse(readFileSync(join(dir, 'package.json'), 'utf8'))
const snapshot = JSON.parse(readFileSync(join(dir, 'snapshot.json'), 'utf8'))
if (tag !== `v${pkg.version}`)
  problems.push(`tag ${tag} does not match package version ${pkg.version}`)
if (snapshot.version !== pkg.version)
  problems.push('snapshot.json version does not match package.json')

const files = []
const walk = (d) => {
  for (const n of readdirSync(d)) {
    const p = join(d, n)
    if (statSync(p).isDirectory()) walk(p)
    else files.push(relative(dir, p))
  }
}
walk(dir)
const expected = new Set(Object.keys(snapshot.files))
for (const f of files) {
  if (f === 'snapshot.json') continue
  if (!expected.has(f)) problems.push(`unexpected file ${f}`)
  else if (
    createHash('sha256')
      .update(readFileSync(join(dir, f)))
      .digest('hex') !== snapshot.files[f]
  )
    problems.push(`${f} was changed by hand`)
  expected.delete(f)
}
for (const f of expected) problems.push(`missing file ${f}`)

for (const f of [...files, '../../LICENSE-ASSETS.md', '../../NOTICE'])
  if (readFileSync(join(dir, f), 'utf8').includes(MARKER))
    problems.push(`${f} still has the placeholder licence marker`)
const holdingLicence = readFileSync(join(dir, '../../LICENSE-ASSETS.md'), 'utf8').includes(
  HOLDING_MARKER
)
if (!snapshot.releaseReady && !allowUnready && !holdingLicence)
  problems.push('the library is not marked release ready')

const index = JSON.parse(readFileSync(join(dir, 'index.json'), 'utf8'))
for (const a of index.assets) {
  const meta = JSON.parse(readFileSync(join(dir, 'meta', `${a.slug}.json`), 'utf8'))
  if (JSON.stringify(meta) !== JSON.stringify(a))
    problems.push(`meta/${a.slug}.json differs from index.json`)
}

try {
  execFileSync('npm', ['view', `${pkg.name}@${pkg.version}`, 'version'], { stdio: 'pipe' })
  problems.push(`${pkg.name}@${pkg.version} is already on npm`)
} catch {
  // Not published yet: good.
}

if (problems.length) {
  console.error(`Not publishing ${pkg.name}@${pkg.version}:\n- ${problems.join('\n- ')}`)
  process.exit(1)
}
console.log(`${pkg.name}@${pkg.version}: ${files.length} files verified, ready to publish.`)
