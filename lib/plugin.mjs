/**
 * Cordis plugin entry for `dsh-check-pack` host-side `ctx.reportRender` service (WP-13a).
 * Delegates directly to the single canonical `registerReportRenderService` in `./report-render.mjs`.
 */
import { registerReportRenderService } from './report-render.mjs'

export const name = 'dsh-check-pack-report-render'

/**
 * @param {any} ctx
 * @returns {() => void}
 */
export function apply(ctx) {
  return registerReportRenderService(ctx)
}

export { registerReportRenderService }
