import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { clearRulesetCache, loadRulesetFile } from '../lib/index.js'

const PACK = `plugin: memo-probe
version: "1"
rules:
  - id: M-001
    title: memo probe
    severity: info
    basis:
      document: 《X》
      number: ""
      clause: 第一条
      excerpt: 这是一个足够长的逐字摘录示例。
      kind: direct
      source: inline
`

test('loadRulesetFile caches per path, recovers from errors and enforces the size cap', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'dsh-check-engine-'))
  const file = join(dir, 'pack.yaml')
  try {
    await writeFile(file, PACK, 'utf8')
    clearRulesetCache()
    const first = loadRulesetFile(file)
    const second = loadRulesetFile(file)
    assert.equal(first, second, 'second call reuses the cached promise')
    const ruleset = await first
    assert.equal(ruleset.plugin, 'memo-probe')

    clearRulesetCache()
    const updated = PACK.replace('plugin: memo-probe', 'plugin: memo-probe-2')
    await writeFile(file, updated, 'utf8')
    assert.equal((await loadRulesetFile(file)).plugin, 'memo-probe-2')

    clearRulesetCache()
    await assert.rejects(() => loadRulesetFile(file, 10), /规则库文件过大/)
    // The rejected promise is evicted, so a later call can succeed once the cap allows it.
    assert.equal((await loadRulesetFile(file)).plugin, 'memo-probe-2')

    clearRulesetCache()
    await writeFile(file, 'rules: []', 'utf8')
    await assert.rejects(() => loadRulesetFile(file), /missing required string field "plugin"/)
    await writeFile(file, updated, 'utf8')
    assert.equal((await loadRulesetFile(file)).plugin, 'memo-probe-2', 'validation failures are not cached')
  } finally {
    clearRulesetCache()
    await rm(dir, { recursive: true, force: true })
  }
})
