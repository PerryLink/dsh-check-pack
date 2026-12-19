export const COMPLIANCE_NON_VERDICT_DISCLAIMER =
  '本检查仅对照公开法规与标准条款提示缺失、差异与待复核项，不构成正式行政审批结论或执业法律意见。';

export const VOLATILITY_MAX_AGE_DAYS = {
  high: 90,
  medium: 180,
  low: 365,
};

/**
 * Evaluates statutory/regulatory rule freshness using volatility-tiered windows
 * (high: 90d, medium: 180d, low: 365d) plus effectiveFrom/effectiveTo bounds.
 */
export function evaluateLawFreshness({
  ruleId,
  volatility = 'medium',
  lastVerifiedIso,
  effectiveTo,
  sourceCitation,
  nowIso = new Date().toISOString(),
}) {
  const maxAgeDays = VOLATILITY_MAX_AGE_DAYS[volatility] ?? 180;
  const nowMs = Date.parse(nowIso);
  const verifiedMs = Date.parse(lastVerifiedIso);
  const ageDays = Number.isFinite(verifiedMs) ? (nowMs - verifiedMs) / (24 * 60 * 60 * 1000) : Infinity;

  const expiredByEffectiveTo = Boolean(effectiveTo && Date.parse(effectiveTo) < nowMs);
  const stale = expiredByEffectiveTo || ageDays > maxAgeDays;

  return {
    ruleId,
    volatility,
    sourceCitation: sourceCitation || 'UNSPECIFIED',
    stale,
    expiredByEffectiveTo,
    ageDays: Number.isFinite(ageDays) ? Number(ageDays.toFixed(1)) : null,
    maxAgeDays,
  };
}

/**
 * Hybrid Compliance Engine (80% declarative rules + 20% typed RuleEvaluator escape hatch):
 * Strictly separates `deterministic_rule` vs `semantic_llm` evidence tiers,
 * enforces `offlineOnly: true` PII guard for sensitive domains, and attaches the disclaimer.
 */
export function runHybridComplianceCheck({
  domain,
  documentText,
  declarativeRules = [],
  customEvaluators = [],
  offlineOnly = true,
  allowSemanticFallback = false,
}) {
  const sensitiveDomain = /^(medical|legal|tax|finance|hr)$/i.test(String(domain || ''));
  const enforcedOfflineOnly = sensitiveDomain ? true : Boolean(offlineOnly);
  const findings = [];

  // 80% declarative rules
  for (const rule of declarativeRules) {
    const matched = rule.mustContain
      ? !documentText.includes(rule.mustContain)
      : rule.forbiddenPattern
        ? new RegExp(rule.forbiddenPattern).test(documentText)
        : false;
    if (matched) {
      findings.push({
        ruleId: rule.id,
        evidenceTier: 'deterministic_rule',
        sourceCitation: rule.sourceCitation || 'N/A',
        message: rule.message,
      });
    }
  }

  // 20% typed RuleEvaluator escape hatch (for arithmetic/date chains/cross-field checks)
  for (const evaluator of customEvaluators) {
    const extra = evaluator(documentText) || [];
    for (const item of extra) {
      findings.push({
        ...item,
        evidenceTier: 'deterministic_rule',
      });
    }
  }

  return {
    schema: 'dsh-compliance-report/v2',
    domain,
    offlineOnly: enforcedOfflineOnly,
    semanticTrackEnabled: allowSemanticFallback && !enforcedOfflineOnly,
    disclaimer: COMPLIANCE_NON_VERDICT_DISCLAIMER,
    findings,
  };
}
