/**
 * External declarative rulepack loader (rulepack-spec v0.1).
 *
 * Loads a standalone rulepack directory (`pack.manifest.json`, `sources/sources.json`,
 * `rules/core.json`), enforces `executable: false` (blocking any script files in the
 * pack directory), verifies SHA-256 checksums, validates structured `exceptionLogic`,
 * and converts the pack into a standard `Ruleset` compatible with all `dsh-*` checkers.
 */

import crypto from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import { loadRulesetObject } from './ruleset.ts'
import type { ExceptionLogic, Rule, Ruleset } from './rules.ts'
import { YamlSubsetError } from './yaml.ts'

const FORBIDDEN_SCRIPT_EXTS = new Set(['.js', '.mjs', '.cjs', '.ts', '.tsx', '.py', '.sh', '.ps1', '.bat', '.cmd'])

export interface SkippedUnsupported {
  rule: string
  status: 'SKIPPED_UNSUPPORTED'
  missingCapabilities: string[]
  reason: string
}

export interface LoadExternalRulepackOptions {
  /** Verify SHA-256 checksums declared in pack.manifest.json (default: true). */
  verifyChecksums?: boolean
  /** Override target plugin name recorded on the returned Ruleset. */
  plugin?: string
}

function sha256File(filePath: string): string {
  const bytes = fs.readFileSync(filePath)
  return `sha256:${crypto.createHash('sha256').update(bytes).digest('hex')}`
}

function assertNoExecutableFiles(dir: string): void {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      assertNoExecutableFiles(full)
    } else if (entry.isFile()) {
      const ext = path.extname(entry.name).toLowerCase()
      if (FORBIDDEN_SCRIPT_EXTS.has(ext)) {
        throw new YamlSubsetError(`rulepack contains forbidden executable file: ${entry.name}`)
      }
    }
  }
}

/** Validate structured exceptionLogic (forbids arbitrary string expressions). */
export function validateExceptionLogic(logic: unknown, where = 'exceptionLogic'): asserts logic is ExceptionLogic {
  if (typeof logic !== 'object' || logic === null || Array.isArray(logic)) {
    throw new YamlSubsetError(`${where}: expected a structured object (string expressions are forbidden)`)
  }
  const obj = logic as Record<string, unknown>
  const keys = Object.keys(obj)
  if (keys.length !== 1) {
    throw new YamlSubsetError(`${where}: expected exactly one operator key`)
  }
  const op = keys[0]
  if (op === 'paramEq') {
    const inner = obj.paramEq as Record<string, unknown>
    if (!inner || typeof inner.key !== 'string' || inner.value === undefined) {
      throw new YamlSubsetError(`${where}.paramEq: requires key (string) and value`)
    }
    return
  }
  if (op === 'paramIn') {
    const inner = obj.paramIn as Record<string, unknown>
    if (!inner || typeof inner.key !== 'string' || !Array.isArray(inner.values)) {
      throw new YamlSubsetError(`${where}.paramIn: requires key (string) and values (array)`)
    }
    return
  }
  if (op === 'allOf' || op === 'anyOf') {
    const list = obj[op]
    if (!Array.isArray(list) || list.length === 0) {
      throw new YamlSubsetError(`${where}.${op}: requires non-empty array`)
    }
    list.forEach((item, idx) => validateExceptionLogic(item, `${where}.${op}[${idx}]`))
    return
  }
  if (op === 'not') {
    validateExceptionLogic(obj.not, `${where}.not`)
    return
  }
  throw new YamlSubsetError(`${where}: unsupported operator "${op}"`)
}

/** Deterministically evaluate structured exceptionLogic against runtime params. */
export function evaluateExceptionLogic(logic: ExceptionLogic, params: Record<string, unknown>): boolean {
  if ('paramEq' in logic) {
    return params[logic.paramEq.key] === logic.paramEq.value
  }
  if ('paramIn' in logic) {
    return logic.paramIn.values.includes(params[logic.paramIn.key] as string | number | boolean)
  }
  if ('allOf' in logic) {
    return logic.allOf.every((child) => evaluateExceptionLogic(child, params))
  }
  if ('anyOf' in logic) {
    return logic.anyOf.some((child) => evaluateExceptionLogic(child, params))
  }
  if ('not' in logic) {
    return !evaluateExceptionLogic(logic.not, params)
  }
  return false
}

/**
 * Partition rules by host capabilities. Any rule declaring a capability not
 * present in `supportedCapabilities` degrades honestly to `SKIPPED_UNSUPPORTED`.
 */
export function filterRulesByCapabilities(
  rules: readonly Rule[],
  supportedCapabilities: readonly string[],
): { runnable: Rule[]; skippedUnsupported: SkippedUnsupported[] } {
  const supported = new Set(supportedCapabilities)
  const runnable: Rule[] = []
  const skippedUnsupported: SkippedUnsupported[] = []
  for (const rule of rules) {
    const req = rule.requiredCapabilities ?? []
    const missing = req.filter((cap) => !supported.has(cap))
    if (missing.length > 0) {
      skippedUnsupported.push({
        rule: rule.id,
        status: 'SKIPPED_UNSUPPORTED',
        missingCapabilities: missing,
        reason: `当前运行环境缺少能力 [${missing.join(', ')}]，本条诚实降级为 SKIPPED_UNSUPPORTED，不作通过判定`,
      })
    } else {
      runnable.push(rule)
    }
  }
  return { runnable, skippedUnsupported }
}

/** Load and verify a standalone rulepack-spec v0.1 directory into a standard Ruleset. */
export function loadExternalRulepack(packDir: string, options: LoadExternalRulepackOptions = {}): Ruleset {
  const resolvedDir = path.resolve(packDir)
  assertNoExecutableFiles(resolvedDir)

  const manifestPath = path.join(resolvedDir, 'pack.manifest.json')
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8')) as Record<string, unknown>
  if (manifest.executable !== false) {
    throw new YamlSubsetError('rulepack manifest must explicitly declare executable: false')
  }
  if (manifest.containsClassifiedMaterial !== false) {
    throw new YamlSubsetError('rulepack manifest must explicitly declare containsClassifiedMaterial: false')
  }

  if (options.verifyChecksums !== false && manifest.checksums && typeof manifest.checksums === 'object') {
    for (const [relPath, expected] of Object.entries(manifest.checksums as Record<string, string>)) {
      const actual = sha256File(path.join(resolvedDir, relPath))
      if (actual !== expected) {
        throw new YamlSubsetError(`rulepack checksum mismatch for ${relPath}: expected ${expected}, got ${actual}`)
      }
    }
  }

  const sourcesDoc = JSON.parse(fs.readFileSync(path.join(resolvedDir, 'sources', 'sources.json'), 'utf8')) as {
    sources: Array<Record<string, unknown>>
  }
  const sourceMap = new Map<string, Record<string, unknown>>()
  for (const src of sourcesDoc.sources ?? []) {
    if (typeof src.sourceId === 'string') sourceMap.set(src.sourceId, src)
  }

  const coreDoc = JSON.parse(fs.readFileSync(path.join(resolvedDir, 'rules', 'core.json'), 'utf8')) as {
    rules: Array<Record<string, unknown>>
    disabled?: string[]
  }

  const adaptedRules = (coreDoc.rules ?? []).map((rawRule, idx) => {
    const rawBasis = (rawRule.basis ?? {}) as Record<string, unknown>
    const sourceId = typeof rawBasis.sourceId === 'string' ? rawBasis.sourceId : ''
    const src = sourceMap.get(sourceId)
    if (!src) {
      throw new YamlSubsetError(`rules[${idx}].basis.sourceId "${sourceId}" not found in sources/sources.json`)
    }
    if (rawRule.exceptionLogic !== undefined && rawRule.exceptionLogic !== null) {
      validateExceptionLogic(rawRule.exceptionLogic, `rules[${idx}].exceptionLogic`)
    }
    return {
      ...rawRule,
      basis: {
        document: src.document,
        number: src.number ?? '',
        clause: rawBasis.clause,
        excerpt: rawBasis.excerpt ?? '',
        paraphrase: rawBasis.paraphrase,
        kind: rawBasis.kind,
        source: src.officialUrl ?? `sourceId:${sourceId}`,
        copyrightTier: src.copyrightTier,
        sourceId,
      },
    }
  })

  return loadRulesetObject({
    plugin: options.plugin ?? String(manifest.packId ?? 'external-rulepack'),
    version: String(manifest.version ?? '0.0.0'),
    rules: adaptedRules,
    disabled: coreDoc.disabled ?? [],
  })
}
