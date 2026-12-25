import test from 'node:test'
import assert from 'node:assert/strict'
import { listDomainPacks, routeDomainPacks, resolvePackMembers, registerPackRouterService } from '../lib/router.mjs'

test('listDomainPacks exposes all 10 domain packs covering 53 checkers', () => {
  const packs = listDomainPacks()
  assert.equal(packs.length, 10)
  const total = packs.reduce((sum, p) => sum + p.memberCount, 0)
  assert.equal(total, 53)
})

test('routeDomainPacks matches Chinese & English intent without loading all 53 checkers', () => {
  const tenderHits = routeDomainPacks('帮我核查这份投标文件的资格条件与评分矩阵')
  assert.ok(tenderHits.length >= 1)
  assert.equal(tenderHits[0].packId, 'tender')
  assert.ok(tenderHits[0].members.includes('dsh-bid-qual-check'))

  const medicalHits = routeDomainPacks('ICD coding and medical record check')
  assert.ok(medicalHits.length >= 1)
  assert.equal(medicalHits[0].packId, 'medical')
})

test('resolvePackMembers deduplicates members across multiple packs', () => {
  const members = resolvePackMembers(['legal', 'medical', 'legal'])
  assert.equal(members.length, 8)
  assert.ok(members.includes('dsh-evidence-check'))
  assert.ok(members.includes('dsh-icd-rule-check'))
})

test('registerPackRouterService wires ctx.provide("checkPackRouter", ...)', () => {
  const provided = new Map()
  const ctx = {
    provide(name, svc) {
      provided.set(name, svc)
    },
  }
  registerPackRouterService(ctx)
  assert.ok(provided.has('checkPackRouter'))
  const svc = provided.get('checkPackRouter')
  assert.equal(svc.listDomainPacks().length, 10)
})
