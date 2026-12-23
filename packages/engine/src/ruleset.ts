/**
 * Rule-pack loading and validation.
 *
 * `loadRuleset` is the only entry point. It fails loudly rather than producing a
 * short report, and it enforces three rules that keep the family honest:
 *
 *  1. every rule carries an id, a severity and a complete citable basis;
 *  2. rule ids are unique and every requested disable names a real rule;
 *  3. a check whose basis is a general principle, or a locally configured
 *     threshold, may not be declared `error` — those are leads for human review,
 *     not statements about a violated requirement.
 */

import { YamlSubsetError, parseYaml, requireString } from './yaml.ts'
import { SEVERITY_CEILING, SEVERITY_RANK } from './rules.ts'
import type { Basis, BasisKind, CopyrightTier, ExceptionLogic, Rule, Ruleset } from './rules.ts'
import type { Severity } from './report.ts'

const SEVERITIES: readonly Severity[] = ['error', 'warn', 'info']
const BASIS_KINDS: readonly BasisKind[] = ['direct', 'derived-from-principle', 'institutional-configuration']
const COPYRIGHT_TIERS: readonly CopyrightTier[] = ['public_domain', 'metadata_only']

function asRecord(value: unknown, where: string): Record<string, unknown> {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    throw new YamlSubsetError(`${where}: expected a mapping`)
  }
  return value as Record<string, unknown>
}

function asStringArray(value: unknown, where: string): string[] {
  if (value === undefined || value === null) return []
  if (!Array.isArray(value)) throw new YamlSubsetError(`${where}: expected a sequence`)
  return value.map((entry) => {
    if (typeof entry !== 'string') throw new YamlSubsetError(`${where}: expected string entries`)
    return entry
  })
}

function parseBasis(value: unknown, where: string): Basis {
  const source = asRecord(value, where)
  const kindRaw = requireString(source, 'kind', where)
  if (!BASIS_KINDS.includes(kindRaw as BasisKind)) {
    throw new YamlSubsetError(`${where}: kind must be one of ${BASIS_KINDS.join(' / ')}`)
  }
  const tierRaw = source.copyrightTier
  let copyrightTier: CopyrightTier | undefined
  if (tierRaw !== undefined && tierRaw !== null) {
    if (typeof tierRaw !== 'string' || !COPYRIGHT_TIERS.includes(tierRaw as CopyrightTier)) {
      throw new YamlSubsetError(`${where}: copyrightTier must be one of ${COPYRIGHT_TIERS.join(' / ')}`)
    }
    copyrightTier = tierRaw as CopyrightTier
  }
  const paraphrase = typeof source.paraphrase === 'string' ? source.paraphrase : undefined
  const sourceId = typeof source.sourceId === 'string' ? source.sourceId : undefined
  const excerptRaw = typeof source.excerpt === 'string' ? source.excerpt : ''

  if (copyrightTier === 'metadata_only') {
    if (excerptRaw.trim().length >= 80) {
      throw new YamlSubsetError(`${where}: metadata_only basis must not embed long verbatim excerpts`)
    }
    if (!paraphrase || paraphrase.trim().length < 8) {
      throw new YamlSubsetError(`${where}: metadata_only basis requires a non-trivial paraphrase (>= 8 chars)`)
    }
  } else {
    requireString(source, 'excerpt', where)
    if (excerptRaw.trim().length < 8) {
      throw new YamlSubsetError(`${where}: excerpt is too short to be a verbatim quotation`)
    }
  }

  const basis: Basis = {
    document: requireString(source, 'document', where),
    number: typeof source.number === 'string' ? source.number : '',
    clause: requireString(source, 'clause', where),
    excerpt: excerptRaw,
    kind: kindRaw as BasisKind,
    source: requireString(source, 'source', where),
    ...(copyrightTier ? { copyrightTier } : {}),
    ...(paraphrase ? { paraphrase } : {}),
    ...(sourceId ? { sourceId } : {}),
  }
  return basis
}

function parseRule(value: unknown, index: number): Rule {
  const where = `rules[${index}]`
  const source = asRecord(value, where)
  const id = requireString(source, 'id', where)
  const severityRaw = requireString(source, 'severity', where)
  if (!SEVERITIES.includes(severityRaw as Severity)) {
    throw new YamlSubsetError(`${where}: severity must be one of ${SEVERITIES.join(' / ')}`)
  }
  const basis = parseBasis(source.basis, `${where}.basis`)
  const severity = severityRaw as Severity
  const ceiling = SEVERITY_CEILING[basis.kind]
  if (SEVERITY_RANK[severity] > SEVERITY_RANK[ceiling]) {
    throw new YamlSubsetError(
      `${where} (${id}): severity "${severity}" is not allowed for a "${basis.kind}" basis; ` +
        `the strongest permitted severity is "${ceiling}"`,
    )
  }
  const rule: Rule = {
    id,
    title: requireString(source, 'title', where),
    severity,
    basis,
    params: source.params === undefined || source.params === null ? {} : asRecord(source.params, `${where}.params`),
  }
  if (source.alsoBasis !== undefined && source.alsoBasis !== null) {
    if (!Array.isArray(source.alsoBasis)) throw new YamlSubsetError(`${where}.alsoBasis: expected a sequence`)
    rule.alsoBasis = source.alsoBasis.map((entry, offset) => parseBasis(entry, `${where}.alsoBasis[${offset}]`))
  }
  if (typeof source.note === 'string') rule.note = source.note
  if (source.requiredCapabilities !== undefined && source.requiredCapabilities !== null) {
    rule.requiredCapabilities = asStringArray(source.requiredCapabilities, `${where}.requiredCapabilities`)
  }
  if (source.exceptionLogic !== undefined && source.exceptionLogic !== null) {
    if (typeof source.exceptionLogic === 'string') {
      throw new YamlSubsetError(`${where}.exceptionLogic: string expressions are forbidden; use structured exceptionLogic`)
    }
    rule.exceptionLogic = source.exceptionLogic as ExceptionLogic
  }
  return rule
}

/** Validate an already-parsed rule package mapping. */
function parseRuleset(root: Record<string, unknown>): Ruleset {
  const plugin = requireString(root, 'plugin', 'ruleset')
  const version = requireString(root, 'version', 'ruleset')
  const rulesRaw = root.rules
  if (!Array.isArray(rulesRaw) || rulesRaw.length === 0) {
    throw new YamlSubsetError('ruleset: "rules" must be a non-empty sequence')
  }
  const rules = rulesRaw.map((entry, index) => parseRule(entry, index))
  const crossRaw = root.crossRules
  if (crossRaw !== undefined && crossRaw !== null && !Array.isArray(crossRaw)) {
    throw new YamlSubsetError('ruleset: "crossRules" must be a sequence')
  }
  const crossRules = Array.isArray(crossRaw) ? crossRaw.map((entry, index) => parseRule(entry, index)) : []
  const seen = new Set<string>()
  for (const rule of [...rules, ...crossRules]) {
    if (seen.has(rule.id)) throw new YamlSubsetError(`ruleset: duplicate rule id "${rule.id}"`)
    seen.add(rule.id)
  }
  const disabled = asStringArray(root.disabled, 'ruleset.disabled')
  for (const id of disabled) {
    if (!seen.has(id)) throw new YamlSubsetError(`ruleset.disabled: unknown rule id "${id}"`)
  }
  return { version, plugin, rules, disabled, ...(crossRules.length > 0 ? { crossRules } : {}) }
}

/**
 * Parse and validate a rule pack from an already-parsed value, e.g. the result
 * of `JSON.parse`. Same checks and the same `YamlSubsetError` messages as
 * {@link loadRuleset}.
 * @param value - parsed rule-pack mapping.
 * @returns the validated ruleset.
 */
export function loadRulesetObject(value: unknown): Ruleset {
  return parseRuleset(asRecord(value, 'ruleset'))
}

/**
 * Parse and validate a rule pack.
 * @param source - YAML text of the rule pack.
 * @returns the validated ruleset.
 */
export function loadRuleset(source: string): Ruleset {
  return parseRuleset(asRecord(parseYaml(source), 'ruleset'))
}

/** Look up one rule by id, throwing when the pack does not declare it. */
export function ruleById(ruleset: Ruleset, id: string): Rule {
  const rule = [...ruleset.rules, ...(ruleset.crossRules ?? [])].find((entry) => entry.id === id)
  if (rule === undefined) throw new YamlSubsetError(`ruleset: rule "${id}" is not declared`)
  return rule
}

/** Read a numeric rule parameter, falling back when absent. */
export function paramNumber(rule: Rule, key: string, fallback: number): number {
  const value = rule.params[key]
  if (value === undefined) return fallback
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    throw new YamlSubsetError(`rule ${rule.id}: params.${key} must be a number`)
  }
  return value
}

/** Read a string-list rule parameter, falling back when absent. */
export function paramStrings(rule: Rule, key: string, fallback: readonly string[]): string[] {
  const value = rule.params[key]
  if (value === undefined) return [...fallback]
  if (!Array.isArray(value) || value.some((entry) => typeof entry !== 'string')) {
    throw new YamlSubsetError(`rule ${rule.id}: params.${key} must be a list of strings`)
  }
  return value as string[]
}

/**
 * Read a rule parameter that the rule pack deliberately left unset because the
 * value is a local policy. Fails loudly instead of inventing a default.
 * @param rule - the rule declaring the parameter.
 * @param key - parameter name.
 * @returns the configured value.
 */
export function requireConfiguredParam(rule: Rule, key: string): unknown {
  const value = rule.params[key]
  if (value === undefined || value === null || value === '') {
    throw new YamlSubsetError(
      `rule ${rule.id}: params.${key} must be filled in for this deployment; ` +
        'the rule pack ships it empty on purpose because no national threshold exists',
    )
  }
  return value
}

/** Read a parameter as a mapping of level name to positive number. */
export function paramNumberMap(rule: Rule, key: string): Record<string, number> {
  const value = rule.params[key]
  if (value === undefined || value === null) return {}
  const source = asRecord(value, `rule ${rule.id}: params.${key}`)
  const out: Record<string, number> = {}
  for (const [level, raw] of Object.entries(source)) {
    if (typeof raw !== 'number' || !Number.isFinite(raw) || raw <= 0) {
      throw new YamlSubsetError(`rule ${rule.id}: params.${key}.${level} must be a positive number`)
    }
    out[level] = raw
  }
  return out
}
