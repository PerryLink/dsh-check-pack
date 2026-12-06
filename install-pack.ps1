#!/usr/bin/env pwsh
# Install one domain pack, or all checkers, at the versions pinned in checkers.json.
$ErrorActionPreference = 'Stop'
$Root = $PSScriptRoot
$Pack = $null
$List = $false
$Target = (Get-Location).Path

function Show-Usage {
  @'
Usage: .\install-pack.ps1 [options]

  --pack <name>   install only one domain pack
  --list          list domain packs and their members
  --cwd <dir>     run pnpm add in <dir> (default: current directory)
  -h, --help      show this help

Without --pack, installs all checkers at the versions pinned in checkers.json.
'@
}

for ($i = 0; $i -lt $args.Count; $i++) {
  $arg = [string]$args[$i]
  switch -Regex ($arg) {
    '^--pack$' {
      if ($i + 1 -ge $args.Count) { throw 'install-pack: --pack needs a value' }
      $i++
      $Pack = [string]$args[$i]
    }
    '^--pack=(.+)$' { $Pack = $Matches[1] }
    '^--list$' { $List = $true }
    '^--cwd$' {
      if ($i + 1 -ge $args.Count) { throw 'install-pack: --cwd needs a value' }
      $i++
      $Target = [string]$args[$i]
    }
    '^(-h|--help)$' { Show-Usage; exit 0 }
    default { throw "install-pack: unknown option: $arg" }
  }
}

if (-not (Test-Path -LiteralPath $Target -PathType Container)) {
  throw "install-pack: not a directory: $Target"
}

$doc = Get-Content -Raw -Encoding UTF8 -LiteralPath (Join-Path $Root 'packs/packs.json') | ConvertFrom-Json
$checkers = Get-Content -Raw -Encoding UTF8 -LiteralPath (Join-Path $Root 'checkers.json') | ConvertFrom-Json
$versions = @{}
foreach ($checker in $checkers) { $versions[$checker.name] = $checker.version }
$packs = $doc.packs
$ids = @($packs.PSObject.Properties.Name)

if ($List) {
  foreach ($id in $ids) {
    $entry = $packs.$id
    "{0}`t{1}`t{2}" -f $id, $entry.title, ($entry.members -join ', ')
  }
  exit 0
}

if ($Pack) {
  if ($ids -notcontains $Pack) {
    throw ('install-pack: unknown pack "' + $Pack + '" (choose: ' + ($ids -join ', ') + ')')
  }
  $names = @($packs.$Pack.members)
} else {
  $names = @($checkers.name)
}

$specs = @($names | ForEach-Object {
  if (-not $versions.ContainsKey($_)) { throw "install-pack: $_ is not in checkers.json" }
  "$_@$($versions[$_])"
})

if (-not (Get-Command pnpm -ErrorAction SilentlyContinue)) {
  throw 'install-pack: pnpm is required'
}

Push-Location $Target
try {
  & pnpm add @specs
  if ($LASTEXITCODE -ne 0) { throw "install-pack: pnpm add failed with exit code $LASTEXITCODE" }
} finally {
  Pop-Location
}
