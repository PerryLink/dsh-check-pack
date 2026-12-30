/**
 * Cordis plugin entry for `dsh-check-pack` host-side `ctx.reportRender` service (WP-13a).
 * Delegates directly to the single canonical `registerReportRenderService` in `./report-render.mjs`.
 */
import { registerReportRenderService } from './report-render.mjs'
import { registerPackRouterService, routeDomainPacks, listDomainPacks, resolvePackMembers } from './router.mjs'

export const name = 'dsh-check-pack-report-render'

/**
 * @param {any} ctx
 * @returns {() => void}
 */
export function apply(ctx) {
  if (ctx?.fiber?.isDisposed || ctx?.fiber?.signal?.aborted) return () => {}
  const disposeRender = registerReportRenderService(ctx)
  const disposeRouter = registerPackRouterService(ctx)
  return () => {
    if (typeof disposeRouter === 'function') disposeRouter()
    if (typeof disposeRender === 'function') disposeRender()
  }
}

export { registerReportRenderService, registerPackRouterService, routeDomainPacks, listDomainPacks, resolvePackMembers }
