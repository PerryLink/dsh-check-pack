import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  RULESET_JSON_SCHEMA,
  SEVERITY_CEILING,
  YamlSubsetError,
  capSeverity,
  disabledAsSkipped,
  formatBasis,
  loadRuleset,
  loadRulesetObject,
  paramNumber,
  paramNumberMap,
  paramStrings,
  requireConfiguredParam,
  ruleById,
  severityCeiling,
} from '../lib/index.js'

const PACK = `plugin: probe-plugin
version: "2026.1"

rules:
  - id: P-001
    title: Required field present
    severity: error
    basis:
      document: 《测试规范》
      number: 测发〔2026〕1号
      clause: 第一条
      excerpt: 这是一个足够长的逐字摘录示例。
      kind: direct
      source: https://example.invalid/spec
    params:
      limit: 3
      fields:
      - 病案号
      - 入院时间
      requiredText: 须填写
      levels:
        high: 2
        low: 0.5
  - id: P-002
    title: Principle-derived lead
    severity: warn
    basis:
      document: 《测试规范》
      number: ""
      clause: 第二条
      excerpt: 另一个足够长的逐字摘录示例。
      kind: derived-from-principle
      source: https://example.invalid/spec
    note: 仅作提示
`

test('loadRuleset parses a pack, including a block sequence at key indentation', () => {
  const ruleset = loadRuleset(PACK)
  assert.equal(ruleset.plugin, 'probe-plugin')
  assert.equal(ruleset.version, '2026.1')
  assert.equal(ruleset.rules.length, 2)
  assert.deepEqual(ruleset.disabled, [])
  const required = ruleById(ruleset, 'P-001')
  assert.deepEqual(required.params.fields, ['病案号', '入院时间'])
  assert.equal(required.params.requiredText, '须填写')
  assert.equal(required.note, undefined)
  assert.equal(ruleById(ruleset, 'P-002').note, '仅作提示')
})

test('parameter readers keep their documented fallbacks and strictness', () => {
  const ruleset = loadRuleset(PACK)
  const required = ruleById(ruleset, 'P-001')
  assert.equal(paramNumber(required, 'limit', 10), 3)
  assert.equal(paramNumber(required, 'missing', 10), 10)
  assert.deepEqual(paramStrings(required, 'fields', []), ['病案号', '入院时间'])
  assert.deepEqual(paramStrings(required, 'missing', ['x']), ['x'])
  assert.equal(requireConfiguredParam(required, 'requiredText'), '须填写')
  assert.deepEqual(paramNumberMap(required, 'levels'), { high: 2, low: 0.5 })
  assert.deepEqual(paramNumberMap(required, 'missing'), {})
  assert.throws(() => requireConfiguredParam(required, 'missing'), /must be filled in for this deployment/)
  assert.throws(() => paramNumber(required, 'fields', 0), /must be a number/)
  assert.throws(() => paramStrings(required, 'limit', []), /must be a list of strings/)
})

test('formatBasis and disabledAsSkipped match the legacy rendering', () => {
  const ruleset = loadRuleset(PACK)
  const direct = ruleById(ruleset, 'P-001')
  const derived = ruleById(ruleset, 'P-002')
  assert.equal(
    formatBasis(direct.basis),
    '《测试规范》（测发〔2026〕1号） 第一条：「这是一个足够长的逐字摘录示例。」',
  )
  assert.equal(
    formatBasis(derived.basis),
    '《测试规范》 第二条：「另一个足够长的逐字摘录示例。」［原则性条款推论，非针对本项的明文要求］',
  )
  assert.deepEqual(disabledAsSkipped(ruleset, ['P-002'], 'disabled in config'), [
    { rule: 'P-002', reason: 'disabled in config' },
  ])
})

test('severity ceiling is enforced at load time and exposed as helpers', () => {
  assert.equal(severityCeiling('direct'), 'error')
  assert.equal(severityCeiling('derived-from-principle'), 'warn')
  assert.equal(severityCeiling('institutional-configuration'), 'info')
  assert.equal(capSeverity('derived-from-principle', 'error'), 'warn')
  assert.equal(capSeverity('institutional-configuration', 'error'), 'info')
  assert.equal(capSeverity('direct', 'error'), 'error')
  assert.equal(capSeverity('direct', 'info'), 'info')

  const overstated = [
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
  ].join('\n')
  assert.throws(() => loadRuleset(overstated), /strongest permitted severity/)
  assert.throws(() => loadRuleset(overstated), (error) => error instanceof YamlSubsetError)

  const institutionalError = PACK.replace('id: P-002', 'id: P-002x').replace(
    'kind: derived-from-principle',
    'kind: institutional-configuration',
  )
  assert.throws(() => loadRuleset(institutionalError), /strongest permitted severity/)
})

test('rule-pack validation rejects malformed packs with stable messages', () => {
  assert.throws(() => loadRuleset('rules: []'), /missing required string field "plugin"/)
  assert.throws(() => loadRuleset('plugin: x\nversion: "1"\nrules: []'), /must be a non-empty sequence/)
  assert.throws(
    () =>
      loadRuleset(
        PACK.replace('    severity: error\n    basis:\n      document: 《测试规范》', '    severity: fatal\n    basis:\n      document: 《测试规范》'),
      ),
    /severity must be one of/,
  )
  assert.throws(
    () => loadRuleset(PACK.replace('excerpt: 这是一个足够长的逐字摘录示例。', 'excerpt: 太短')),
    /excerpt is too short/,
  )
  assert.throws(() => loadRuleset(PACK.replace('clause: 第一条', 'clause: ""')), /missing required string field "clause"/)
  assert.throws(
    () => loadRuleset(`${PACK}\n  - id: P-001\n    title: dup\n    severity: info\n    basis:\n      document: 《X》\n      clause: 一\n      excerpt: 这是另一个足够长的逐字摘录。\n      kind: direct\n      source: x`),
    /duplicate rule id/,
  )
  assert.throws(() => loadRuleset(`${PACK}\ndisabled:\n  - NOPE-1`), /unknown rule id/)
  assert.throws(() => loadRulesetObject('not a mapping'), /expected a mapping/)
  assert.throws(() => loadRulesetObject(null), /expected a mapping/)
})

test('loadRulesetObject validates parsed packs without reparsing YAML', () => {
  const raw = {
    plugin: 'probe-plugin',
    version: '2026.1',
    rules: [
      {
        id: 'P-001',
        title: 't',
        severity: 'info',
        basis: {
          document: '《X》',
          clause: '一',
          excerpt: '这是一个足够长的逐字摘录示例。',
          kind: 'institutional-configuration',
          source: 'x',
        },
        params: { limit: 1 },
      },
    ],
    disabled: ['P-001'],
  }
  const ruleset = loadRulesetObject(raw)
  assert.equal(ruleset.plugin, 'probe-plugin')
  assert.equal(ruleset.rules[0].basis.number, '')
  assert.deepEqual(ruleset.disabled, ['P-001'])
})

test('crossRules are validated, indexed by ruleById and omitted when absent', () => {
  assert.equal('crossRules' in loadRuleset(PACK), false)
  const cross = [
    'crossRules:',
    '  - id: X-001',
    '    title: cross-table join',
    '    severity: info',
    '    basis:',
    '      document: 《X》',
    '      number: ""',
    '      clause: 一',
    '      excerpt: 这是一个足够长的逐字摘录示例。',
    '      kind: institutional-configuration',
    '      source: x',
    'disabled:',
    '  - X-001',
  ].join('\n')
  const ruleset = loadRuleset(`${PACK}\n${cross}\n`)
  assert.equal(ruleset.crossRules.length, 1)
  assert.equal(ruleById(ruleset, 'X-001').title, 'cross-table join')
  assert.deepEqual(ruleset.disabled, ['X-001'])
  assert.throws(() => loadRuleset(`${PACK}\ncrossRules: not-a-sequence\n`), /"crossRules" must be a sequence/)
  const duplicate = cross.replace('id: X-001', 'id: P-001')
  assert.throws(() => loadRuleset(`${PACK}\n${duplicate}\n`), /duplicate rule id/)
  // An empty crossRules sequence is not echoed back, matching the legacy shape.
  const empty = loadRuleset(`${PACK}\ncrossRules: []\n`)
  assert.equal('crossRules' in empty, false)
})

test('JSON schema mirrors the runtime shape and severity ceiling', () => {
  assert.equal(RULESET_JSON_SCHEMA.$schema, 'https://json-schema.org/draft/2020-12/schema')
  assert.deepEqual(RULESET_JSON_SCHEMA.required, ['plugin', 'version', 'rules'])
  const rule = RULESET_JSON_SCHEMA.properties.rules.items
  assert.deepEqual(rule.required, ['id', 'title', 'severity', 'basis'])
  assert.deepEqual(rule.properties.basis.required, ['document', 'clause', 'excerpt', 'kind', 'source'])
  assert.ok(Array.isArray(rule.allOf) && rule.allOf.length === 2)
  assert.equal(RULESET_JSON_SCHEMA.properties.crossRules.type, 'array')
  assert.deepEqual(SEVERITY_CEILING, { direct: 'error', 'derived-from-principle': 'warn', 'institutional-configuration': 'info' })
  // The conditional enum for each capped kind equals the runtime ceiling's allowed set.
  for (const branch of rule.allOf) {
    const kind = branch.if.properties.basis.properties.kind.const
    const allowed = branch.then.properties.severity.enum
    const rank = { info: 0, warn: 1, error: 2 }
    for (const severity of ['error', 'warn', 'info']) {
      assert.equal(allowed.includes(severity), rank[severity] <= rank[SEVERITY_CEILING[kind]], `${kind}/${severity}`)
    }
  }
})

test('YamlSubsetError is the single validation error type', () => {
  assert.equal(new YamlSubsetError('x').name, 'YamlSubsetError')
  assert.ok(new YamlSubsetError('x') instanceof Error)
})
