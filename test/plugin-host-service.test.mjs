import test from 'node:test'
import assert from 'node:assert/strict'
import { apply } from '../lib/plugin.mjs'

test('registers single host ctx.reportRender service and enforces INCOMPLETE on numeric skipped > 0', () => {
  const provided = new Map()
  const ctx = {
    provide(key, value) {
      provided.set(key, value)
    },
  }
  const dispose = apply(ctx)
  assert.equal(typeof dispose, 'function')
  const service = provided.get('reportRender')
  assert.ok(service)
  assert.equal(service.schema, 'perrylink.report/v1')

  const res = service.render({
    schema: 'perrylink.report/v1',
    plugin: 'dsh-gongwen-word-check',
    target: 'notice.docx',
    generated_at: '2026-12-25T15:00:00Z',
    verdict: 'PASS',
    checks_run: 10,
    skipped: 1,
    findings: [],
  })
  assert.equal(res.verdict, 'INCOMPLETE')
  assert.match(res.markdown, /\[INCOMPLETE\] dsh-gongwen-word-check/)
  assert.doesNotMatch(res.markdown, /\[PASS\]/)
})

test('treats @perrylink/dsh-contracts severity=error findings as FAIL', () => {
  const provided = new Map()
  apply({ provide: (k, v) => provided.set(k, v) })
  const service = provided.get('reportRender')
  const res = service.render({
    schema: 'perrylink.report/v1',
    plugin: 'dsh-medrec-qc',
    target: 'record.md',
    generated_at: '2026-12-25T15:00:00Z',
    verdict: 'FAIL',
    checks_run: 4,
    skipped: 0,
    findings: [{ rule_id: 'MR-001', severity: 'error', message: 'Missing 24h admission note' }],
  })
  assert.equal(res.verdict, 'FAIL')
  assert.match(res.markdown, /\[ERROR\] MR-001/)
})
