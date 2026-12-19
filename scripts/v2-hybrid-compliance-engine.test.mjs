import test from 'node:test';
import assert from 'node:assert/strict';
import {
  evaluateLawFreshness,
  runHybridComplianceCheck,
  COMPLIANCE_NON_VERDICT_DISCLAIMER,
} from './v2-hybrid-compliance-engine.mjs';

test('evaluateLawFreshness applies volatility-tiered windows (90d/180d/365d)', () => {
  const highStale = evaluateLawFreshness({
    ruleId: 'TAX-01',
    volatility: 'high',
    lastVerifiedIso: '2026-08-01T00:00:00Z',
    nowIso: '2026-12-18T00:00:00Z',
    sourceCitation: '财税[2026]1号',
  });
  assert.equal(highStale.stale, true);
  assert.equal(highStale.maxAgeDays, 90);

  const lowFresh = evaluateLawFreshness({
    ruleId: 'ARCH-01',
    volatility: 'low',
    lastVerifiedIso: '2026-05-01T00:00:00Z',
    nowIso: '2026-12-18T00:00:00Z',
    sourceCitation: '档案法',
  });
  assert.equal(lowFresh.stale, false);
  assert.equal(lowFresh.maxAgeDays, 365);
});

test('runHybridComplianceCheck combines declarative rules + custom evaluators and enforces offlineOnly on sensitive domains', () => {
  const res = runHybridComplianceCheck({
    domain: 'legal',
    documentText: '本合同未写明争议解决条款，违约金比例为 500%。',
    declarativeRules: [
      { id: 'LAW-01', mustContain: '管辖法院', sourceCitation: '民法典', message: '缺少管辖法院条款' },
    ],
    customEvaluators: [
      (text) => (text.includes('500%') ? [{ ruleId: 'LAW-CALC-01', sourceCitation: '民法典第585条', message: '违约金比例异常偏高' }] : []),
    ],
    offlineOnly: false,
    allowSemanticFallback: true,
  });
  assert.equal(res.offlineOnly, true);
  assert.equal(res.semanticTrackEnabled, false);
  assert.equal(res.disclaimer, COMPLIANCE_NON_VERDICT_DISCLAIMER);
  assert.equal(res.findings.length, 2);
  assert.ok(res.findings.every((f) => f.evidenceTier === 'deterministic_rule'));
});
