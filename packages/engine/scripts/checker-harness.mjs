#!/usr/bin/env node
/**
 * Dump the deterministic outputs of one checker snapshot, for migration
 * equivalence comparison. Runs the checker's own pure core (parse → check →
 * view) on its fixture pairs and quickstart material, plus a set of invalid
 * rule packs, and writes one JSON document.
 *
 * Usage: node scripts/checker-harness.mjs <checkerDir> <outFile>
 *
 * The checker directory must already have `node_modules` linked; this script
 * only reads it.
 */

import { existsSync } from 'node:fs'
import { readFile, readdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'

const [checkerDir, outFile] = process.argv.slice(2)
if (checkerDir === undefined || outFile === undefined) {
  console.error('usage: node scripts/checker-harness.mjs <checkerDir> <outFile>')
  process.exit(2)
}

const CHECKED_AT = '2026-10-06T00:00:00.000Z'
const imp = (relative) => import(pathToFileURL(join(checkerDir, relative)).href)
const pkg = JSON.parse(await readFile(join(checkerDir, 'package.json'), 'utf8'))
const pluginName = pkg.name

const { loadRuleset } = await imp('src/shared/ruleset.ts')
const { canonicalJson } = await imp('src/shared/report.ts')
const { renderMarkdown } = await imp('src/shared/render.ts')
const { buildView } = await imp('src/view.ts')
// Bespoke checkers expose parse/check in separate modules; table checkers
// expose both from model.ts and take per-rule overrides at run time.
const bespoke = existsSync(join(checkerDir, 'src', 'check.ts'))
const { parseMaterial } = await imp(bespoke ? 'src/parse.ts' : 'src/model.ts')
const { runCheck } = await imp(bespoke ? 'src/check.ts' : 'src/model.ts')

const rulesDir = join(checkerDir, 'rules')
const packFile = (await readdir(rulesDir)).filter((name) => /\.ya?ml$/u.test(name)).sort()[0]
if (packFile === undefined) throw new Error(`no rule pack under ${rulesDir}`)
const packText = await readFile(join(rulesDir, packFile), 'utf8')
const baseRuleset = loadRuleset(packText)

function withConfiguration(ruleset, configure) {
  if (configure === undefined) return ruleset
  return {
    ...ruleset,
    rules: ruleset.rules.map((rule) =>
      configure[rule.id] === undefined ? rule : { ...rule, params: { ...rule.params, ...configure[rule.id] } },
    ),
  }
}

const oneArgParse = parseMaterial.length <= 1

function parseInput(materialText, target) {
  if (!oneArgParse) return { input: parseMaterial(materialText, target) }
  // Some bespoke checkers take a structured MaterialSource (text + metadata)
  // and read the roster from the same fixture JSON; the default harness still
  // passes a raw string to the two-argument checkers.
  const fixture = JSON.parse(materialText)
  return {
    input: parseMaterial({ target, text: fixture.text, metadata: fixture.metadata }),
    roster: fixture.roster,
  }
}

function runOne(materialText, target, configure) {
  const options = { plugin: pluginName, checkedAt: CHECKED_AT, disabledRules: [], onlyRules: [] }
  const parsed = parseInput(materialText, target)
  if (parsed.roster !== undefined) options.roster = parsed.roster
  let report
  if (bespoke) {
    report = runCheck(parsed.input, withConfiguration(baseRuleset, configure), options)
  } else {
    report = runCheck(parsed.input, baseRuleset, {
      ...options,
      ...(configure === undefined ? {} : { overrides: configure }),
    })
  }
  const view = buildView(report)
  return {
    report: JSON.parse(canonicalJson(report)),
    view,
    markdown: renderMarkdown(report),
  }
}

const outputs = {}

const fixturesRoot = join(checkerDir, 'tests', 'fixtures')
if (existsSync(fixturesRoot)) {
  const directories = (await readdir(fixturesRoot, { withFileTypes: true }))
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort()
  for (const directory of directories) {
    const cases = JSON.parse(await readFile(join(fixturesRoot, directory, 'cases.json'), 'utf8'))
    for (const pair of cases.pairs) {
      const material = await readFile(join(fixturesRoot, directory, pair.material), 'utf8')
      outputs[`fixture/${directory}/${pair.name}`] = {
        expect: pair.expect,
        ...runOne(material, pair.material, cases.configure),
      }
    }
  }
}

const quickstartInput = join(checkerDir, 'samples', 'quickstart', 'input')
if (existsSync(quickstartInput)) {
  for (const name of (await readdir(quickstartInput)).sort()) {
    const path = join(quickstartInput, name)
    const material = await readFile(path, 'utf8')
    const result = runOne(material, name, undefined)
    const expectedPath = join(checkerDir, 'samples', 'quickstart', 'expected', 'result.json')
    outputs[`quickstart/${name}`] = {
      ...result,
      quickstartSummary: {
        tool: pluginName,
        issueCount: result.report.issues.length,
        summary: result.report.summary,
        skippedCount: result.report.skipped.length,
        ...(Array.isArray(result.report.clean) ? { cleanCount: result.report.clean.length } : {}),
        ...(Array.isArray(result.report.warnings) ? { warningsCount: result.report.warnings.length } : {}),
      },
      expected: existsSync(expectedPath) ? JSON.parse(await readFile(expectedPath, 'utf8')) : undefined,
    }
  }
}

const firstRuleId = (/^  - id: ([^\n]+)$/mu.exec(packText) ?? [])[1] ?? 'DUP'
const duplicateRule =
  `rules:\n  - id: ${firstRuleId}\n    title: duplicate\n    severity: info\n    basis:\n` +
  '      document: 《X》\n      number: ""\n      clause: 一\n      excerpt: 这是另一个足够长的逐字摘录。\n      kind: direct\n      source: x\n'
const unknownDisabled = /^disabled:.*$/mu.test(packText)
  ? packText.replace(/^disabled:.*$/mu, 'disabled:\n  - NOPE-1')
  : `${packText}\ndisabled:\n  - NOPE-1\n`

const invalidPacks = {
  overstatedPrinciple: [
    'plugin: probe',
    'version: "0"',
    'rules:',
    '  - id: X-001',
    '    title: probe',
    '    severity: error',
    '    basis:',
    '      document: 《X》',
    '      number: X〔2020〕1号',
    '      clause: 第一条',
    '      excerpt: 这是一个足够长的逐字摘录示例。',
    '      kind: derived-from-principle',
    '      source: https://example.invalid/x',
  ].join('\n'),
  duplicateRuleId: packText.replace(/^rules:\n/mu, duplicateRule),
  unknownDisabled,
  shortExcerpt: packText.replace(/excerpt: .+$/mu, 'excerpt: 短'),
  missingPlugin: packText.replace(/^plugin: .+$/mu, 'namespace: nope'),
}

const validation = {}
for (const [name, source] of Object.entries(invalidPacks)) {
  try {
    loadRuleset(source)
    validation[name] = { ok: true }
  } catch (error) {
    validation[name] = { ok: false, name: error?.name, message: error?.message }
  }
}

const output = {
  checker: pluginName,
  files: {
    loadRuleset: 'src/shared/ruleset.ts',
    report: 'src/shared/report.ts',
    render: 'src/shared/render.ts',
    view: 'src/view.ts',
    check: bespoke ? 'src/parse.ts + src/check.ts' : 'src/model.ts',
  },
  ruleset: { rules: baseRuleset.rules.length, version: baseRuleset.version, plugin: baseRuleset.plugin },
  outputs,
  validation,
}

await writeFile(outFile, `${JSON.stringify(output, null, 2)}\n`, 'utf8')
console.log(`harness: ${pluginName}: ${Object.keys(outputs).length} outputs, ${Object.keys(validation).length} validation probes -> ${outFile}`)
