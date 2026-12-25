/**
 * WP-13a: Single Host-Side Report Renderer (`ctx.reportRender`) for `perrylink.report/v1`.
 *
 * Eliminates diamond runtime dependencies across 53 checkers:
 *  - Checkers emit plain `perrylink.report/v1` JSON (zero runtime dependency).
 *  - Host mounts this single renderer as `ctx.reportRender`.
 *  - Hard invariant: NEVER displays `PASS` when `skipped > 0` (array length or integer) or `checks_run === 0`.
 */

const SEVERITY_RANK = { critical: 0, error: 0, high: 1, medium: 2, warn: 2, low: 3, info: 4 }

/**
 * Normalize `skipped` count from either an array of skipped rule entries or a non-negative integer.
 *
 * @param {unknown} skipped
 * @returns {number}
 */
function resolveSkippedCount(skipped) {
  if (Array.isArray(skipped)) return skipped.length
  if (typeof skipped === 'number' && Number.isFinite(skipped) && skipped > 0) return Math.floor(skipped)
  return 0
}

/**
 * Compute honest verdict status from a `perrylink.report/v1` payload.
 * Supports both legacy (`critical|high|medium|low|info`, array `skipped`) and
 * `@perrylink/dsh-contracts` (`error|warn|info`, integer `skipped`) shapes.
 *
 * @param {{ checks_run?: number, skipped?: number | unknown[], findings?: Array<{ severity?: string }> }} report
 * @returns {'FAIL' | 'INCOMPLETE' | 'WARN' | 'PASS'}
 */
export function computeVerdict(report) {
  const checksRun = Number(report?.checks_run ?? 0)
  const skippedCount = resolveSkippedCount(report?.skipped)
  const findings = Array.isArray(report?.findings) ? report.findings : []

  const hasFail = findings.some(
    (f) => f?.severity === 'critical' || f?.severity === 'high' || f?.severity === 'error',
  )
  if (hasFail) return 'FAIL'
  // Hard invariant: never display PASS when checks_run === 0 or skipped > 0
  if (checksRun <= 0 || skippedCount > 0) return 'INCOMPLETE'
  if (findings.some((f) => f?.severity === 'medium' || f?.severity === 'low' || f?.severity === 'warn')) {
    return 'WARN'
  }
  return 'PASS'
}

/**
 * Render a 4-section Markdown report with pagination (`detail: 'summary' | 'issues' | 'full'`).
 *
 * @param {any} report
 * @param {{ detail?: 'summary' | 'issues' | 'full', maxIssues?: number }} [options]
 * @returns {{ verdict: string, markdown: string, truncated: boolean }}
 */
export function renderPerrylinkReport(report, options = {}) {
  const detail = options.detail ?? 'issues'
  const maxIssues = typeof options.maxIssues === 'number' && options.maxIssues > 0 ? options.maxIssues : 20
  const verdict = computeVerdict(report)
  const checksRun = Number(report?.checks_run ?? 0)
  const skippedArray = Array.isArray(report?.skipped) ? report.skipped : []
  const skippedCount = resolveSkippedCount(report?.skipped)
  const findings = Array.isArray(report?.findings) ? [...report.findings] : []

  findings.sort(
    (a, b) => (SEVERITY_RANK[a?.severity] ?? 9) - (SEVERITY_RANK[b?.severity] ?? 9),
  )

  const checkerName = report?.checker ?? report?.plugin ?? 'checker'
  const lines = []
  // Section 1: Verdict Banner
  lines.push(`## [${verdict}] ${checkerName} (checks_run=${checksRun}, findings=${findings.length}, skipped=${skippedCount})`)
  if (verdict === 'INCOMPLETE') {
    lines.push('> 注意：存在未执行/跳过规则或实跑规则数为 0（`未执行 ≠ 通过`），严禁视为 PASS。')
  }

  // Section 2: Top N severity-sorted issues
  let truncated = false
  if (detail !== 'summary' && findings.length > 0) {
    const slice = detail === 'full' ? findings : findings.slice(0, maxIssues)
    truncated = slice.length < findings.length
    lines.push('')
    lines.push(`### 问题明细（显示 ${slice.length}/${findings.length}）`)
    for (const f of slice) {
      const code = f.code ?? f.rule_id ?? 'RULE'
      const loc = f.anchor ?? f.location
      const anchor = loc ? ` \`${loc}\`` : ''
      const summary = f.summary ?? f.message ?? ''
      const fix = f.fix ? ` — 建议：${f.fix}` : ''
      lines.push(`- **[${String(f.severity ?? 'info').toUpperCase()}] ${code}**${anchor}: ${summary}${fix}`)
    }
  }

  // Section 3: Collapsible skipped drawer
  if (skippedCount > 0) {
    lines.push('')
    lines.push(`<details><summary>未执行 / 跳过项（${skippedCount}）</summary>`)
    lines.push('')
    if (skippedArray.length > 0) {
      for (const s of skippedArray) {
        lines.push(`- \`${s.code}\`: ${s.reason}`)
      }
    } else {
      lines.push(`- 共 ${skippedCount} 项规则未执行或被跳过。`)
    }
    lines.push('</details>')
  }

  // Section 4: Disclaimer
  lines.push('')
  lines.push(`> ${report?.disclaimer ?? '以上结果由确定性规则引擎生成，仅供人工复核参考，不构成正式法律、医疗或审计结论。'}`)

  return { verdict, markdown: lines.join('\n'), truncated }
}

/**
 * Single canonical Cordis host service registrar providing `ctx.reportRender`.
 * @param {any} ctx
 * @returns {() => void}
 */
export function registerReportRenderService(ctx) {
  const service = {
    schema: 'perrylink.report/v1',
    computeVerdict,
    render: renderPerrylinkReport,
  }
  if (ctx && typeof ctx.provide === 'function') {
    ctx.provide('reportRender', service, true)
  } else if (ctx && typeof ctx === 'object') {
    ctx.reportRender = service
  }
  return () => {
    if (ctx && typeof ctx === 'object' && ctx.reportRender === service) {
      delete ctx.reportRender
    }
  }
}
