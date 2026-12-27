/**
 * Memoized loading of package-owned rule packs.
 *
 * Rule packs ship with the plugin, are read-only at runtime and are small, so
 * they are parsed once per process and reused. Keeping the reads here means the
 * pure check core still receives a plain `Ruleset` value and stays testable
 * without a plugin context.
 */

import { readFile, stat } from 'node:fs/promises'
import { basename, dirname } from 'node:path'
import { loadRuleset } from './ruleset.ts'
import { loadExternalRulepack } from './rulepack.ts'
import type { Ruleset } from './rules.ts'

const cache = new Map<string, Promise<Ruleset>>()

/**
 * Load and cache a rule pack by absolute path.
 * Supports both legacy YAML rule files and standalone `rulepack-spec v0.1`
 * directories (or their `pack.manifest.json` file).
 * @param path - absolute path to the rule-pack YAML or rulepack directory.
 * @returns the validated ruleset.
 */
export function loadRulesetFile(path: string, maxBytes = 20 * 1024 * 1024, signal?: AbortSignal): Promise<Ruleset> {
  signal?.throwIfAborted()
  const cached = cache.get(path)
  if (cached !== undefined) return cached
  const pending = stat(path).then(async (info) => {
    signal?.throwIfAborted()
    if (info.isDirectory()) {
      return loadExternalRulepack(path)
    }
    if (basename(path) === 'pack.manifest.json') {
      return loadExternalRulepack(dirname(path))
    }
    if (info.size > maxBytes) throw new Error(`规则库文件过大：${info.size} 字节，上限 ${maxBytes} 字节`)
    return loadRuleset(await readFile(path, { encoding: 'utf8', signal }))
  })
  cache.set(path, pending)
  pending.catch(() => cache.delete(path))
  return pending
}

/** Drop the in-process rule-pack cache (test helper). */
export function clearRulesetCache(): void {
  cache.clear()
}
