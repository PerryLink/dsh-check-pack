#!/usr/bin/env node
/**
 * Migration equivalence proof: run real checker snapshots before and after the
 * seven core shared modules become re-exports of `dsh-check-engine`.
 *
 * No checker repository is modified. Each checker is exported from its committed
 * `HEAD` into a scratch directory, copied, and only the copy is migrated:
 *
 *   base/      snapshot as committed
 *   migrated/  same snapshot with src/shared/{ruleset,report,rules,render,
 *              wording,yaml,memo}.ts replaced by `export * from 'dsh-check-engine'`
 *              and `"dsh-check-engine": "0.1.0"` added to dependencies
 *
 * Both copies get a read-only `node_modules` made of symlinks into the real
 * checker's installed dependencies (plus a symlink to this engine in migrated).
 * The script then compares, byte-for-byte, the outputs of the checker's own pure
 * core over every fixture pair and quickstart material (`checker-harness.mjs`),
 * and runs the checker's gates (vitest, tsc, verify:self-contained,
 * check:citations) in the migrated copy.
 *
 * Usage: node scripts/migration-equivalence.mjs [--evidence] [checker ...]
 * Default checkers: dsh-medrec-qc dsh-aqua-input-check.
 */

import { cp, mkdir, readFile, readdir, rm, symlink, writeFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { execFileSync, spawnSync } from 'node:child_process'
import { dirname, join, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { tmpdir } from 'node:os'
import { ENGINE_DIR, PLUGINS_ROOT, verifyFamilyPacks } from './verify-family-packs.mjs'

const CORE_FILES = ['ruleset.ts', 'report.ts', 'rules.ts', 'render.ts', 'wording.ts', 'yaml.ts', 'memo.ts']
const SHIM = "// Re-exported from dsh-check-engine; see dsh-check-pack/packages/engine.\nexport * from 'dsh-check-engine'\n"
// The extracted Report made optional fields explicit, but the 53 legacy checkers
// type their runCheck() result with the old Report shape (`warnings` required).
// Keep that legacy type in the migrated copy while preserving engine output.
const REPORT_SHIM = "// Re-exported from dsh-check-engine; legacy Report type keeps `warnings` required.\nexport * from 'dsh-check-engine'\nimport { makeReport as engineMakeReport } from 'dsh-check-engine'\nimport type { MakeReportInput, Report as EngineReport } from 'dsh-check-engine'\nexport type Report = EngineReport & { warnings: string[] }\nexport function makeReport(input: MakeReportInput): Report {\n  return engineMakeReport(input) as Report\n}\n"
const DEFAULT_CHECKERS = ['dsh-medrec-qc', 'dsh-aqua-input-check']

const flags = new Set(process.argv.slice(2).filter((arg) => arg.startsWith('--')))
const checkers = process.argv.slice(2).filter((arg) => !arg.startsWith('--'))
if (checkers.length === 0) checkers.push(...DEFAULT_CHECKERS)
const workRoot = resolve(process.env.CHECK_ENGINE_MIGRATION_DIR ?? join(tmpdir(), 'check-engine-migration'))

function run(command, args, options = {}) {
  const result = spawnSync(command, args, {
    encoding: 'utf8',
    maxBuffer: 256 * 1024 * 1024,
    env: { ...process.env, CI: '1', FORCE_COLOR: '0', NO_COLOR: '1' },
    ...options,
  })
  return { status: result.status, stdout: result.stdout ?? '', stderr: result.stderr ?? '' }
}

function assertScratch(path) {
  const absolute = resolve(path)
  if (absolute !== workRoot && !absolute.startsWith(`${workRoot}${sep}`)) {
    throw new Error(`refusing to touch a path outside the scratch root: ${absolute}`)
  }
  return absolute
}

async function linkNodeModules(repoDir, copyDir, extra = {}) {
  const source = join(repoDir, 'node_modules')
  const target = join(copyDir, 'node_modules')
  await mkdir(target, { recursive: true })
  for (const entry of await readdir(source)) {
    await symlink(join(source, entry), join(target, entry))
  }
  for (const [name, destination] of Object.entries(extra)) {
    await symlink(destination, join(target, name))
  }
}

async function applyMigration(copyDir) {
  const reportPath = join(copyDir, 'src', 'shared', 'report.ts')
  const legacyReport = existsSync(reportPath) ? await readFile(reportPath, 'utf8') : ''
  const reportShim = /\bwarnings\s*:\s*(?:readonly\s+)?string\[\]/.test(legacyReport) ? REPORT_SHIM : SHIM
  for (const file of CORE_FILES) {
    await writeFile(join(copyDir, 'src', 'shared', file), file === 'report.ts' ? reportShim : SHIM, 'utf8')
  }
  const packagePath = join(copyDir, 'package.json')
  const pkg = JSON.parse(await readFile(packagePath, 'utf8'))
  pkg.dependencies = { ...(pkg.dependencies ?? {}), 'dsh-check-engine': '0.1.0' }
  await writeFile(packagePath, `${JSON.stringify(pkg, null, 2)}\n`, 'utf8')
}

function parseVitest(output) {
  const tests = /Tests\s+(.+)$/mu.exec(output)?.[1]?.trim()
  const files = /Test Files\s+(.+)$/mu.exec(output)?.[1]?.trim()
  return { tests: tests ?? null, files: files ?? null }
}

async function runChecker(name) {
  const repoDir = join(PLUGINS_ROOT, name)
  if (!existsSync(join(repoDir, 'package.json'))) throw new Error(`checker not found: ${repoDir}`)
  const commit = execFileSync('git', ['-C', repoDir, 'rev-parse', '--short', 'HEAD'], { encoding: 'utf8' }).trim()
  const snapshot = assertScratch(join(workRoot, `${name}-${commit}`))
  await rm(snapshot, { recursive: true, force: true })
  const baseDir = join(snapshot, 'base')
  const migratedDir = join(snapshot, 'migrated')
  await mkdir(baseDir, { recursive: true })

  const archive = execFileSync('git', ['-C', repoDir, 'archive', '--format=tar', 'HEAD'], { maxBuffer: 256 * 1024 * 1024 })
  const untar = spawnSync('tar', ['-x', '-C', baseDir], { input: archive })
  if (untar.status !== 0) throw new Error(`tar failed for ${name}: ${untar.stderr}`)
  await cp(baseDir, migratedDir, { recursive: true })
  await linkNodeModules(repoDir, baseDir)
  await linkNodeModules(repoDir, migratedDir, { 'dsh-check-engine': ENGINE_DIR })
  await applyMigration(migratedDir)

  const harness = join(ENGINE_DIR, 'scripts', 'checker-harness.mjs')
  const baseOutput = join(snapshot, 'base-output.json')
  const migratedOutput = join(snapshot, 'migrated-output.json')
  for (const [dir, out] of [
    [baseDir, baseOutput],
    [migratedDir, migratedOutput],
  ]) {
    const result = run(process.execPath, [harness, dir, out], { cwd: snapshot })
    if (result.status !== 0) throw new Error(`harness failed for ${name} (${dir}):\n${result.stdout}\n${result.stderr}`)
  }
  const baseBytes = await readFile(baseOutput)
  const migratedBytes = await readFile(migratedOutput)
  const outputsIdentical = baseBytes.equals(migratedBytes)
  const sha256 = (bytes) => createHash('sha256').update(bytes).digest('hex')
  const parsed = JSON.parse(migratedBytes.toString('utf8'))
  const stable = (value) =>
    Array.isArray(value)
      ? value.map(stable)
      : value !== null && typeof value === 'object'
        ? Object.fromEntries(Object.keys(value).sort().map((key) => [key, stable(value[key])]))
        : value
  const quickstartMatchesExpected = Object.values(parsed.outputs)
    .filter((entry) => entry.quickstartSummary !== undefined)
    .every((entry) => {
      if (entry.expected === undefined) return true
      // The harness reports the package name; expected/result.json carries the tool name.
      // Compare only the keys the checker's expected result declares, so a
      // checker with extra report sections is not failed for extra summary data.
      const actual = entry.quickstartSummary
      const expected = entry.expected
      const keys = Object.keys(expected).filter((key) => key !== 'tool')
      const comparable = Object.fromEntries(keys.map((key) => [key, actual[key]]))
      return JSON.stringify(stable(comparable)) === JSON.stringify(stable(Object.fromEntries(keys.map((key) => [key, expected[key]]))))
    })
  const validationIdentical = JSON.stringify(JSON.parse(baseBytes.toString('utf8')).validation) === JSON.stringify(parsed.validation)

  const patch = run('diff', ['-ruN', '--exclude=node_modules', 'base', 'migrated'], { cwd: snapshot })
  const patchPath = join(snapshot, 'migration.patch')
  await writeFile(patchPath, patch.stdout, 'utf8')
  const patchStat = run('git', ['apply', '--stat', patchPath], { cwd: snapshot }).stdout.trim()

  const vitest = join(migratedDir, 'node_modules', 'vitest', 'vitest.mjs')
  const baseTest = run(process.execPath, [vitest, 'run', '--reporter=dot'], { cwd: baseDir })
  const migratedTest = run(process.execPath, [vitest, 'run', '--reporter=dot'], { cwd: migratedDir })
  const tsc = join(migratedDir, 'node_modules', 'typescript', 'bin', 'tsc')
  const typecheck = run(process.execPath, [tsc, '--noEmit', '-p', 'tsconfig.json'], { cwd: migratedDir })
  const selfContained = run(process.execPath, ['scripts/verify-self-contained.mjs'], { cwd: migratedDir })
  const citations = run(process.execPath, ['scripts/check-citations.mjs'], { cwd: migratedDir })

  return {
    checker: name,
    commit,
    snapshot,
    outputs: {
      count: Object.keys(parsed.outputs).length,
      identical: outputsIdentical,
      sha256: sha256(baseBytes),
      quickstartMatchesExpected,
      validationIdentical,
    },
    patch: { path: patchPath, stat: patchStat },
    gates: {
      baselineTests: { status: baseTest.status, ...parseVitest(baseTest.stdout), tail: baseTest.stdout.trim().split('\n').slice(-2) },
      migratedTests: { status: migratedTest.status, ...parseVitest(migratedTest.stdout), tail: migratedTest.stdout.trim().split('\n').slice(-2) },
      migratedTypecheck: { status: typecheck.status },
      migratedSelfContained: { status: selfContained.status, line: selfContained.stdout.trim() },
      migratedCitations: { status: citations.status, line: citations.stdout.trim().split('\n').at(-1) ?? '' },
      lockfile: 'not run: the scratch copy has no lockfile regeneration; run pnpm install --lockfile-only after changing dependencies',
    },
    logs: {
      baselineTests: baseTest.stdout.trim().split('\n').slice(-8),
      migratedTests: migratedTest.stdout.trim().split('\n').slice(-8),
      typecheck: `${typecheck.stdout}${typecheck.stderr}`.trim().split('\n').slice(-8),
      selfContained: `${selfContained.stdout}${selfContained.stderr}`.trim().split('\n').slice(-3),
    },
  }
}

const familyPacks = await verifyFamilyPacks()
const results = []
for (const name of checkers) {
  console.log(`\n== ${name}: snapshot + migrate + verify`)
  const result = await runChecker(name)
  results.push(result)
  console.log(
    `outputs: ${result.outputs.identical ? 'IDENTICAL' : 'DIFFER'} (${result.outputs.count} cases, sha256 ${result.outputs.sha256.slice(0, 12)})`,
  )
  console.log(`quickstart expected: ${result.outputs.quickstartMatchesExpected ? 'match' : 'MISMATCH'}; validation probes: ${result.outputs.validationIdentical ? 'identical' : 'DIFFER'}`)
  console.log(`tests: base=${result.gates.baselineTests.status} migrated=${result.gates.migratedTests.status} (${result.gates.migratedTests.tests ?? '?'}); typecheck=${result.gates.migratedTypecheck.status}; self-contained=${result.gates.migratedSelfContained.status}; citations=${result.gates.migratedCitations.status}`)
  console.log(`patch: ${result.patch.path}`)
}

const summary = {
  engine: { name: 'dsh-check-engine', version: JSON.parse(await readFile(join(ENGINE_DIR, 'package.json'), 'utf8')).version },
  familyPacks: { total: familyPacks.total, identical: familyPacks.identical, rules: familyPacks.rules },
  checkers: results,
}

await writeFile(join(workRoot, 'summary.json'), `${JSON.stringify(summary, null, 2)}\n`, 'utf8')
if (flags.has('--evidence')) {
  const evidenceDir = join(ENGINE_DIR, 'evidence')
  await mkdir(evidenceDir, { recursive: true })
  await writeFile(join(evidenceDir, 'migration-equivalence.json'), `${JSON.stringify(summary, null, 2)}\n`, 'utf8')
}

const failures = []
if (familyPacks.identical !== familyPacks.total) failures.push(`family packs: ${familyPacks.identical}/${familyPacks.total} identical`)
for (const result of results) {
  if (!result.outputs.identical) failures.push(`${result.checker}: outputs differ`)
  if (!result.outputs.quickstartMatchesExpected) failures.push(`${result.checker}: quickstart mismatch`)
  if (result.gates.baselineTests.status === 0 && result.gates.migratedTests.status !== 0) failures.push(`${result.checker}: migrated tests fail`)
  if (result.gates.migratedTypecheck.status !== 0) failures.push(`${result.checker}: migrated typecheck fails`)
  if (result.gates.migratedSelfContained.status !== 0) failures.push(`${result.checker}: migrated self-contained fails`)
  if (result.gates.migratedCitations.status !== 0) failures.push(`${result.checker}: migrated citations fails`)
}
console.log(`\nsummary: ${join(workRoot, 'summary.json')}`)
if (failures.length > 0) {
  console.error(`FAILED:\n- ${failures.join('\n- ')}`)
  process.exit(1)
}
console.log('migration equivalence OK')
