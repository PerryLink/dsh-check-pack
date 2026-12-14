import { test } from 'node:test'
import assert from 'node:assert/strict'
import { canonicalJson, capIssueSeverities, dedupeIssues, hashLocator, issueId, makeReport, summarize } from '../lib/index.js'

const PLUGIN = 'probe-plugin'
const CHECKED_AT = '2026-12-14T00:00:00.000Z'

/** The pre-extraction FNV-1a id hash, kept here to prove id stability. */
function legacyHashLocator(locator) {
  const keys = ['file', 'page', 'para', 'line', 'row', 'cell', 'column']
  let hash = 0x811c9dc5
  for (const key of keys) {
    const value = locator[key]
    if (value === undefined) continue
    const chunk = `${key}=${String(value)};`
    for (let index = 0; index < chunk.length; index++) {
      hash ^= chunk.charCodeAt(index)
      hash = Math.imul(hash, 0x01000193) >>> 0
    }
  }
  return hash.toString(16).padStart(8, '0')
}

function issue(overrides = {}) {
  return {
    id: issueId(PLUGIN, overrides.ruleId ?? 'P-001', overrides.locator ?? { row: 1 }),
    ruleId: 'P-001',
    severity: 'warn',
    locator: { row: 1 },
    found: '实际值',
    expected: '期望值',
    basis: '《规范》 第一条：「摘录」',
    ...overrides,
  }
}

const RULESET = {
  plugin: PLUGIN,
  version: '2026.1',
  disabled: [],
  rules: [
    {
      id: 'D-001',
      title: 'direct',
      severity: 'error',
      basis: { document: '《X》', number: '', clause: '一', excerpt: '足够长的摘录文本。', kind: 'direct', source: 'x' },
      params: {},
    },
    {
      id: 'P-001',
      title: 'principle',
      severity: 'warn',
      basis: { document: '《X》', number: '', clause: '二', excerpt: '足够长的摘录文本。', kind: 'derived-from-principle', source: 'x' },
      params: {},
    },
    {
      id: 'I-001',
      title: 'institutional',
      severity: 'info',
      basis: { document: '《X》', number: '', clause: '三', excerpt: '足够长的摘录文本。', kind: 'institutional-configuration', source: 'x' },
      params: {},
    },
  ],
}

test('hashLocator and issueId stay stable for legacy locators and include table only when set', () => {
  const locators = [
    {},
    { file: 'a.yaml' },
    { page: 2, para: 3 },
    { line: 10 },
    { row: 1 },
    { row: 1, column: '病案号' },
    { cell: 'D17' },
    { file: 'a.yaml', page: 1, line: 7, column: 'c' },
  ]
  for (const locator of locators) {
    assert.equal(hashLocator(locator), legacyHashLocator(locator), JSON.stringify(locator))
  }
  const withTable = { table: '菜单', row: 1 }
  assert.notEqual(hashLocator(withTable), hashLocator({ row: 1 }))
  assert.equal(issueId(PLUGIN, 'P-001', { row: 1 }), `${PLUGIN}.P-001.${legacyHashLocator({ row: 1 })}`)
  assert.match(issueId(PLUGIN, 'P-001', { row: 1 }), /^probe-plugin\.P-001\.[0-9a-f]{8}$/u)
})

test('makeReport default output is byte-compatible with the legacy shape and order', () => {
  const report = makeReport({
    plugin: PLUGIN,
    target: 'material.yaml',
    rulesetVersion: '2026.1',
    checkedAt: CHECKED_AT,
    issues: [
      issue({ ruleId: 'P-001', severity: 'warn', locator: { row: 2 }, id: issueId(PLUGIN, 'P-001', { row: 2 }) }),
      issue({ ruleId: 'D-001', severity: 'error', locator: { row: 3 }, id: issueId(PLUGIN, 'D-001', { row: 3 }) }),
      issue({ ruleId: 'D-001', severity: 'error', locator: { row: 1 }, id: issueId(PLUGIN, 'D-001', { row: 1 }) }),
    ],
    skipped: [{ rule: 'I-001', reason: 'no data' }],
  })
  assert.deepEqual(Object.keys(report), ['plugin', 'target', 'checkedAt', 'summary', 'rulesetVersion', 'skipped', 'issues'])
  assert.equal('clean' in report, false)
  assert.equal('warnings' in report, false)
  assert.equal('execution' in report, false)
  assert.deepEqual(report.summary, { error: 2, warn: 1, info: 0 })
  assert.deepEqual(report.issues.map((entry) => entry.ruleId), ['D-001', 'D-001', 'P-001'])
  assert.equal(report.issues[2].locator.row, 2)
  assert.deepEqual(
    report.issues.slice(0, 2).map((entry) => entry.locator.row),
    [1, 3].sort((left, right) => {
      const leftId = issueId(PLUGIN, 'D-001', { row: left })
      const rightId = issueId(PLUGIN, 'D-001', { row: right })
      return leftId < rightId ? -1 : leftId > rightId ? 1 : 0
    }),
  )
  assert.deepEqual(report.skipped, [{ rule: 'I-001', reason: 'no data' }])
})

test('optional report fields are carried only when supplied, in the family variant order', () => {
  const input = {
    plugin: PLUGIN,
    target: 't',
    rulesetVersion: '1',
    checkedAt: CHECKED_AT,
    issues: [],
    skipped: [],
    clean: ['D-001'],
    warnings: ['reader note'],
    execution: { total: 3, executed: 1, skipped: 1, manual: 1, unsupported: 0 },
  }
  const report = makeReport(input)
  assert.deepEqual(report.clean, ['D-001'])
  assert.deepEqual(report.warnings, ['reader note'])
  assert.deepEqual(report.execution, input.execution)
  assert.notEqual(report.clean, input.clean)
  assert.deepEqual(Object.keys(report), [
    'plugin',
    'target',
    'checkedAt',
    'summary',
    'rulesetVersion',
    'clean',
    'warnings',
    'skipped',
    'issues',
    'execution',
  ])
})

test('severity re-capping is opt-in through makeReport({ ruleset }) and never mutates inputs', () => {
  const raw = [
    issue({ ruleId: 'P-001', severity: 'error', locator: { row: 1 }, id: issueId(PLUGIN, 'P-001', { row: 1 }) }),
    issue({ ruleId: 'I-001', severity: 'error', locator: { row: 2 }, id: issueId(PLUGIN, 'I-001', { row: 2 }) }),
    issue({ ruleId: 'D-001', severity: 'error', locator: { row: 3 }, id: issueId(PLUGIN, 'D-001', { row: 3 }) }),
    issue({ ruleId: 'UNKNOWN-1', severity: 'error', locator: { row: 4 }, id: issueId(PLUGIN, 'UNKNOWN-1', { row: 4 }) }),
  ]
  const legacy = makeReport({ plugin: PLUGIN, target: 't', rulesetVersion: '1', checkedAt: CHECKED_AT, issues: raw, skipped: [] })
  assert.deepEqual(legacy.summary, { error: 4, warn: 0, info: 0 })
  assert.deepEqual(raw.map((entry) => entry.severity), ['error', 'error', 'error', 'error'])

  const capped = makeReport({
    plugin: PLUGIN,
    target: 't',
    rulesetVersion: '1',
    checkedAt: CHECKED_AT,
    issues: raw,
    skipped: [],
    ruleset: RULESET,
  })
  assert.deepEqual(capped.summary, { error: 2, warn: 1, info: 1 })
  assert.deepEqual(
    capped.issues.map((entry) => `${entry.ruleId}:${entry.severity}`),
    ['D-001:error', 'UNKNOWN-1:error', 'P-001:warn', 'I-001:info'],
  )
  const direct = capIssueSeverities(raw, RULESET)
  assert.equal(direct[0].severity, 'warn')
  assert.equal(direct[0].ruleId, 'P-001')
  assert.equal(capIssueSeverities([raw[2]], RULESET)[0], raw[2], 'unchanged finding keeps identity')
})

test('dedupeIssues keeps the highest severity for a repeated id and is opt-in in makeReport', () => {
  const id = issueId(PLUGIN, 'P-001', { row: 1 })
  const first = issue({ id, severity: 'warn', fix: 'first' })
  const second = issue({ id, severity: 'error', fix: 'second' })
  const third = issue({ id, severity: 'error', fix: 'third' })
  const other = issue({ id: issueId(PLUGIN, 'D-001', { row: 2 }), ruleId: 'D-001', severity: 'info', locator: { row: 2 } })

  assert.deepEqual(dedupeIssues([first, second, third, other]).map((entry) => entry.id), [id, other.id])
  assert.equal(dedupeIssues([first, second])[0].fix, 'second')
  assert.equal(dedupeIssues([second, third])[0].fix, 'second', 'tie keeps the first occurrence')

  const base = { plugin: PLUGIN, target: 't', rulesetVersion: '1', checkedAt: CHECKED_AT, skipped: [] }
  assert.equal(makeReport({ ...base, issues: [first, second, third] }).issues.length, 3)
  const deduped = makeReport({ ...base, issues: [first, second, third], dedupe: true })
  assert.equal(deduped.issues.length, 1)
  assert.equal(deduped.issues[0].severity, 'error')
  assert.equal(deduped.issues[0].fix, 'second')
  assert.deepEqual(deduped.summary, { error: 1, warn: 0, info: 0 })

  const both = makeReport({ ...base, issues: [first, second, other], dedupe: true, ruleset: RULESET })
  assert.deepEqual(both.issues.map((entry) => entry.severity), ['warn', 'info'])
  assert.deepEqual(both.summary, { error: 0, warn: 1, info: 1 })
})

test('summarize and canonicalJson behave deterministically', () => {
  assert.deepEqual(summarize([issue({ severity: 'error' }), issue({ severity: 'info' })]), { error: 1, warn: 0, info: 1 })
  const value = { b: 1, a: { z: [3, { y: 2, x: undefined }], c: 'x' }, d: null }
  assert.equal(
    canonicalJson(value),
    ['{', '  "a": {', '    "c": "x",', '    "z": [', '      3,', '      {', '        "y": 2', '      }', '    ]', '  },', '  "b": 1,', '  "d": null', '}'].join('\n'),
  )
  assert.equal(canonicalJson({ b: 1, a: 2 }), canonicalJson({ a: 2, b: 1 }))
})
