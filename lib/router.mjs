/**
 * Lazy domain-pack router for `dsh-check-pack`.
 *
 * Maps user intent (Chinese/English keywords or pack IDs) to relevant compliance
 * domain packs without eagerly registering all 53 checkers in the active tool surface.
 */
import { readFileSync } from 'node:fs'

const PACKS_URL = new URL('../packs/packs.json', import.meta.url)

/** @type {Record<string, string[]>} */
export const DOMAIN_KEYWORDS = Object.freeze({
  legal: ['合同', '法务', '法律', '条款', '诉讼', '起诉', '答辩', '证据', '法条', '出口管制', 'compliance', 'contract', 'legal', 'clause', 'evidence', 'pleading', 'export'],
  finance: ['财务', '贸易', '报关', '海关', '归类', 'hs', '原产地', 'rvc', '信用证', '滞期费', '铁路', '质保', '考核', 'finance', 'trade', 'customs', 'lc', 'demurrage', 'warranty'],
  tender: ['招标', '投标', '招投标', '标书', '资格', '废标', '评分', '质疑', 'ca', 'tender', 'bid', 'bidding', 'qualification', 'protest'],
  research: ['科研', '教研', '基金', 'nsfc', '国自然', '论文', '审稿', '学术', '作文', '评分量规', 'research', 'paper', 'academic', 'review', 'rubric'],
  gongwen: ['公文', '政务', '红头', '流转', '归档', '档案', '专报', '政策', '许可', '批复', '请示', 'gongwen', 'official', 'policy', 'archive', 'permit'],
  hse: ['安全', '应急', '危化品', '隐患', '预案', '演练', '工作票', '电力', '线损', '水产', 'hse', 'safety', 'emergency', 'hazchem', 'drill', 'ticket'],
  construction: ['工程', '建设', '环评', 'hazop', '监理', '施工', '土壤', '地下水', '劳保', '防护', 'construction', 'eia', 'site', 'soil'],
  quality: ['质量', '制造', 'fmea', 'ppap', 'spc', '品控', '点评', 'ota', '管线', '维修', '结算', 'quality', 'manufacturing', 'qc', 'repair'],
  medical: ['医疗', '病案', '病历', '护理', 'icd', '编码', '诊断', '医院', 'medical', 'clinical', 'nurse', 'record'],
  governance: ['治理', '规程', '三重一大', '国企', 'sop', '规则库', '制度', 'governance', 'soe', 'policy', 'rulefile'],
})

let cachedPacks = null

/**
 * Load `packs/packs.json` once and cache in memory.
 * @returns {{ version: number, source: string, packs: Record<string, { title: string, description: string, members: string[] }> }}
 */
export function loadPacksConfig() {
  if (cachedPacks === null) {
    cachedPacks = JSON.parse(readFileSync(PACKS_URL, 'utf8'))
  }
  return cachedPacks
}

/**
 * List all available domain packs with member counts.
 * @param {{ packs?: Record<string, { title: string, description: string, members: string[] }> }} [packsConfig]
 */
export function listDomainPacks(packsConfig = loadPacksConfig()) {
  const packs = packsConfig?.packs ?? {}
  return Object.entries(packs).map(([id, def]) => ({
    id,
    title: def.title,
    description: def.description,
    memberCount: Array.isArray(def.members) ? def.members.length : 0,
    members: Array.isArray(def.members) ? [...def.members] : [],
  }))
}

/**
 * Route a natural-language query or pack ID list to the most relevant domain packs.
 *
 * @param {string} query
 * @param {{ maxPacks?: number, packsConfig?: ReturnType<typeof loadPacksConfig> }} [options]
 * @returns {Array<{ packId: string, title: string, description: string, score: number, matchedKeywords: string[], members: string[] }>}
 */
export function routeDomainPacks(query, options = {}) {
  const text = String(query ?? '').trim().toLowerCase()
  const maxPacks = typeof options.maxPacks === 'number' && options.maxPacks > 0 ? options.maxPacks : 3
  const packsConfig = options.packsConfig ?? loadPacksConfig()
  const packs = packsConfig?.packs ?? {}

  if (!text) return []

  const scored = []
  for (const [packId, def] of Object.entries(packs)) {
    const matched = new Set()
    let score = 0

    if (text === packId || text.includes(packId)) {
      score += 10
      matched.add(packId)
    }
    const keywords = DOMAIN_KEYWORDS[packId] ?? []
    for (const kw of keywords) {
      const lowerKw = kw.toLowerCase()
      if (text.includes(lowerKw)) {
        score += lowerKw.length >= 2 ? 3 : 1
        matched.add(kw)
      }
    }
    const members = Array.isArray(def.members) ? def.members : []
    for (const member of members) {
      if (text.includes(member.toLowerCase())) {
        score += 8
        matched.add(member)
      }
    }

    if (score > 0) {
      scored.push({
        packId,
        title: def.title,
        description: def.description,
        score,
        matchedKeywords: [...matched],
        members: [...members],
      })
    }
  }

  scored.sort((a, b) => b.score - a.score || a.packId.localeCompare(b.packId))
  return scored.slice(0, maxPacks)
}

/**
 * Resolve a deduplicated list of checker package names for one or more pack IDs.
 *
 * @param {string | string[]} packIds
 * @param {{ packsConfig?: ReturnType<typeof loadPacksConfig> }} [options]
 * @returns {string[]}
 */
export function resolvePackMembers(packIds, options = {}) {
  const ids = Array.isArray(packIds) ? packIds : [packIds]
  const packs = (options.packsConfig ?? loadPacksConfig())?.packs ?? {}
  const result = new Set()
  for (const id of ids) {
    const def = packs[String(id ?? '').trim().toLowerCase()]
    if (def && Array.isArray(def.members)) {
      for (const m of def.members) result.add(m)
    }
  }
  return [...result]
}

/**
 * Register `ctx.checkPackRouter` service on a Cordis host context.
 * @param {any} ctx
 * @returns {() => void}
 */
export function registerPackRouterService(ctx) {
  const service = {
    listDomainPacks: () => listDomainPacks(),
    routeDomainPacks: (query, options) => routeDomainPacks(query, options),
    resolvePackMembers: (packIds) => resolvePackMembers(packIds),
  }
  if (ctx && typeof ctx.provide === 'function') {
    ctx.provide('checkPackRouter', service)
    return () => {}
  }
  if (ctx && typeof ctx === 'object') {
    ctx.checkPackRouter = service
    return () => {
      if (ctx.checkPackRouter === service) delete ctx.checkPackRouter
    }
  }
  return () => {}
}
