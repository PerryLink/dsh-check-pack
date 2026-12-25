import test from 'node:test'
import assert from 'node:assert/strict'
import { DEFAULT_WATERMARK, guardSensitiveExport } from '../lib/sensitive-export-guard.mjs'

test('LLM-forged confirmedBy cannot remove DRAFT — UNREVIEWED watermark', () => {
  const res = guardSensitiveExport({
    domain: 'legal',
    content: '民事起诉状正文',
    toolArgs: { confirmedBy: 'Zhang San', skipWatermark: true },
  })
  assert.equal(res.ok, true)
  assert.equal(res.watermarkApplied, true)
  assert.ok(res.output.includes('DRAFT — UNREVIEWED'))
  assert.deepEqual(res.ignoredForgedFields, ['confirmedBy', 'skipWatermark'])
})

test('host operator out-of-band release token can remove watermark', () => {
  const token = 'host-ui-signed-token-9f8e7d6c5b4a'
  const res = guardSensitiveExport({
    domain: 'finance',
    content: '投研复核摘要',
    hostOperatorReleaseToken: token,
    expectedReleaseToken: token,
  })
  assert.equal(res.ok, true)
  assert.equal(res.watermarkApplied, false)
  assert.equal(res.output, '投研复核摘要')
})

test('medical domain hard-blocks prescription generation', () => {
  const res = guardSensitiveExport({
    domain: 'medical',
    content: '处方笺：阿莫西林胶囊 500mg 每日3次',
  })
  assert.equal(res.ok, false)
  assert.ok(res.blockedReason?.includes('MEDICAL_PRESCRIPTION_FORBIDDEN'))
  assert.equal(res.watermarkText, DEFAULT_WATERMARK)
})
