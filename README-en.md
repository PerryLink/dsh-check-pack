# dsh-check-pack

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

One-command installer for the 53-checker PerryLink compliance suite—inserting all 53 exact-pinned Cordis rows in one bundle layer, or installing selectively across 10 business domains.

![dsh-check-pack installed card in DSH Web UI](docs/assets/dsh-check-pack-plugins-card-2026-12-13.png)

## Overview

`dsh-check-pack` (formerly the deprecated `@perrylink/dsh-checkers`) is a DeepSeek Harness (DSH) bundle entry point covering 53 Chinese-domain document checkers across foreign trade, customs, tendering, HSE, healthcare, legal, official documents, and manufacturing. It ships no runtime checking code itself—only a `cordis.patch.yml` bundle layer and exact-pinned dependencies so each checker keeps its own package name, rule pack, and version.

## Quick Start

### 1. Install the full 53-checker suite

```bash
dsh plugin --profile <name> add dsh-check-pack
```

### 2. Or install a single domain pack (recommended for focused teams)

```bash
./install-pack.sh --list
./install-pack.sh --pack legal --profile web
```

Windows PowerShell:

```powershell
.\install-pack.ps1 --list
.\install-pack.ps1 --pack tender
```

## Install by Domain

| Domain | Name | Member Checkers | Count |
|---|---|---|---|
| `legal` | Legal Compliance | `dsh-contract-stance`, `dsh-evidence-check`, `dsh-export-ctl-check`, `dsh-lawcite-adapter`, `dsh-pleading-draft` | 5 |
| `finance` | Finance & Trade | `dsh-customs-doc-check`, `dsh-demurrage-ledger`, `dsh-forecast-penalty`, `dsh-hs-classify`, `dsh-lc-doc-check`, `dsh-origin-rvc-check`, `dsh-railway-window`, `dsh-warranty-calc` | 8 |
| `tender` | Tendering & Procurement | `dsh-bid-ca-precheck`, `dsh-bid-qual-check`, `dsh-protest-deadline`, `dsh-tender-extract`, `dsh-tender-matrix` | 5 |
| `research` | Research & Education | `dsh-essay-rubric-check`, `dsh-learning-gap-check`, `dsh-nsfc-form-check`, `dsh-paper-doc-adapter`, `dsh-review-reply-check` | 5 |
| `gongwen` | Official Documents | `dsh-archive-check`, `dsh-gongwen-flow-check`, `dsh-gongwen-word-check`, `dsh-permit-report-check`, `dsh-policy-brief-draft` | 5 |
| `hse` | Safety & Emergency (HSE) | `dsh-aqua-input-check`, `dsh-drill-script-check`, `dsh-emergency-plan`, `dsh-hazchem-check`, `dsh-hidden-risk-map`, `dsh-power-loss-split`, `dsh-power-ticket-check`, `dsh-safety-brief-check` | 8 |
| `construction` | Construction | `dsh-eia-guide-check`, `dsh-guard-plan-qc`, `dsh-hazplan-check`, `dsh-site-log-check`, `dsh-soilwater-check` | 5 |
| `quality` | Quality & Manufacturing | `dsh-fmea-table-check`, `dsh-ota-review-check`, `dsh-pipeline-check`, `dsh-ppap-check`, `dsh-repair-order-qc`, `dsh-spc-gbt-adapter` | 6 |
| `medical` | Medical Records | `dsh-icd-rule-check`, `dsh-medrec-qc`, `dsh-nurse-record-check` | 3 |
| `governance` | Governance & SOPs | `dsh-rulefile-check`, `dsh-soe-decision-check`, `dsh-sop-sync-check` | 3 |

### 3. Verify installation

```bash
# macOS / Linux
dsh --profile <name> --dump-config | grep -A1 'id: dsh-aqua-input-check'
# Windows PowerShell
dsh --profile <name> --dump-config | Select-String 'id: dsh-aqua-input-check' -Context 0,1
node verify.mjs
```

## Core Capabilities

- **One-command 53-checker bundle**: Inserts all 53 Cordis rows via a single `cordis.patch.yml` patch instead of installing plugins one by one.
- **Exact three-way version lock**: `package.json`, `cordis.patch.yml`, and `checkers.json` pin identical exact versions and are gate-checked by `node verify.mjs`.
- **10 domain packs**: Selective installation via `install-pack.sh` / `install-pack.ps1` and `packs/packs.json` (`legal`, `finance`, `tender`, `research`, `gongwen`, `hse`, `construction`, `quality`, `medical`, `governance`).
- **Zero runtime footprint**: Declares `dsh.capabilities: []`, registers no tools, commands, or HTTP routes, and leaves member checker behavior untouched.

## How It Works

When installed, DSH resolves all 53 pinned checker packages and applies `cordis.patch.yml` to register default Cordis rows in the active profile. Domain scripts iterate over `packs/packs.json` and run `dsh plugin add` for only the selected domain.

![dsh-check-pack architecture and verification flow](docs/assets/dsh-check-pack-flow-v5-light.svg)

## Commands, Tools & UI

This bundle registers no chat tools or CLI subcommands of its own and provides the following helper scripts:

| Script | Purpose |
|---|---|
| `install-pack.sh` / `install-pack.ps1` | Lists all 10 domains or installs a single `--pack <domain>` subset |
| `verify.mjs` | Asserts 53-member parity across `package.json`, `cordis.patch.yml`, and `checkers.json` |
| `scripts/check-domain-packs.mjs` | Validates that `packs/packs.json` partitions members cleanly without duplicates |

See [docs/configuration.md](docs/configuration.md) for the complete 10-domain roster and manifest details.

## Configuration

`dsh-check-pack` exposes no Schemastery `Config` keys of its own; every inserted row uses the member checker's defaults. To tune `rulesFile`, `disabledRules`, `onlyRules`, or `timeoutMs`, override the individual checker row by its `id` per that checker's `docs/configuration.md`.

## Security Boundaries, Permissions & Known Limitations

- **No runtime code & offline**: Contains only static manifests and installer scripts; makes zero runtime network calls and reads no business documents.
- **Pinned releases**: Upstream checker releases do not auto-propagate into an already published `dsh-check-pack` until the suite is rebuilt and republished.
- **Tool-surface overhead**: Loading all 53 checkers adds many tools to a session; use `--pack <domain>` when working within a single vertical.
- **Review-aid scope**: Member checkers flag textual and structural discrepancies only and do not issue legal, medical, or customs rulings.

## Compatibility

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` · Node.js `>=24.9.0 <25 || >=26.13.1` · Pins 53 exact checker dependencies
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm total downloads: **3,049** (2026-11-02 to 2026-12-21, [official API](https://api.npmjs.org/downloads/point/2026-11-02:2026-12-21/dsh-check-pack); raw npm count incl. CI/mirrors/bots)
<!-- /automd:npm-downloads -->

## Extensions & Advanced Usage

- Rebuild manifests from a local `../../checkers` workspace using `node build.mjs`.
- Opt-in inside `perrylink-dsh-kit` (`--include-checkers`) to keep default profiles lightweight.
- Uninstall via `dsh plugin --profile <name> remove dsh-check-pack` (independently installed checkers must be removed individually).

## FAQ

**Q: How do I migrate from `@perrylink/dsh-checkers`?**
A: `@perrylink/dsh-checkers` is deprecated and renamed to `dsh-check-pack`. Remove the old package and add `dsh-check-pack`.

**Q: Do I need all 53 checkers if I only review tenders or legal files?**
A: No. Run `./install-pack.sh --pack tender` (or `legal`) to install only the 5 checkers for that domain.

**Q: How do I disable a specific rule inside one member checker?**
A: Override `disabledRules` or `onlyRules` on that checker's Cordis row by its `id` in your profile configuration.

## Ecosystem & Interoperability

- Aggregates all 53 PerryLink compliance checkers across 10 Chinese-domain document verification verticals.
- Browse all 99 PerryLink DSH plugins in [docs/family.md](docs/family.md).

## Development & License

```bash
node verify.mjs
node scripts/check-domain-packs.mjs
```

Licensed under [Apache-2.0](LICENSE).

<!-- automd:footer -->
