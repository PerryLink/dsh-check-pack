/**
 * Optional SARIF 2.1.0 rendering of a {@link Report}.
 *
 * SARIF is a machine interchange format, not the model-facing report: the
 * wording guard is enforced by `renderMarkdown` and `assertReportWording`, not
 * here. `found` / `expected` / `basis` are carried verbatim in `message.text`
 * and in `properties`, so a consumer never loses the information needed to
 * re-check a finding.
 */

import { formatBasis } from './rules.ts'
import type { Ruleset } from './rules.ts'
import type { Issue, Report, Severity } from './report.ts'

/** SARIF result level. */
export type SarifLevel = 'error' | 'warning' | 'note' | 'none'

/** Options accepted by {@link renderSarif}. */
export interface SarifOptions {
  /** Tool version reported in `tool.driver.version`; defaults to the ruleset version. */
  toolVersion?: string
  /** Enrich `tool.driver.rules` with titles and wording from the validated pack. */
  ruleset?: Ruleset
  /** Override the default severity mapping (`error` → error, `warn` → warning, `info` → note). */
  levelBySeverity?: Partial<Record<Severity, SarifLevel>>
}

const DEFAULT_LEVELS: Record<Severity, SarifLevel> = { error: 'error', warn: 'warning', info: 'note' }

interface SarifRule {
  id: string
  shortDescription: { text: string }
  defaultConfiguration?: { level: SarifLevel }
  helpUri?: string
  properties?: Record<string, unknown>
}

function levelOf(severity: Severity, override?: Partial<Record<Severity, SarifLevel>>): SarifLevel {
  return override?.[severity] ?? DEFAULT_LEVELS[severity]
}

function ruleOf(ruleId: string, ruleset: Ruleset | undefined, level: SarifLevel): SarifRule {
  const rule = ruleset?.rules.find((entry) => entry.id === ruleId)
  if (rule === undefined) return { id: ruleId, shortDescription: { text: ruleId } }
  const out: SarifRule = {
    id: rule.id,
    shortDescription: { text: rule.title },
    defaultConfiguration: { level },
    properties: { basisKind: rule.basis.kind, basis: formatBasis(rule.basis, rule.alsoBasis ?? []) },
  }
  if (/^https?:\/\//u.test(rule.basis.source)) out.helpUri = rule.basis.source
  return out
}

function resultOf(issue: Issue, level: SarifLevel, ruleIndex: number | undefined) {
  const result: Record<string, unknown> = {
    ruleId: issue.ruleId,
    level,
    message: { text: `${issue.found}；依据要求：${issue.expected}` },
    properties: {
      issueId: issue.id,
      locator: issue.locator,
      expected: issue.expected,
      basis: issue.basis,
      ...(issue.fix === undefined ? {} : { fix: issue.fix }),
      ...(issue.engine === undefined ? {} : { engine: issue.engine }),
      ...(issue.engineVersion === undefined ? {} : { engineVersion: issue.engineVersion }),
    },
  }
  if (ruleIndex !== undefined) result.ruleIndex = ruleIndex
  if (issue.locator.file !== undefined) {
    const physicalLocation: Record<string, unknown> = { artifactLocation: { uri: issue.locator.file } }
    if (issue.locator.line !== undefined) physicalLocation.region = { startLine: issue.locator.line }
    result.locations = [{ physicalLocation }]
  }
  return result
}

/**
 * Render a report as a SARIF 2.1.0 JSON document (pretty-printed).
 * @param report - canonical report value.
 * @param options - optional tool version, rule pack and severity mapping.
 * @returns SARIF JSON text ending with a newline.
 */
export function renderSarif(report: Report, options: SarifOptions = {}): string {
  const rules: SarifRule[] = []
  const ruleIndex = new Map<string, number>()
  const addRule = (rule: SarifRule): void => {
    if (ruleIndex.has(rule.id)) return
    ruleIndex.set(rule.id, rules.length)
    rules.push(rule)
  }
  if (options.ruleset !== undefined) {
    for (const rule of options.ruleset.rules) {
      addRule(ruleOf(rule.id, options.ruleset, levelOf(rule.severity, options.levelBySeverity)))
    }
  }
  const results = report.issues.map((issue) => {
    const level = levelOf(issue.severity, options.levelBySeverity)
    if (!ruleIndex.has(issue.ruleId)) addRule(ruleOf(issue.ruleId, options.ruleset, level))
    return resultOf(issue, level, ruleIndex.get(issue.ruleId))
  })
  const sarif = {
    $schema: 'https://json.schemastore.org/sarif-2.1.0.json',
    version: '2.1.0',
    runs: [
      {
        tool: {
          driver: {
            name: report.plugin,
            version: options.toolVersion ?? report.rulesetVersion,
            rules,
          },
        },
        invocations: [{ executionSuccessful: true }],
        results,
        properties: {
          target: report.target,
          checkedAt: report.checkedAt,
          rulesetVersion: report.rulesetVersion,
          summary: report.summary,
          skipped: report.skipped,
          ...(report.clean === undefined ? {} : { clean: report.clean }),
          ...(report.warnings === undefined ? {} : { warnings: report.warnings }),
        },
      },
    ],
  }
  return `${JSON.stringify(sarif, null, 2)}\n`
}
