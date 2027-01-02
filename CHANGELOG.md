# Changelog

## [Unreleased]

## [0.2.28] - 2027-01-02

- Docs: standardize the 11-language READMEs, market docs, and documentation gate.
- Release: patch version bump.

## [0.2.27] - 2026-12-29

- Update internal references to the renamed `perrylink-dsh-contracts` package.

## [0.2.25] - 2026-12-29

- test(verify): assert `engines.dsh` covers the `0.4.0-rc.1` baseline and `engines.node` includes Node 26 (`>=26.13.1`).

## [0.2.24] - 2026-12-27

- Compatibility: support DeepSeek Harness `0.4.0-rc.1` and Node `>=24.9.0 <25 || >=26.13.1`.

## [0.2.23] - 2026-12-26

- feat(router): add zero-dependency lazy domain-pack router and ctx.checkPackRouter service

## [0.2.22] - 2026-12-25

- Refresh all 53 checker pins to their DSH 0.4.0-alpha.1 T-line releases published on 2026-12-25; regenerate `checkers.json`, refresh `pnpm-lock.yaml`, and update `minimumReleaseAgeExclude` for the new pins. No checker/runtime code change.

## [0.2.21] - 2026-12-24

- Compatibility: align with DeepSeek Harness 0.4.0-alpha.1 (`dsh-v0.4.0-alpha.1`); refresh devDependencies/toolchain pins, append-only peer/engines clauses, and the five-language README verification stamps.

## [0.2.20] - 2026-12-23

- Maintenance release: sync the latest repository state, metadata and documentation.

## [0.2.19] - 2026-12-21

- Maintenance release: sync the latest repository state, metadata and documentation.

## [0.2.18] - 2026-12-20

- Add v2 modules, tests and main-entry wiring.


## [0.2.17] - 2026-12-19

- Version bump so the tag-triggered OIDC publish workflow runs with the committed `pnpm-workspace.yaml` (`minimumReleaseAgeExclude` for the 53 refreshed pins). Content is identical to 0.2.16 apart from the version and docs; 0.2.16 remains available and its tag is untouched. No checker/runtime change.

## [0.2.16] - 2026-12-19

- Refreshed all 53 checker pins to their current npm `latest` (e.g. `dsh-aqua-input-check` 0.2.17 → 0.2.27, `dsh-customs-doc-check` 0.2.13 → 0.2.23, `dsh-soe-decision-check` 0.2.18 → 0.2.26, `dsh-tender-matrix` 0.2.18 → 0.2.27); every latest's `engines.dsh` and `@deepseek-ai/dsh-tools` peer range accepts DSH `0.3.0-rc.4`, and `pnpm-lock.yaml` is regenerated accordingly.
- Docs: corrected the npm version shown in the five-language READMEs to `0.2.16`, updated the domain-pack count/placement from five to ten, synced the development/layout sections across languages, documented DSH's `minimumReleaseAge` install window, and added `docs/DEMO.md` (a reproducible 3–5 minute walkthrough with a real checker sample). No runtime code change.

## [0.2.15] - 2026-12-18

- Compatibility: verify against DeepSeek Harness 0.3.0-rc.4 and refresh the README verification stamps; devDependencies/toolchain pins are aligned to 0.3.0-rc.4 (engines.dsh/peers only append >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

## [0.2.14] - 2026-12-15

### Fixed

- Docs/assets: refreshed README hero and flow-v5 assets for 0.2.14 and updated the five-language README npm-version references.
- Security, correctness, documentation, and DSH 0.3.x compatibility fixes from the 2026-12-14 audit; peer dependencies and docs aligned to the 0.3 line.

## [0.2.13] - 2026-12-15

### Fixed

- Audit follow-ups: README metadata/FAQ/files and verify gate fixes; compatibility docs aligned with the DSH 0.3.x line.

## [0.2.12] - 2026-12-13

### Changed

- Images: add a **real DSH Web UI screenshot** of the installed plugin — the Plugins → Installed detail page captured from an isolated `DSH_HOME` (`dsh plugin --profile web add`, then `dsh web`), showing the name, version and the `53 total · 53 running` component status. All five READMEs link `docs/assets/dsh-check-pack-plugins-card-2026-12-13.png`; the existing demo image keeps its illustrative-mockup label. `capture.json` and `screenshots.json` record the real capture (command, selectors, assertions, SHA-256). No code/API change.

### Fixed

- Docs: the English, Spanish, Portuguese and Hindi READMEs now carry the per-domain install section (`install-pack.sh` / `install-pack.ps1`, the ten-domain member table and the `packs.json` source-of-truth note) that only the Chinese README had. All five READMEs now share 14 `## ` sections, so the five-language structure is consistent again. Docs only, no package bump.

## [0.2.11] - 2026-12-13

### Changed

- Docs structure: added the canonical PerryLink family table where missing, made relative image URLs absolute (raw.githubusercontent.com), and added a compatibility section where absent. No code/API change.

## [0.2.10] - 2026-12-13

### Changed

- Image assets are now labelled as **Illustrative mockup** (frames rendered from real command output, not screenshots): README captions/alt text were corrected, and `capture.json`/`screenshots.json` record the illustrative flag. No code/API change.

## [0.2.9] - 2026-12-13

### Changed

- README language filenames switched from `README.<lang>.md` to `README-<lang>.md` so the npm package page selects `README.md` (npm takes the alphabetically last `README*` file). Five-language switch links, `package.json#files`, and packaging checks were updated accordingly. No code/API change.

## [0.2.8] - 2026-12-12

- Compatibility: verify against DeepSeek Harness 0.3.0-rc.1 and refresh the five-language README verification stamps; declared ranges are aligned to 0.3.0-rc.1 (engines.dsh/peers only gain >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

## [0.2.7] - 2026-12-12

- Compatibility: verify against DeepSeek Harness 0.3.0-alpha.1 and refresh the five-language README verification stamps; declared ranges are aligned to 0.3.0-alpha.1 (engines.dsh/peers only gain >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

## [0.2.6] - 2026-12-08

- Domain packs: expand from five to ten packs covering all 53 checkers (adds hse, construction, quality, medical, governance and rebalances finance/legal), so a user who needs one domain never has to install the all-in-one layer.
- Installers: install-pack.sh / install-pack.ps1 now call dsh plugin add name@version instead of pnpm add; the old path added packages to the profile but never selected the bundle or applied its Cordis patch, so the domain rows did not load. Add --profile (defaults to DSH_PROFILE or web) and remove --cwd.
- Marked the package as opt-in in the perrylink-dsh-kit roster: the default starter no longer pulls all 53 checkers.

## [0.2.5] - 2026-12-05

- Compatibility: declare DeepSeek Harness 0.2.3-alpha.4 support (>=0.2.3-0 <0.3.0-0 in engines.dsh and every @deepseek-ai/dsh-* peer range) and refresh README verification stamps.

## [0.2.4] - 2026-11-22

### Changed

- Marketplace display metadata: icon, localized title/description, author.

## [0.2.3] - 2026-11-22


## [0.2.2] - 2026-11-22


## [0.2.1] - 2026-11-22

- Compatibility: declare DeepSeek Harness 0.2.3-alpha.1 support (>=0.2.3-0 <0.3.0-0 in engines.dsh and every @deepseek-ai/dsh-* peer range) and refresh README verification stamps.

## [0.1.1] - 2026-10-18

### Fixed

- Republish 0.1.0 after npm staged it; no payload change.

## [0.1.0] - 2026-10-18

### Added

- First release: 53 checker dependencies in one Cordis bundle layer.
