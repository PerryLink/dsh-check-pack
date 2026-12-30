#!/usr/bin/env node
import { readFileSync, existsSync } from 'node:fs'
import { execFileSync } from 'node:child_process'

// In the workspace the checker sources are two levels up; in the standalone
// GitHub repo they are absent, so regeneration is opt-in and never required by CI.
if (process.env.CHECK_BUILD === '1' && existsSync('../../checkers')) {
  execFileSync(process.execPath, ['build.mjs'], { stdio: 'inherit', windowsHide: true })
  execFileSync('git', ['diff', '--exit-code', '--', 'package.json', 'cordis.patch.yml', 'checkers.json'], { stdio: 'inherit', windowsHide: true })
}

const pkg = JSON.parse(readFileSync('package.json', 'utf8'))
const rowsText = readFileSync('cordis.patch.yml', 'utf8')
const rows = JSON.parse(readFileSync('checkers.json', 'utf8'))
const rowCount = (rowsText.match(/- id:/g) ?? []).length
if (rows.length !== 53) throw new Error(`checkers.json: expected 53 rows, got ${rows.length}`)
if (rowCount !== 53) throw new Error(`cordis.patch.yml: expected 53 rows, got ${rowCount}`)
if (Object.keys(pkg.dependencies).length !== 53) throw new Error(`package.json: expected 53 deps, got ${Object.keys(pkg.dependencies).length}`)
if (pkg.dsh?.bundle?.patch !== './cordis.patch.yml') throw new Error('package.json: bundle patch missing')
const deps = new Map(Object.entries(pkg.dependencies))
for (const row of rows) {
  if (deps.get(row.name) !== row.version) throw new Error(`version mismatch for ${row.name}: ${deps.get(row.name)} != ${row.version}`)
  if (!rowsText.includes(`id: ${row.id}`) || !rowsText.includes(`name: ${row.name}`)) throw new Error(`patch row missing for ${row.name}`)
}
for (const file of ['install-pack.sh', 'install-pack.ps1', 'packs/packs.json', 'verify.mjs', 'scripts/check-domain-packs.mjs']) {
  if (!pkg.files.includes(file)) throw new Error(`package.json files[] is missing ${file}`)
}
for (const readme of ['README.md', 'README-en.md', 'README-es.md', 'README-pt.md', 'README-hi.md']) {
  const text = readFileSync(readme, 'utf8')
  if (!text.includes('dsh-check-pack')) throw new Error(`${readme}: does not name dsh-check-pack`)
}
if (pkg.dshWorkshop && pkg.dshWorkshop.schema !== 'omdsh-workshop-package/v1') {
  throw new Error(`package.json: unexpected dshWorkshop.schema ${pkg.dshWorkshop.schema}`)
}
if (!pkg.engines?.dsh || !/0\.4\./.test(String(pkg.engines.dsh))) {
  throw new Error(`package.json: engines.dsh (${pkg.engines?.dsh || 'missing'}) must cover the 0.4.0-rc.1 baseline`)
}
if (!pkg.engines?.node || !/26\.13\.1/.test(String(pkg.engines.node))) {
  throw new Error(`package.json: engines.node (${pkg.engines?.node || 'missing'}) must include Node 26 compatibility (>=26.13.1)`)
}

const args = process.argv.slice(2)
const checkRegistry = args.includes('--check-registry')
const regIdx = args.indexOf('--registry')
const registryBase = (regIdx >= 0 && args[regIdx + 1] ? args[regIdx + 1] : (process.env.NPM_CONFIG_REGISTRY || 'https://registry.npmjs.org')).replace(/\/+$/, '')

if (checkRegistry) {
  const missing = []
  for (const [name, version] of deps.entries()) {
    const url = `${registryBase}/${encodeURIComponent(name)}/${encodeURIComponent(version)}`
    try {
      const res = await fetch(url, { method: 'HEAD', signal: AbortSignal.timeout(10_000) })
      if (!res.ok) missing.push(`${name}@${version} (HTTP ${res.status})`)
    } catch (err) {
      missing.push(`${name}@${version} (${err instanceof Error ? err.message : String(err)})`)
    }
  }
  if (missing.length > 0) {
    throw new Error(`registry preflight failed (${missing.length}/${deps.size} unreachable at ${registryBase}):\n  - ${missing.join('\n  - ')}`)
  }
  console.log(`registry OK: all ${deps.size} locked versions reachable at ${registryBase}`)
}

console.log(`suite OK: ${rowCount} rows, ${deps.size} dependencies`)
