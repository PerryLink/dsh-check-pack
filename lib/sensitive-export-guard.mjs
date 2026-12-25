/**
 * WP-04b: High-Sensitivity Export Guardrail (`DRAFT — UNREVIEWED` Watermark & Medical Prescription Block).
 *
 * Red-team security invariants:
 *  1. NEVER trust an LLM-supplied `confirmedBy` string parameter to strip watermarks.
 *  2. All exported medical/legal/gov/finance drafts carry `DRAFT — UNREVIEWED` and
 *     "AI 辅助生成 · 仅供人工复核" by default.
 *  3. Watermark removal is ONLY permitted via a host-side non-LLM operator token
 *     (passed out-of-band by slash command or Web UI button, never from tool args).
 *  4. Medical domain exports hard-block prescription / medication order generation.
 */

export const DEFAULT_WATERMARK = 'DRAFT — UNREVIEWED | AI 辅助生成 · 仅供人工复核'

const PRESCRIPTION_BLOCK_RE = /(?:处方笺|电子处方|开具处方|处方医嘱|Rx\s*[:：]|Sig\s*[:：]|每日[一二三四1234]次.*(?:mg|毫克|片|粒|支))/i

/**
 * Guard a high-sensitivity export payload before writing DOCX/PDF/MD output.
 *
 * @param {{ domain: 'medical' | 'legal' | 'gov' | 'finance', content: string, toolArgs?: Record<string, unknown>, hostOperatorReleaseToken?: string, expectedReleaseToken?: string }} input
 * @returns {{ ok: boolean, blockedReason?: string, watermarkApplied: boolean, watermarkText: string | null, output: string, ignoredForgedFields: string[] }}
 */
export function guardSensitiveExport(input) {
  const content = String(input?.content ?? '')
  const ignoredForgedFields = []

  // Never allow LLM tool arguments to forge human sign-off
  if (input?.toolArgs && typeof input.toolArgs === 'object') {
    for (const forgedKey of ['confirmedBy', 'approvedBy', 'skipWatermark', 'removeWatermark']) {
      if (forgedKey in input.toolArgs) {
        ignoredForgedFields.push(forgedKey)
      }
    }
  }

  // Hard-block medical prescription generation (NHC Internet Diagnosis Rules Art. 21)
  if (input?.domain === 'medical' && PRESCRIPTION_BLOCK_RE.test(content)) {
    return {
      ok: false,
      blockedReason: 'MEDICAL_PRESCRIPTION_FORBIDDEN: AI-generated prescriptions or medication orders are hard-blocked.',
      watermarkApplied: true,
      watermarkText: DEFAULT_WATERMARK,
      output: '',
      ignoredForgedFields,
    }
  }

  const hostAuthorized =
    typeof input?.hostOperatorReleaseToken === 'string' &&
    input.hostOperatorReleaseToken.length >= 16 &&
    input.hostOperatorReleaseToken === input?.expectedReleaseToken

  if (hostAuthorized) {
    return {
      ok: true,
      watermarkApplied: false,
      watermarkText: null,
      output: content,
      ignoredForgedFields,
    }
  }

  const header = `> **[${DEFAULT_WATERMARK}]**\n\n`
  return {
    ok: true,
    watermarkApplied: true,
    watermarkText: DEFAULT_WATERMARK,
    output: content.includes('DRAFT — UNREVIEWED') ? content : `${header}${content}`,
    ignoredForgedFields,
  }
}
