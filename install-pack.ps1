#!/usr/bin/env pwsh
# Install one domain pack, or all 53 checkers, as real DSH bundles.
# Each member is installed with `dsh plugin add name@version`, so the profile's
# bundle selection and cordis patch are handled by DSH itself.
$ErrorActionPreference = 'Stop'
$Root = $PSScriptRoot
$Pack = $null
$List = $false
$DryRun = $false
$DshProfile = if ($env:DSH_PROFILE) { $env:DSH_PROFILE } else { 'web' }

function Show-Usage {
  @'
Usage: .\install-pack.ps1 [options]

  --pack <name>      install only one domain pack
  --list             list domain packs and their members
  --dry-run          print dsh plugin add commands without executing or requiring dsh
  --profile <name>   DSH profile to install into (default: $env:DSH_PROFILE or web)
  -h, --help         show this help

Without --pack, installs all 53 checkers at the versions pinned in checkers.json.
'@
}

for ($i = 0; $i -lt $args.Count; $i++) {
  $arg = [string]$args[$i]
  switch -Regex ($arg) {
    '^--pack$' {
      if ($i + 1 -ge $args.Count) { throw 'install-pack: --pack needs a value' }
      $i++; $Pack = [string]$args[$i]
    }
    '^--pack=(.+)$' { $Pack = $Matches[1] }
    '^--profile$' {
      if ($i + 1 -ge $args.Count) { throw 'install-pack: --profile needs a value' }
      $i++; $DshProfile = [string]$args[$i]
    }
    '^--profile=(.+)$' { $DshProfile = $Matches[1] }
    '^--list$' { $List = $true }
    '^--dry-run$' { $DryRun = $true }
    '^(-h|--help)$' { Show-Usage; exit 0 }
    default { throw "install-pack: unknown option: $arg" }
  }
}

if (-not $DshProfile) { throw 'install-pack: empty profile' }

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

if ($DryRun) {
  foreach ($spec in $specs) {
    "dsh plugin --profile $DshProfile add $spec"
  }
  exit 0
}

if (-not (Get-Command dsh -ErrorAction SilentlyContinue)) {
  throw 'install-pack: dsh is required (install DeepSeek Harness first)'
}

if (-not $Pack) {
  Write-Host "install-pack: no --pack given; installing all 53 checkers into profile $DshProfile"
} else {
  Write-Host "install-pack: installing pack $Pack into profile $DshProfile"
}

$failed = @()
foreach ($spec in $specs) {
  Write-Host "== dsh plugin --profile $DshProfile add $spec"
  & dsh plugin --profile $DshProfile add $spec
  if ($LASTEXITCODE -ne 0) { $failed += $spec }
}

if ($failed.Count -gt 0) {
  throw ('install-pack: these failed, install them manually: ' + ($failed -join ' '))
}
Write-Host "install-pack: installed $($specs.Count) packages into profile $DshProfile"
