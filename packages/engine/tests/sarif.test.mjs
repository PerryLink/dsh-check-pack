import { test } from 'node:test'
import assert from 'node:assert/strict'
import { issueId, makeReport, renderSarif } from '../lib/index.js'

const PLUGIN = 'probe-plugin'
const CHECKED_AT = '2026-12-14T00:00:00.000Z'

const RULESET = {
  plugin: PLUGIN,
  version: '2026.1',
  disabled: [],
  rules: [
    {
      id: 'D-001',
      title: '必填项不得为空',
      severity: 'error',
      basis: {
        document: '《规范》',
        number: '测发〔2026〕1号',
        clause: '第一条',
        excerpt: '这是一个足够长的逐字摘录示例。',
        kind: 'direct',
        source: 'https://example.invalid/spec.pdf',
      },
      params: {},
    },
    {
      id: 'P-001',
      title: '原则性提示',
      severity: 'warn',
      basis: { document: '《规范》', number: '', clause: '第二条', excerpt: '另一个足够长的逐字摘录示例。', kind: 'derived-from-principle', source: '本地记录' },
      params: {},
    },
  ],
}

function makeReportFixture() {
  const locator = { file: 'material.yaml', page: 2, line: 7, column: '金额' }
  return makeReport({
    plugin: PLUGIN,
    target: 'material.yaml',
    rulesetVersion: '2026.1',
    checkedAt: CHECKED_AT,
    issues: [
      {
        id: issueId(PLUGIN, 'D-001', locator),
        ruleId: 'D-001',
        severity: 'error',
        locator,
        found: '字段为空',
        expected: '应填写金额',
        basis: '《规范》 第一条：「摘录」',
        fix: '补填金额',
      },
      {
        id: issueId(PLUGIN, 'P-001', { row: 3 }),
        ruleId: 'P-001',
        severity: 'warn',
        locator: { row: 3 },
        found: '金额偏高',
        expected: '与合同一致',
        basis: '《规范》 第二条：「摘录」',
        engine: 'calc',
        engineVersion: '1.2.3',
      },
    ],
    skipped: [{ rule: 'I-001', reason: '材料不足' }],
    warnings: ['reader note'],
  })
}

test('renderSarif emits a deterministic SARIF 2.1.0 document', () => {
  const report = makeReportFixture()
  const first = renderSarif(report)
  const second = renderSarif(report)
  assert.equal(first, second)
  assert.ok(first.endsWith('\n'))
  const sarif = JSON.parse(first)
  assert.equal(sarif.$schema, 'https://json.schemastore.org/sarif-2.1.0.json')
  assert.equal(sarif.version, '2.1.0')
  assert.equal(sarif.runs.length, 1)
  const run = sarif.runs[0]
  assert.equal(run.tool.driver.name, PLUGIN)
  assert.equal(run.tool.driver.version, '2026.1')
  assert.equal(run.invocations[0].executionSuccessful, true)
  assert.deepEqual(run.properties.skipped, [{ rule: 'I-001', reason: '材料不足' }])
  assert.deepEqual(run.properties.warnings, ['reader note'])
  assert.deepEqual(run.properties.summary, { error: 1, warn: 1, info: 0 })
  assert.deepEqual(run.results.map((result) => [result.ruleId, result.level]), [
    ['D-001', 'error'],
    ['P-001', 'warning'],
  ])
})

test('results carry locations only when the locator names a file, and keep full locator data', () => {
  const report = makeReportFixture()
  const sarif = JSON.parse(renderSarif(report))
  const [first, second] = sarif.runs[0].results
  assert.deepEqual(first.locations, [
    { physicalLocation: { artifactLocation: { uri: 'material.yaml' }, region: { startLine: 7 } } },
  ])
  assert.equal('locations' in second, false)
  assert.deepEqual(second.properties.locator, { row: 3 })
  assert.equal(second.properties.engine, 'calc')
  assert.equal(second.properties.engineVersion, '1.2.3')
  assert.equal(first.properties.fix, '补填金额')
  assert.equal(first.properties.issueId, issueId(PLUGIN, 'D-001', { file: 'material.yaml', page: 2, line: 7, column: '金额' }))
  assert.equal(second.message.text, '金额偏高；依据要求：与合同一致')
})

test('a supplied ruleset enriches driver.rules and helpUri, and is not mutated', () => {
  const report = makeReportFixture()
  const before = JSON.stringify(RULESET)
  const sarif = JSON.parse(renderSarif(report, { ruleset: RULESET, toolVersion: '0.1.0' }))
  assert.equal(sarif.runs[0].tool.driver.version, '0.1.0')
  const rules = sarif.runs[0].tool.driver.rules
  assert.deepEqual(rules.map((rule) => rule.id), ['D-001', 'P-001'])
  assert.equal(rules[0].shortDescription.text, '必填项不得为空')
  assert.equal(rules[0].defaultConfiguration.level, 'error')
  assert.equal(rules[0].helpUri, 'https://example.invalid/spec.pdf')
  assert.equal('helpUri' in rules[1], false)
  assert.equal(rules[0].properties.basisKind, 'direct')
  assert.deepEqual(sarif.runs[0].results.map((result) => result.ruleIndex), [0, 1])
  assert.equal(JSON.stringify(RULESET), before)
})

test('without a ruleset, rules are derived from findings and severity mapping can be overridden', () => {
  const report = makeReportFixture()
  const sarif = JSON.parse(renderSarif(report, { levelBySeverity: { warn: 'note' } }))
  assert.deepEqual(sarif.runs[0].tool.driver.rules.map((rule) => rule.id), ['D-001', 'P-001'])
  assert.equal(sarif.runs[0].tool.driver.rules[0].shortDescription.text, 'D-001')
  assert.deepEqual(sarif.runs[0].results.map((result) => result.level), ['error', 'note'])

  const empty = makeReport({ plugin: PLUGIN, target: 't', rulesetVersion: '1', checkedAt: CHECKED_AT, issues: [], skipped: [] })
  const emptySarif = JSON.parse(renderSarif(empty))
  assert.deepEqual(emptySarif.runs[0].results, [])
  assert.deepEqual(emptySarif.runs[0].tool.driver.rules, [])
})
