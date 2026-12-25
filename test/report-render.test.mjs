import test from 'node:test'
import assert from 'node:assert/strict'
import { computeVerdict, renderPerrylinkReport } from '../lib/report-render.mjs'

test('computeVerdict never returns PASS when skipped > 0 or checks_run === 0', () => {
  assert.equal(computeVerdict({ checks_run: 0, skipped: [], findings: [] }), 'INCOMPLETE')
  assert.equal(
    computeVerdict({ checks_run: 10, skipped: [{ code: 'GW-003', reason: 'no docKind' }], findings: [] }),
    'INCOMPLETE',
  )
  assert.equal(computeVerdict({ checks_run: 10, skipped: [], findings: [] }), 'PASS')
  assert.equal(
    computeVerdict({ checks_run: 10, skipped: [], findings: [{ code: 'MR-001', severity: 'high', summary: 'missing field' }] }),
    'FAIL',
  )
})

test('renderPerrylinkReport paginates Top 20 issues and includes skipped drawer', () => {
  const findings = Array.from({ length: 25 }, (_, i) => ({
    code: `R-${i + 1}`,
    severity: i === 24 ? 'critical' : 'low',
    anchor: `Sheet1!A${i + 1}`,
    summary: `issue ${i + 1}`,
  }))
  const res = renderPerrylinkReport(
    {
      schema: 'perrylink.report/v1',
      checker: 'dsh-demo-check',
      checks_run: 25,
      skipped: [{ code: 'R-99', reason: 'external tax API offline' }],
      findings,
    },
    { detail: 'issues', maxIssues: 20 },
  )
  assert.equal(res.verdict, 'FAIL')
  assert.equal(res.truncated, true)
  assert.ok(res.markdown.includes('[CRITICAL] R-25'))
  assert.ok(res.markdown.includes('<details><summary>未执行 / 跳过项（1）</summary>'))
})
