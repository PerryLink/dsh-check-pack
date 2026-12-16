#!/usr/bin/env node
/**
 * Vendor the built dsh-check-engine into the 53 checker repositories.
 *
 * The engine stays the source of truth in this package. Without an npm
 * publication, the checkers need a self-contained copy: this script copies
 * `lib/*.js` and `lib/*.d.ts` into each checker's `src/shared/engine/` and
 * replaces the seven shared core modules with thin re-exports. No package.json
 * or lockfile change is required, so `verify:self-contained` and
 * `check:lockfile` keep passing.
 *
 * Usage:
 *   node scripts/vendor-into-checkers.mjs            # report drift
 *   node scripts/vendor-into-checkers.mjs --apply    # copy + rewrite shims
 *   node scripts/vendor-into-checkers.mjs --apply --build --check
 *   node scripts/vendor-into-checkers.mjs --apply --only dsh-archive-check
 *
 * Options:
 *   --apply          modify checker repositories (default: dry run)
 *   --build          run `pnpm run build` after rewriting a checker
 *   --check          run `pnpm run check` after build (implies --build)
 *   --only <name>    restrict to one or more checker package names
 *   --allow-dirty    do not require a clean checker worktree
 *   --verify         compare vendored copies and shims; never modifies
 */

import { existsSync } from 'node:fs'
import { cp, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises'
import { spawnSync } from 'node:child_process'
import { dirname, join, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { ENGINE_DIR, PACK_ROOT, PLUGINS_ROOT } from './verify-family-packs.mjs'

const CORE_FILES = ['ruleset.ts', 'report.ts', 'rules.ts', 'render.ts', 'wording.ts', 'yaml.ts', 'memo.ts']
const SHIM = "// Vendored from dsh-check-engine; source: dsh-check-pack/packages/engine.\nexport * from './engine/index.js'\n"
const REPORT_SHIM = "// Vendored from dsh-check-engine; legacy Report keeps `warnings` required.\nexport * from './engine/index.js'\nimport { makeReport as engineMakeReport } from './engine/index.js'\nimport type { MakeReportInput, Report as EngineReport } from './engine/index.js'\nexport type Report = EngineReport & { warnings: string[] }\nexport function makeReport(input: MakeReportInput): Report {\n  return engineMakeReport(input) as Report\n}\n"

const args = process.argv.slice(2)
const flags = new Set(args.filter((arg) => arg.startsWith('--')))
const only = []
for (let i = 0; i < args.length; i += 1) {
  if (args[i] === '--only') {
    while (args[i + 1] && !args[i + 1].startsWith('--')) only.push(args[++i])
  }
}
const apply = flags.has('--apply')
const check = flags.has('--check')
const build = check || flags.has('--build')
const allowDirty = flags.has('--allow-dirty')
const verify = flags.has('--verify')

function run(command, argv, cwd) {
  const result = spawnSync(command, argv, { cwd, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 })
  return { status: result.status, output: `${result.stdout ?? ''}${result.stderr ?? ''}`.trim() }
}

function assertInside(root, path) {
  const absolute = resolve(path)
  if (absolute !== resolve(root) && !absolute.startsWith(`${resolve(root)}${sep}`)) {
    throw new Error(`refusing path outside checker: ${absolute}`)
  }
  return absolute
}

const enginePkg = JSON.parse(await readFile(join(ENGINE_DIR, 'package.json'), 'utf8'))
const engineLib = join(ENGINE_DIR, 'lib')
const engineFiles = (await readdir(engineLib)).filter((name) => name.endsWith('.js') || name.endsWith('.d.ts')).sort()
if (engineFiles.length === 0) throw new Error('engine lib is empty; run pnpm build in packages/engine first')

const roster = JSON.parse(await readFile(join(PACK_ROOT, 'checkers.json'), 'utf8'))
const names = roster.map((entry) => entry.name).filter((name) => only.length === 0 || only.includes(name))
if (names.length === 0) throw new Error('no checker matched --only')

let failures = 0
for (const name of names) {
  const repo = join(PLUGINS_ROOT, name)
  if (!existsSync(join(repo, 'package.json'))) {
    console.error(`${name}: repository missing`)
    failures += 1
    continue
  }
  const dirty = run('git', ['status', '--porcelain'], repo)
  if (dirty.status !== 0) {
    console.error(`${name}: git status failed`)
    failures += 1
    continue
  }
  if (!allowDirty && dirty.output.trim() !== '') {
    console.error(`${name}: worktree is dirty; commit or use --allow-dirty`)
    failures += 1
    continue
  }

  const target = assertInside(repo, join(repo, 'src', 'shared', 'engine'))
  const reportPath = join(repo, 'src', 'shared', 'report.ts')
  const legacyReport = existsSync(reportPath) && /warnings\s*:\s*(?:readonly\s+)?string\[\]/.test(await readFile(reportPath, 'utf8'))

  if (verify) {
    let drift = []
    for (const file of engineFiles) {
      const source = join(engineLib, file)
      const dest = join(target, file)
      if (!existsSync(dest) || !(await readFile(dest)).equals(await readFile(source))) drift.push(file)
    }
    const extras = existsSync(target) ? (await readdir(target)).filter((file) => !engineFiles.includes(file)) : []
    const ruleset = existsSync(join(repo, 'src', 'shared', 'ruleset.ts')) ? await readFile(join(repo, 'src', 'shared', 'ruleset.ts'), 'utf8') : ''
    if (!ruleset.includes('./engine/index.js')) drift.push('ruleset.ts shim')
    if (drift.length > 0) {
      console.log(`${name}: DRIFT ${drift.join(', ')}${extras.length ? ` (+${extras.length} extra)` : ''}`)
      failures += 1
    } else {
      console.log(`${name}: vendored engine up to date (${engineFiles.length} files)`)
    }
    continue
  }

  if (!apply) {
    const present = existsSync(target) ? (await readdir(target)).length : 0
    const shim = existsSync(join(repo, 'src', 'shared', 'ruleset.ts')) ? await readFile(join(repo, 'src', 'shared', 'ruleset.ts'), 'utf8') : ''
    const status = shim.includes('./engine/index.js') && present === engineFiles.length ? 'vendored' : 'needs apply'
    console.log(`${name}: ${status} (${present}/${engineFiles.length} engine files)`)
    continue
  }

  if (await existsSync(target)) await rm(target, { recursive: true, force: true })
  await mkdir(target, { recursive: true })
  for (const file of engineFiles) await cp(join(engineLib, file), join(target, file))
  const reportShim = legacyReport ? REPORT_SHIM : SHIM
  for (const file of CORE_FILES) await writeFile(join(repo, 'src', 'shared', file), file === 'report.ts' ? reportShim : SHIM, 'utf8')
  console.log(`${name}: vendored ${engineFiles.length} files${legacyReport ? ' (legacy report shim)' : ''}`)

  if (build) {
    const result = run('pnpm', ['run', 'build'], repo)
    if (result.status !== 0) {
      console.error(`${name}: build failed\n${result.output.slice(-2000)}`)
      failures += 1
      continue
    }
    console.log(`${name}: build ok`)
  }
  if (check) {
    const result = run('pnpm', ['run', 'check'], repo)
    if (result.status !== 0) {
      console.error(`${name}: check failed\n${result.output.slice(-3000)}`)
      failures += 1
    } else {
      console.log(`${name}: check ok`)
    }
  }
}

console.log(`\nengine ${enginePkg.version}; checker integrations: ${names.length}; failures: ${failures}`)
process.exit(failures === 0 ? 0 : 1)
