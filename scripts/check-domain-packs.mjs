#!/usr/bin/env node
// Validate the domain packs against the suite roster and the installers/README.
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const read = (file) => readFileSync(join(root, file), 'utf8')
const fail = (message) => {
  throw new Error('domain packs: ' + message)
}

const REQUIRED_PACKS = ['legal', 'finance', 'tender', 'research', 'gongwen', 'hse', 'construction', 'quality', 'medical', 'governance']
const MIN_MEMBERS = 3
const MAX_MEMBERS = 8
const tick = String.fromCharCode(96)

const doc = JSON.parse(read('packs/packs.json'))
const checkers = JSON.parse(read('checkers.json'))
const pkg = JSON.parse(read('package.json'))
const readme = read('README.md')
const shellInstaller = read('install-pack.sh')
const pwshInstaller = read('install-pack.ps1')

if (doc.version !== 1) fail('packs.json version must be 1')
if (!doc.packs || typeof doc.packs !== 'object') fail('packs.json has no packs object')
const ids = Object.keys(doc.packs)
if (ids.length !== REQUIRED_PACKS.length) {
  fail('expected ' + REQUIRED_PACKS.length + ' packs, got ' + ids.length + ': ' + ids.join(', '))
}
for (const id of REQUIRED_PACKS) {
  if (!ids.includes(id)) fail('missing required pack: ' + id)
}

const roster = new Map(checkers.map((checker) => [checker.name, checker.version]))
if (roster.size !== 53) fail('checkers.json must list 53 checkers, got ' + roster.size)
const deps = pkg.dependencies ?? {}
if (Object.keys(deps).length !== 53) fail('package.json must pin 53 dependencies, got ' + Object.keys(deps).length)

const seen = new Map()
let memberCount = 0
for (const id of ids) {
  const pack = doc.packs[id]
  if (typeof pack?.title !== 'string' || pack.title.length === 0) fail(id + ': missing title')
  if (!Array.isArray(pack.members)) fail(id + ': members must be an array')
  const count = pack.members.length
  if (count < MIN_MEMBERS || count > MAX_MEMBERS) {
    fail(id + ': expected ' + MIN_MEMBERS + '-' + MAX_MEMBERS + ' members, got ' + count)
  }
  const local = new Set()
  for (const name of pack.members) {
    if (typeof name !== 'string' || name.length === 0) fail(id + ': member names must be non-empty strings')
    if (!roster.has(name)) fail(id + ': ' + name + ' is not one of the 53 checkers')
    if (!(name in deps)) fail(id + ': ' + name + ' is missing from package.json dependencies')
    if (local.has(name)) fail(id + ': duplicate member ' + name)
    local.add(name)
    if (seen.has(name)) fail(name + ' appears in both ' + seen.get(name) + ' and ' + id)
    seen.set(name, id)
    memberCount++
  }
}

const installerChecks = [
  [shellInstaller, 'install-pack.sh', 'packs/packs.json'],
  [shellInstaller, 'install-pack.sh', 'checkers.json'],
  [shellInstaller, 'install-pack.sh', '--pack'],
  [shellInstaller, 'install-pack.sh', '--list'],
  [shellInstaller, 'install-pack.sh', 'dsh plugin'],
  [shellInstaller, 'install-pack.sh', '--profile'],
  [pwshInstaller, 'install-pack.ps1', 'packs/packs.json'],
  [pwshInstaller, 'install-pack.ps1', 'checkers.json'],
  [pwshInstaller, 'install-pack.ps1', '--pack'],
  [pwshInstaller, 'install-pack.ps1', '--list'],
  [pwshInstaller, 'install-pack.ps1', 'dsh plugin'],
  [pwshInstaller, 'install-pack.ps1', '--profile']
]
for (const [text, file, needle] of installerChecks) {
  if (!text.includes(needle)) fail(file + ' does not reference ' + needle)
}

if (!readme.includes('## 按域安装')) fail('README.md is missing the 按域安装 section')
const readmeLines = readme.split('\n')
for (const id of ids) {
  const pack = doc.packs[id]
  const prefix = '| ' + tick + id + tick + ' '
  const row = readmeLines.find((line) => line.startsWith(prefix))
  if (!row) fail('README.md has no table row for pack ' + id)
  if (!row.trimEnd().endsWith('| ' + pack.members.length + ' |')) {
    fail('README.md count for ' + id + ' does not match ' + pack.members.length)
  }
  for (const name of pack.members) {
    if (!row.includes(tick + name + tick)) fail('README.md does not document ' + name + ' under ' + id)
  }
}

console.log('domain packs OK: ' + ids.length + ' packs, ' + memberCount + ' members, all from ' + roster.size + ' checkers, no duplicates')
for (const id of ids) {
  const pack = doc.packs[id]
  console.log('  ' + id.padEnd(9) + ' ' + String(pack.members.length).padStart(2) + '  ' + pack.members.join(', '))
}
