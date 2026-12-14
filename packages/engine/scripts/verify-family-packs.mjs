#!/usr/bin/env node
/**
 * Parse every shipped rule pack with the engine and with the checker's own
 * pre-migration `ruleset.ts`, then compare the canonical results.
 *
 * This is the compatibility proof for the easy half of the extraction: the 53
 * rule packs (410 rules) must load identically before and after.
 *
 * Usage: node scripts/verify-family-packs.mjs [--json]
 */

import { readFile, readdir } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { canonicalJson, loadRuleset } from '../lib/index.js'

const here = dirname(fileURLToPath(import.meta.url))
export const ENGINE_DIR = resolve(here, '..')
export const PACK_ROOT = resolve(ENGINE_DIR, '../..')
export const PLUGINS_ROOT = resolve(PACK_ROOT, '..')

/**
 * Compare engine and checker-local parsing for every roster member.
 * @param options - optional override of the two roots.
 * @returns per-checker comparison rows and totals.
 */
export async function verifyFamilyPacks({ pluginsRoot = PLUGINS_ROOT, packRoot = PACK_ROOT } = {}) {
  const roster = JSON.parse(await readFile(join(packRoot, 'checkers.json'), 'utf8'))
  const rows = []
  for (const entry of roster) {
    const dir = join(pluginsRoot, entry.name)
    const rulesDir = join(dir, 'rules')
    if (!existsSync(rulesDir)) {
      rows.push({ checker: entry.name, ok: false, reason: 'rules/ missing' })
      continue
    }
    const packs = (await readdir(rulesDir)).filter((name) => /\.ya?ml$/u.test(name)).sort()
    if (packs.length === 0) {
      rows.push({ checker: entry.name, ok: false, reason: 'no .yaml rule pack' })
      continue
    }
    const pack = join(rulesDir, packs[0])
    try {
      const text = await readFile(pack, 'utf8')
      const engine = loadRuleset(text)
      const localModule = await import(pathToFileURL(join(dir, 'src/shared/ruleset.ts')).href)
      const local = localModule.loadRuleset(text)
      const identical = canonicalJson(engine) === canonicalJson(local)
      rows.push({
        checker: entry.name,
        ok: identical,
        pack: `rules/${packs[0]}`,
        rules: engine.rules.length,
        sameAsLocal: identical,
      })
    } catch (error) {
      rows.push({ checker: entry.name, ok: false, reason: String(error?.message ?? error) })
    }
  }
  return {
    total: rows.length,
    identical: rows.filter((row) => row.sameAsLocal === true).length,
    rules: rows.reduce((sum, row) => sum + (row.rules ?? 0), 0),
    mismatches: rows.filter((row) => row.sameAsLocal !== true),
    rows,
  }
}

if (process.argv[1] !== undefined && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const result = await verifyFamilyPacks()
  if (process.argv.includes('--json')) {
    console.log(JSON.stringify(result, null, 2))
  } else {
    console.log(`family packs: ${result.identical}/${result.total} identical to local ruleset.ts, ${result.rules} rules`)
    for (const row of result.mismatches) console.log(`  MISMATCH ${row.checker}: ${row.reason ?? 'parsed output differs'}`)
  }
  if (result.identical !== result.total) process.exit(1)
}
