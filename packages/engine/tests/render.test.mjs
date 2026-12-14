import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  DISCLAIMER,
  assertReportWording,
  findForbiddenWording,
  formatIssue,
  formatLocator,
  issueId,
  makeReport,
  renderMarkdown,
} from '../lib/index.js'

const PLUGIN = 'probe-plugin'

function reportWith(issueOverrides = {}, extra = {}) {
  const locator = issueOverrides.locator ?? { file: 'material.yaml', page: 2, line: 7, column: '金额' }
  const base = {
    id: issueId(PLUGIN, 'D-001', locator),
    ruleId: 'D-001',
    severity: 'error',
    locator,
    found: '实际值',
    expected: '期望值',
    basis: '《规范》 第一条：「摘录」',
    ...issueOverrides,
  }
  return makeReport({
    plugin: PLUGIN,
    target: 'material.yaml',
    rulesetVersion: '2026.1',
    checkedAt: '2026-12-14T00:00:00.000Z',
    issues: [base],
    skipped: [],
    ...extra,
  })
}

test('formatLocator keeps the legacy suffix and adds table only when present', () => {
  assert.equal(formatLocator({}), '(未定位)')
  assert.equal(formatLocator({ file: 'a.yaml', page: 2, line: 7, para: 3, row: 4, cell: 'D17', column: '金额' }), 'a.yaml · 第2页 · 第7行 · 第3段 · 第4行数据 · 单元格D17 · 字段金额')
  assert.equal(formatLocator({ table: '菜单', row: 1, column: '金额' }), '菜单 · 第1行数据 · 字段金额')
  assert.equal(formatLocator({ row: 1, column: '金额' }), '第1行数据 · 字段金额')
})

test('formatIssue renders every optional detail in the legacy order', () => {
  const full = formatIssue({
    id: 'probe-plugin.D-001.12345678',
    ruleId: 'D-001',
    severity: 'warn',
    locator: { row: 2 },
    found: '实际',
    expected: '期望',
    basis: '依据',
    fix: '核对',
    engine: 'GB9704',
    engineVersion: '2.0',
  })
  assert.equal(
    full,
    [
      '- **[提示] D-001** — 第2行数据',
      '  - 实际：实际',
      '  - 依据要求：期望',
      '  - 条款依据：依据',
      '  - 建议核对：核对',
      '  - 检索引擎：GB9704@2.0',
      '  - 编号：`probe-plugin.D-001.12345678`',
    ].join('\n'),
  )
  const minimal = formatIssue({
    id: 'probe-plugin.D-001.12345678',
    ruleId: 'D-001',
    severity: 'info',
    locator: {},
    found: '实际',
    expected: '期望',
    basis: '依据',
  })
  assert.equal(
    minimal,
    [
      '- **[参考] D-001** — (未定位)',
      '  - 实际：实际',
      '  - 依据要求：期望',
      '  - 条款依据：依据',
      '  - 编号：`probe-plugin.D-001.12345678`',
    ].join('\n'),
  )
})

test('renderMarkdown reproduces the legacy report skeleton and ends with the disclaimer', () => {
  const report = reportWith({ fix: '补正' })
  const text = renderMarkdown(report)
  const lines = text.split('\n')
  assert.equal(lines[0], '# probe-plugin 检查结果')
  assert.ok(text.includes('- 检查对象：material.yaml'))
  assert.ok(text.includes('- 检查时间：2026-12-14T00:00:00.000Z'))
  assert.ok(text.includes('- 规则集版本：2026.1'))
  assert.ok(text.includes('- 结果统计：错误 1 · 提示 0 · 参考 0 · 共 1 条'))
  assert.ok(text.includes('## 明细'))
  assert.ok(text.includes('- **[错误] D-001** — material.yaml · 第2页 · 第7行 · 字段金额'))
  assert.ok(text.includes('  - 建议核对：补正'))
  assert.ok(text.includes('## 未执行的检查'))
  assert.ok(text.includes('规则集声明的全部检查项均已执行。'))
  assert.ok(text.endsWith(`---\n\n${DISCLAIMER}`))
  assert.equal(formatIssue(report.issues[0]), lines.slice(9, 15).join('\n'))
})

test('renderMarkdown renders empty issues and skipped entries explicitly', () => {
  const report = makeReport({
    plugin: PLUGIN,
    target: 'inline',
    rulesetVersion: '1',
    checkedAt: '2026-12-14T00:00:00.000Z',
    issues: [],
    skipped: [{ rule: 'D-001', reason: '材料不足' }],
  })
  const text = renderMarkdown(report)
  assert.ok(text.includes('本次规则集覆盖的检查项未产生差异条目。'))
  assert.ok(text.includes('以下检查项因材料不足或前置条件不满足而未执行，其结论不包含在本报告中：'))
  assert.ok(text.includes('- `D-001`：材料不足'))
})

test('the wording guard rejects adjudicating prose but allows quotations and the allow-list', () => {
  const bogus = reportWith({ found: '该记录不合规' })
  assert.throws(() => renderMarkdown(bogus), /forbidden adjudicating wording/)
  const quoted = reportWith({ basis: '《机动车维修竣工出厂合格证》 第一条：「按合格证记载」' })
  assert.doesNotThrow(() => renderMarkdown(quoted))
  const allowed = reportWith({ found: '未通过校验' })
  assert.doesNotThrow(() => renderMarkdown(allowed))
  assert.deepEqual(findForbiddenWording('未通过；不构成；《合格证》'), [])
  assert.ok(findForbiddenWording('已经构成违法').includes('构成违法'))
  assert.throws(() => assertReportWording('该材料违规'), /forbidden adjudicating wording/)
  assert.doesNotThrow(() => assertReportWording('材料与条款存在字面差异，供人工复核'))
})
