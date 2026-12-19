<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-check-pack/main/docs/assets/dsh-check-pack-hero-en-dark.webp">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-check-pack/main/docs/assets/dsh-check-pack-hero-en-light.webp" width="100%" alt="dsh-check-pack banner: left, the plugin name, two value lines and the footer; right, the one-line install command, three real members with their exact versions, and a deck of member cards collapsing into one bundle card listing package.json, cordis.patch.yml and checkers.json at 53 each, with empty capabilities and no runtime code; the verify seal sits at the right and the eight covered domains at the bottom">
</picture>

# dsh-check-pack

**Install all 53 PerryLink compliance checkers with one command — a single bundle layer inserts all 53 Cordis rows.**

The suite entry point for China-domain document checks (trade, customs, bids, HSE, medical, legal, government, manufacturing): every checker keeps its own npm name, rule pack, and version; this package only brings them in together.

Last verified on DeepSeek Harness `dsh-v0.3.0-rc.4` (2026-12-19).

[Install](#three-step-setup) · [Configuration](#configuration) · [FAQ](#faq) · [3–5 minute demo](https://github.com/PerryLink/dsh-check-pack/blob/main/docs/DEMO.md) · [简体中文](README.md) · [English](README-en.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

[![License](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE)
[![DSH](https://img.shields.io/badge/DSH-%E2%89%A50.2.1%20%3C0.4.0-4B67B4?style=flat-square&labelColor=2B3245)](#compatibility)
[![npm](https://img.shields.io/npm/v/dsh-check-pack?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-check-pack)
[![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-check-pack/ci.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-check-pack/actions/workflows/ci.yml)
[![Node](https://img.shields.io/badge/node-%5E22.19%20%7C%7C%20%3E%3D24-339933?style=flat-square&labelColor=2B3245)](#compatibility)

[![Stars](https://img.shields.io/github/stars/PerryLink/dsh-check-pack?style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-check-pack/stargazers)
[![npm downloads](https://img.shields.io/npm/dm/dsh-check-pack?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-check-pack)
[![dshfind](https://dshfind.com/api/badge/PerryLink/dsh-check-pack?metric=downloads)](https://dshfind.com/plugins/PerryLink/dsh-check-pack?ref=badge)
[![Gitee](https://img.shields.io/badge/Gitee-mirror-C71D23?style=flat-square&labelColor=2B3245&logo=gitee)](https://gitee.com/perrylink/dsh-check-pack)

```sh
dsh plugin --profile <name> add dsh-check-pack
```

</div>

<sub>Community plugin, not affiliated with DeepSeek. Canonical repository: <https://github.com/PerryLink/dsh-check-pack> (Gitee is a mirror).</sub>

## What it is

`dsh-check-pack` is the suite entry point that installs **all 53 PerryLink compliance checkers** with one command. It contains no checking logic of its own: the bundled `cordis.patch.yml` is one bundle layer that `insert`s 53 Cordis rows at install time, wiring each checker into the active profile at the version pinned in `checkers.json`.

The dependency list is the member list — 53 `dsh-*` packages at exact versions. Each checker keeps its own npm name, rule pack, README, and version; upgrades and configuration happen on its side. This package was formerly the deprecated [`@perrylink/dsh-checkers`](https://www.npmjs.com/package/@perrylink/dsh-checkers); it is now named `dsh-check-pack`, so install it under the new name.

Coverage is China-domain documents: trade, customs, bids, HSE, medical, legal, government, manufacturing. Every checker only reports differences inside the material — **it never makes a legal, medical, or customs determination**. The conclusion stays with the reviewer.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-check-pack/main/docs/assets/dsh-check-pack-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-check-pack/main/docs/assets/dsh-check-pack-flow-v5-light.svg" width="100%" alt="dsh-check-pack structure: eight version-pinned members on the left converge into one bundle card — package.json dependencies, the 53 insert rows of cordis.patch.yml and the 53 id/name/version entries of checkers.json — with node verify.mjs gating that the three counts match and throwing otherwise; on the right the bundle patch expands into 53 insert rows of a Cordis profile; the dashed return says upstream releases do not drift into the published snapshot, so rebuild and republish; the footer lists the eight covered domains">
</picture>

## Three-step setup

![dsh-check-pack: illustrative terminal-output render](https://raw.githubusercontent.com/PerryLink/dsh-check-pack/main/docs/assets/dsh-check-pack-demo.gif)

*Illustrative mockup: animated frames rendered from the real command output in this repository (not a screenshot). (2026-11-21).*

**Real DSH Web UI screenshot** (captured on 2026-12-13 with `dsh web` after installing this package into an isolated `DSH_HOME` via `dsh plugin --profile web add`: the Plugins → Installed plugin detail page, showing the name, version and component status `53 total · 53 running`):

![dsh-check-pack real DSH Web UI screenshot: the Plugins → Installed plugin detail page showing the name Check Pack, version v0.2.12 and component status 53 total · 53 running](https://raw.githubusercontent.com/PerryLink/dsh-check-pack/main/docs/assets/dsh-check-pack-plugins-card-2026-12-13.png)

*This image is a real DSH Web UI screenshot, not a render; the older images above remain illustrative mockups.*

1. **Install** (pick one channel):

   ```sh
   # npm channel (published releases)
   dsh plugin --profile web add dsh-check-pack
   # git channel (latest main; equivalent to git+https://github.com/PerryLink/dsh-check-pack.git)
   dsh plugin --profile web add github:PerryLink/dsh-check-pack
   # tarball channel: npm pack in this repo, then
   dsh plugin --profile web add ./dsh-check-pack-<version>.tgz
   ```

   > Per this repository's record: npm stages new versions for 2FA approval; if `npm view dsh-check-pack version` does not show the latest release, use the git channel first.

2. **Minimal configuration**: none. The bundle patch inserts all 53 rows with each checker's defaults; to tune one checker, change its keys in its own README — this package has nothing to configure.

3. **Verify it took effect**:

   ```sh
   dsh --profile web --dump-config | grep -A1 'id: dsh-aqua-input-check'
   ```

   Seeing any checker row from the suite means the bundle layer has expanded. You can also run the consistency gate in this repository:

   ```sh
   node verify.mjs
   # => suite OK: 53 rows, 53 dependencies
   ```

**Uninstall**: `dsh plugin --profile web remove dsh-check-pack` removes the suite row; checkers you installed individually still need their own `remove`.

## Install by domain

The whole-suite install is the optional all-in entry (see the previous section): one command installs all 53 checkers. If you only care about one field, use the per-domain installer — it walks the member table in `packs/packs.json` and the exact versions in `checkers.json`, and runs a real bundle install (`dsh plugin add`, which writes the profile's bundle selection and applies the Cordis patch) for each member:

```sh
./install-pack.sh --list                        # list the ten domains and their members
./install-pack.sh --pack legal                  # install only the 5 legal-compliance members
./install-pack.sh --pack finance --profile web  # pick a profile (defaults to $DSH_PROFILE or web)
./install-pack.sh                               # no --pack: still installs all 53
```

Windows PowerShell:

```powershell
.\install-pack.ps1 --list
.\install-pack.ps1 --pack tender
```

| Domain | What it covers | Members | Count |
|---|---|---|---|
| `legal` Legal & compliance | contracts, litigation, evidence, statutory citations and export compliance | `dsh-contract-stance`, `dsh-evidence-check`, `dsh-export-ctl-check`, `dsh-lawcite-adapter`, `dsh-pleading-draft` | 5 |
| `finance` Finance & trade | customs, classification, origin, letters of credit, cost assessment and rail freight ledgers | `dsh-customs-doc-check`, `dsh-demurrage-ledger`, `dsh-forecast-penalty`, `dsh-hs-classify`, `dsh-lc-doc-check`, `dsh-origin-rvc-check`, `dsh-railway-window`, `dsh-warranty-calc` | 8 |
| `tender` Tenders & bids | bid compliance, qualification, clause extracts, scoring matrices and challenge deadlines | `dsh-bid-ca-precheck`, `dsh-bid-qual-check`, `dsh-protest-deadline`, `dsh-tender-extract`, `dsh-tender-matrix` | 5 |
| `research` Research & teaching | grant applications, review replies, teaching evaluation and capability development | `dsh-essay-rubric-check`, `dsh-learning-gap-check`, `dsh-nsfc-form-check`, `dsh-paper-doc-adapter`, `dsh-review-reply-check` | 5 |
| `gongwen` Official documents & government | official-document formatting, circulation deadlines, archiving, policy briefs and permits | `dsh-archive-check`, `dsh-gongwen-flow-check`, `dsh-gongwen-word-check`, `dsh-permit-report-check`, `dsh-policy-brief-draft` | 5 |
| `hse` Safety & emergency | hazardous chemicals, hidden risks, emergency plans, drills, work permits and PPE | `dsh-aqua-input-check`, `dsh-drill-script-check`, `dsh-emergency-plan`, `dsh-hazchem-check`, `dsh-hidden-risk-map`, `dsh-power-loss-split`, `dsh-power-ticket-check`, `dsh-safety-brief-check` | 8 |
| `construction` Construction | EIA guidelines, HAZOP, supervision logs, soil/groundwater and labour-protection plans | `dsh-eia-guide-check`, `dsh-guard-plan-qc`, `dsh-hazplan-check`, `dsh-site-log-check`, `dsh-soilwater-check` | 5 |
| `quality` Quality & manufacturing | FMEA, PPAP, SPC, live review, project document chains and repair settlement | `dsh-fmea-table-check`, `dsh-ota-review-check`, `dsh-pipeline-check`, `dsh-ppap-check`, `dsh-repair-order-qc`, `dsh-spc-gbt-adapter` | 6 |
| `medical` Medical records | medical-record front pages, nursing records and ICD coding pairs | `dsh-icd-rule-check`, `dsh-medrec-qc`, `dsh-nurse-record-check` | 3 |
| `governance` Governance & procedures | major decisions, procedure synchronisation and rule-pack self-checks | `dsh-rulefile-check`, `dsh-soe-decision-check`, `dsh-sop-sync-check` | 3 |

`packs/packs.json` is the single source of truth for the per-domain member table; `node scripts/check-domain-packs.mjs` checks that every member comes from the current 53 checkers, that no member appears in two domains, that each domain holds 3–8 members, and that both the installers and this section still agree with that table. The package is marked opt-in in `dsh-kit`'s default roster: a default install does not pull in the 53 checkers; only an explicit `--include-checkers` or installing this package brings the whole suite in.

## Core capabilities

- **One command, 53 checkers** — no per-checker `add`: one `insert` in `cordis.patch.yml` brings all 53 rows in, so installing one package installs the whole suite.
- **Exact version pins** — all 53 dependencies in `package.json` are exact versions; `checkers.json` records the same `id` / `name` / `version` triples; `verify.mjs` keeps the three in agreement.
- **Entry point only, no adjudication** — this package has no checking code and never reads or writes business documents; rules, severities, and report wording belong to each checker and are unchanged here.
- **No capabilities, no registrations** — `dsh.capabilities` is an empty array: no tools, commands, services, events, or HTTP routes, only the inserted bundle rows.
- **Regenerable manifests** — `node build.mjs` can rebuild the dependencies, `cordis.patch.yml`, and `checkers.json` from `../../checkers` in the workspace; that directory is absent in the standalone repo, so regeneration is optional.
- **Nightly upstream health check** — `checkers-nightly.yml` clones all 53 checker repositories every day at 18:00 UTC and runs `pnpm run typecheck` plus `pnpm test`; `ci.yml` runs `node verify.mjs` and `npm pack --dry-run` on Node 22.

## Configuration

This package registers no configuration keys and has no Schemastery `Config`: all it does is insert 53 rows whose `id` / `name` are the checker package names, with `config` left empty so each checker uses its defaults. To tune parameters, go to the relevant checker's README (for example `rulesFile`, `disabledRules`, `onlyRules`, and `timeoutMs` in [`dsh-aqua-input-check`](https://github.com/PerryLink/dsh-aqua-input-check)) — those keys belong to the checkers, not to this package.

This package's own manifest fields:

| Field | Value | Meaning |
|---|---|---|
| `dsh.manifestVersion` | `1` | bundle manifest version |
| `dsh.bundle.patch` | `./cordis.patch.yml` | bundle patch applied at install time |
| `dsh.capabilities` | `[]` | requests no host capabilities |
| `engines.dsh` | `>=0.2.1-0 <0.4.0-0 || >=0.2.3-0 <0.4.0-0` | runtime range |
| `engines.node` | `^22.19.0 \|\| >=24.0.0` | Node range |
| `dependencies` | 53 exact versions | suite members and pinned versions |

<details>
<summary>Full suite manifest (53 members, quoted verbatim from checkers.json)</summary>

| Package | Version |
|---|---|
| `dsh-aqua-input-check` | `0.2.27` |
| `dsh-archive-check` | `0.2.24` |
| `dsh-bid-ca-precheck` | `0.2.24` |
| `dsh-bid-qual-check` | `0.2.23` |
| `dsh-contract-stance` | `0.2.22` |
| `dsh-customs-doc-check` | `0.2.23` |
| `dsh-demurrage-ledger` | `0.2.22` |
| `dsh-drill-script-check` | `0.2.21` |
| `dsh-eia-guide-check` | `0.2.23` |
| `dsh-emergency-plan` | `0.2.21` |
| `dsh-essay-rubric-check` | `0.2.21` |
| `dsh-evidence-check` | `0.2.25` |
| `dsh-export-ctl-check` | `0.2.24` |
| `dsh-fmea-table-check` | `0.2.21` |
| `dsh-forecast-penalty` | `0.2.22` |
| `dsh-gongwen-flow-check` | `0.2.23` |
| `dsh-gongwen-word-check` | `0.3.3` |
| `dsh-guard-plan-qc` | `0.2.22` |
| `dsh-hazchem-check` | `0.2.25` |
| `dsh-hazplan-check` | `0.2.23` |
| `dsh-hidden-risk-map` | `0.2.22` |
| `dsh-hs-classify` | `0.2.23` |
| `dsh-icd-rule-check` | `0.2.25` |
| `dsh-lawcite-adapter` | `0.2.25` |
| `dsh-lc-doc-check` | `0.2.22` |
| `dsh-learning-gap-check` | `0.2.21` |
| `dsh-medrec-qc` | `0.2.24` |
| `dsh-nsfc-form-check` | `0.2.23` |
| `dsh-nurse-record-check` | `0.2.24` |
| `dsh-origin-rvc-check` | `0.2.24` |
| `dsh-ota-review-check` | `0.2.23` |
| `dsh-paper-doc-adapter` | `0.2.21` |
| `dsh-permit-report-check` | `0.2.25` |
| `dsh-pipeline-check` | `0.2.20` |
| `dsh-pleading-draft` | `0.2.22` |
| `dsh-policy-brief-draft` | `0.2.23` |
| `dsh-power-loss-split` | `0.3.10` |
| `dsh-power-ticket-check` | `0.2.21` |
| `dsh-ppap-check` | `0.2.22` |
| `dsh-protest-deadline` | `0.2.22` |
| `dsh-railway-window` | `0.2.20` |
| `dsh-repair-order-qc` | `0.2.23` |
| `dsh-review-reply-check` | `0.2.21` |
| `dsh-rulefile-check` | `0.2.21` |
| `dsh-safety-brief-check` | `0.2.21` |
| `dsh-site-log-check` | `0.3.12` |
| `dsh-soe-decision-check` | `0.2.26` |
| `dsh-soilwater-check` | `0.2.20` |
| `dsh-sop-sync-check` | `0.2.20` |
| `dsh-spc-gbt-adapter` | `0.2.21` |
| `dsh-tender-extract` | `0.2.24` |
| `dsh-tender-matrix` | `0.2.27` |
| `dsh-warranty-calc` | `0.2.22` |

</details>

## FAQ

<details>
<summary>Do I still need to install the 53 checkers one by one?</summary>

No. All 53 packages are dependencies of `dsh-check-pack`, resolved at install time, and the bundle patch inserts the 53 Cordis rows in one go. You can still install a single checker separately — it keeps its own npm name and version, and one you installed separately still needs to be removed separately when you uninstall this package.

</details>

<details>
<summary>Why can't npm give me the latest version?</summary>

Per this repository's record, npm stages new versions for 2FA approval. Until that approval lands, use the git channel: `dsh plugin --profile web add github:PerryLink/dsh-check-pack`. The version currently on npm is `0.2.16`; check with `npm view dsh-check-pack version`.

</details>

<details>
<summary>Does uninstalling remove all 53 checkers?</summary>

`remove dsh-check-pack` removes the suite row; this package and the 53 checkers are independent npm packages. If you installed a checker separately, remove it separately; if a checker row remains after the suite row is gone, first check whether it is the one you installed yourself.

</details>

<details>
<summary>Do these checkers return a compliant / non-compliant verdict?</summary>

No. Each checker lists only the differences it can point to inside the material (which row, which column, what is missing, how to fill it), makes no legal, medical, or customs determination, and assigns no liability; the conclusion stays with the reviewer. This package only installs the checkers and does not change their report wording.

</details>

<details>
<summary>Can the 53 versions drift on their own?</summary>

No automatic drift from upstream. A published `dsh-check-pack` pins the 53 versions in `package.json`; `checkers.json` and `cordis.patch.yml` record the same set, and `verify.mjs` checks that the three agree (53 rows / 53 dependencies). After an upstream release, regenerating with `node build.mjs` and publishing this package is required to follow; `checkers-nightly.yml` verifies every night that the upstream repositories still pass typecheck and test.

</details>

## Security boundaries

- **No adjudication.** This package and the checkers it installs only report differences: no legal, medical, or customs determination, and a report is not proof of compliance.
- **Bounded scope.** Only China-domain documents (trade, customs, bids, HSE, medical, legal, government, manufacturing); documents outside that scope are not promised.
- **This package never touches data.** It ships only a manifest, a bundle patch, and manifest files, with no runtime code: it reads no documents, makes no network calls, writes no files, and registers no tools or commands; `dsh.capabilities` is empty.
- **The entry point does not change member behavior.** Each checker owns its rules, severities, and disclaimers; installing this package neither relaxes nor tightens any rule.

## Known limitations

- **The suite version is a release snapshot.** The 53 dependencies are pinned at release time; upstream fixes do not flow into a published package — rebuild and publish this package to follow.
- **npm releases go through 2FA staging.** Per this repository's record, a new version may sit in npm's 2FA approval; only the git channel gives you the latest main.
- **DSH has a release-age window.** DSH's pnpm supply-chain policy (`minimumReleaseAge`) does not auto-install a version published too recently, so `dsh plugin add dsh-check-pack` may resolve to the previous release. Pin the version exactly (`dsh plugin --profile <name> add dsh-check-pack@<version>`) or wait out the window.
- **No configuration of its own.** You cannot toggle a checker or change a severity from here; configure it in that checker's README, or install only the checkers you need.
- **Rebuilding needs the workspace.** `build.mjs` reads `../../checkers`; a standalone GitHub clone lacks that directory, so `verify.mjs` checks the committed manifests by default and auto-rebuild only happens in the workspace (`CHECK_BUILD=1` and the directory present).
- **The upstream health check is asynchronous.** `checkers-nightly.yml` runs once a night and reports the upstream repositories' state that day; it does not change what a released package contains.
- **The old name is deprecated.** `@perrylink/dsh-checkers` is the former name; do not install it — use `dsh-check-pack` on npm.

## Interoperability with other DSH plugins

- **Insert only, never overwrite.** Every row in `cordis.patch.yml` is an `insert`; it never overrides a built-in row's or another plugin's `config`. All 53 ids are `dsh-*` package names.
- **No surface registered.** This package has no runtime code: it provides no service key, registers no tool / command / client slot / `webServer` prefix, and mutates no global object.
- **Members stay independent.** The 53 checkers are independent npm packages that declare their own dependencies and capabilities; this package neither proxies their tools nor changes how they register.
- **Uninstall is local.** `remove dsh-check-pack` removes only the suite row and the package itself; it does not touch other plugin rows or delete anyone else's configuration.

## Compatibility

| Surface | Status |
|---|---|
| Harness | DSH `>=0.2.1-0 <0.4.0-0 || >=0.2.3-0 <0.4.0-0` (`engines.dsh`); bundle manifest version `1` |
| Node | `^22.19.0 \|\| >=24.0.0` |
| Platforms | Anywhere DSH runs (no native code, no network requests) |
| Package name | `dsh-check-pack` on npm; the former `@perrylink/dsh-checkers` is deprecated |
| npm version | `0.2.16` |

## Ecosystem & quality

- [Gitee mirror](https://gitee.com/perrylink/dsh-check-pack) (sync mirror; GitHub is canonical)
- [dshfind plugin page](https://dshfind.com/plugins/PerryLink/dsh-check-pack) (installs and ranking)
- [npm package page](https://www.npmjs.com/package/dsh-check-pack) (version and dependency tree)
- [CI workflow](https://github.com/PerryLink/dsh-check-pack/actions/workflows/ci.yml) (`node verify.mjs` + `npm pack --dry-run`)
- [checkers-nightly](https://github.com/PerryLink/dsh-check-pack/actions/workflows/checkers-nightly.yml) (per-upstream typecheck + test every night)
- [Ecosystem knowledge base](https://perrylink.github.io/dsh-plugin-guide/) — plugin development guide · plugin-selection data · maintenance criteria

## Development

```sh
node verify.mjs              # 53 rows / 53 dependencies / version agreement; same as CI
node scripts/check-domain-packs.mjs   # ten domain packs: members exist, no duplicates, 3–8 each, installers/README agree
node build.mjs               # rebuild the three manifest files (workspace only: ../../checkers present)
npm pack --dry-run           # inspect the published contents (CI runs this too)
python scripts/gen-readme-assets.py   # regenerate the images (Python + Pillow)
```

No build step, no runtime dependencies: the package is only a manifest, a patch, and manifest files, and `verify.mjs` / `build.mjs` use Node built-ins only. `build.mjs` reads the 53 checkers' `package.json` and `cordis.patch.yml` from `../../checkers`, then rewrites the `package.json` dependencies, `cordis.patch.yml`, and `checkers.json`; a standalone clone lacks that directory, so rebuilding is opt-in.

Layout:

| Path | Purpose |
|---|---|
| `package.json` | npm metadata + 53 exact dependencies + bundle manifest |
| `cordis.patch.yml` | the 53 rows inserted at install time (generated) |
| `checkers.json` | the 53 checkers' `id` / `name` / `version` list (generated) |
| `packs/packs.json` | member table of the ten domain packs: legal / finance / tender / research / gongwen / hse / construction / quality / medical / governance |
| `install-pack.sh` / `install-pack.ps1` | per-domain installer: `--pack` installs one domain, `--list` lists them, default installs all |
| `scripts/check-domain-packs.mjs` | consistency gate for the per-domain member table |
| `build.mjs` | rebuilds the three files above from `../../checkers` |
| `verify.mjs` | consistency gate: 53 / 53 / 53 + version agreement |
| `.github/workflows/ci.yml` | verify + pack dry-run on Node 22 |
| `.github/workflows/checkers-nightly.yml` | per-upstream typecheck + test every night |
| `scripts/gen-readme-assets.py` | programmatic light/dark flow diagram in `docs/assets/` |
| `docs/assets/` | README images |

Topics: `dsh-plugin`, `dsh-bundle`

## Family & thanks

This project is part of the DeepSeek Harness plugin family from [PerryLink](https://github.com/PerryLink) (all Apache-2.0). If this suite is useful, **a star helps the next person find it** — nothing is gated behind it.

- [@PerryLink](https://github.com/PerryLink) — creator and maintainer: the 53-checker suite manifest, the bundle layer, the `build.mjs` / `verify.mjs` gates, the nightly upstream health check, and the five-language docs.

<details>
<summary>Expand all plugins</summary>

| Plugin | Status |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 FROZEN — see the repo README |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 RETIRED — see the repo README |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 FROZEN — see the repo README |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 FROZEN — see the repo README |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 FROZEN — see the repo README |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 FROZEN — see the repo README |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 FROZEN — see the repo README |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 FROZEN — see the repo README |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 FROZEN — see the repo README |
| **[dsh-drill-script-check](https://github.com/PerryLink/dsh-drill-script-check)** |  |
| **[dsh-eia-guide-check](https://github.com/PerryLink/dsh-eia-guide-check)** |  |
| **[dsh-emergency-plan](https://github.com/PerryLink/dsh-emergency-plan)** |  |
| **[dsh-essay-rubric-check](https://github.com/PerryLink/dsh-essay-rubric-check)** |  |
| **[dsh-evidence-check](https://github.com/PerryLink/dsh-evidence-check)** |  |
| **[dsh-export-ctl-check](https://github.com/PerryLink/dsh-export-ctl-check)** |  |
| **[dsh-fast](https://github.com/PerryLink/dsh-fast)** |  |
| **[dsh-fmea-table-check](https://github.com/PerryLink/dsh-fmea-table-check)** |  |
| **[dsh-forecast-penalty](https://github.com/PerryLink/dsh-forecast-penalty)** |  |
| **[dsh-fund-research](https://github.com/PerryLink/dsh-fund-research)** |  |
| **[dsh-github-bot](https://github.com/PerryLink/dsh-github-bot)** |  |
| **[dsh-gongwen-flow-check](https://github.com/PerryLink/dsh-gongwen-flow-check)** |  |
| **[dsh-gongwen-word-check](https://github.com/PerryLink/dsh-gongwen-word-check)** |  |
| **[dsh-guard-plan-qc](https://github.com/PerryLink/dsh-guard-plan-qc)** |  |
| **[dsh-hazchem-check](https://github.com/PerryLink/dsh-hazchem-check)** |  |
| **[dsh-hazplan-check](https://github.com/PerryLink/dsh-hazplan-check)** |  |
| **[dsh-hidden-risk-map](https://github.com/PerryLink/dsh-hidden-risk-map)** |  |
| **[dsh-hs-classify](https://github.com/PerryLink/dsh-hs-classify)** |  |
| **[dsh-icd-rule-check](https://github.com/PerryLink/dsh-icd-rule-check)** |  |
| **[dsh-industry-research](https://github.com/PerryLink/dsh-industry-research)** |  |
| **[dsh-lawcite-adapter](https://github.com/PerryLink/dsh-lawcite-adapter)** |  |
| **[dsh-laya](https://github.com/PerryLink/dsh-laya)** |  |
| **[dsh-lc-doc-check](https://github.com/PerryLink/dsh-lc-doc-check)** |  |
| **[dsh-learning-gap-check](https://github.com/PerryLink/dsh-learning-gap-check)** |  |
| **[dsh-library](https://github.com/PerryLink/dsh-library)** |  |
| **[dsh-local-ai](https://github.com/PerryLink/dsh-local-ai)** |  |
| **[dsh-lsp-actions](https://github.com/PerryLink/dsh-lsp-actions)** |  |
| **[dsh-mask](https://github.com/PerryLink/dsh-mask)** |  |
| **[dsh-mcp-panel](https://github.com/PerryLink/dsh-mcp-panel)** |  |
| **[dsh-medrec-qc](https://github.com/PerryLink/dsh-medrec-qc)** |  |
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 FROZEN — see the repo README |
| **[dsh-nsfc-form-check](https://github.com/PerryLink/dsh-nsfc-form-check)** |  |
| **[dsh-nurse-record-check](https://github.com/PerryLink/dsh-nurse-record-check)** |  |
| **[dsh-observe](https://github.com/PerryLink/dsh-observe)** |  |
| **[dsh-origin-rvc-check](https://github.com/PerryLink/dsh-origin-rvc-check)** |  |
| **[dsh-ota-review-check](https://github.com/PerryLink/dsh-ota-review-check)** |  |
| **[dsh-output-styles](https://github.com/PerryLink/dsh-output-styles)** |  |
| **[dsh-paper-doc-adapter](https://github.com/PerryLink/dsh-paper-doc-adapter)** |  |
| **[dsh-param-repair](https://github.com/PerryLink/dsh-param-repair)** |  |
| **[dsh-permission-rules](https://github.com/PerryLink/dsh-permission-rules)** |  |
| **[dsh-permit-report-check](https://github.com/PerryLink/dsh-permit-report-check)** |  |
| **[dsh-phocinae](https://github.com/PerryLink/dsh-phocinae)** |  |
| **[dsh-phone-inbox](https://github.com/PerryLink/dsh-phone-inbox)** |  |
| **[dsh-pipeline-check](https://github.com/PerryLink/dsh-pipeline-check)** |  |
| **[dsh-pleading-draft](https://github.com/PerryLink/dsh-pleading-draft)** |  |
| **[dsh-policy-brief-draft](https://github.com/PerryLink/dsh-policy-brief-draft)** |  |
| **[dsh-power-loss-split](https://github.com/PerryLink/dsh-power-loss-split)** |  |
| **[dsh-power-ticket-check](https://github.com/PerryLink/dsh-power-ticket-check)** |  |
| **[dsh-ppap-check](https://github.com/PerryLink/dsh-ppap-check)** |  |
| **[dsh-primer](https://github.com/PerryLink/dsh-primer)** |  |
| **[dsh-protest-deadline](https://github.com/PerryLink/dsh-protest-deadline)** |  |
| **[dsh-railway-window](https://github.com/PerryLink/dsh-railway-window)** |  |
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 FROZEN — see the repo README |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 FROZEN — see the repo README |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 RETIRED — see the repo README |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 RETIRED — see the repo README |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>

## License

[LICENSE](LICENSE) (Apache License 2.0) © 2026 dsh-check-pack contributors

<p align="center"><sub>Apache-2.0 · Community plugin, not affiliated with DeepSeek.</sub></p>
