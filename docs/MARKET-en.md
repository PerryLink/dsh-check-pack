# Check Pack (`dsh-check-pack`)

One-command installer for the 53-checker PerryLink China-domain compliance suite. Inserts all 53 exact-pinned Cordis rows via a single `cordis.patch.yml` bundle layer, or installs selectively across 10 business domains with the bundled domain scripts.

![dsh-check-pack installed card in DSH Web UI](assets/dsh-check-pack-plugins-card-2026-12-13.png)

## What It Provides

- **53 checkers across 10 verticals**: Covers `legal` (5), `finance` (8), `tender` (5), `research` (5), `gongwen` (5), `hse` (8), `construction` (5), `quality` (6), `medical` (3), and `governance` (3) — replacing the deprecated `@perrylink/dsh-checkers`.
- **Three-way exact version lock**: `package.json`, `cordis.patch.yml`, and `checkers.json` pin identical exact versions and are gate-checked by `node verify.mjs` and `scripts/check-domain-packs.mjs`.
- **Selective domain installation**: Focused teams can run `./install-pack.sh --pack <domain>` or `.\install-pack.ps1 --pack <domain>` to install only 3–8 checkers for their vertical and keep session tool surfaces compact.
- **Zero runtime footprint**: Ships static manifests and helper scripts only, registers zero chat tools of its own, and leaves each member checker's rules and configuration intact.

## Try This First After Install

> Run `./install-pack.sh --list` (or `.\install-pack.ps1 --list` on Windows) to inspect the 10 domain packs, then install your target domain and run checks directly in chat.

## Boundaries & Notes

- **Safe uninstall**: Removing `dsh-check-pack` does not wipe independently installed or manually customized member rows.
- **Pinned releases**: Upstream member updates do not auto-drift into an installed suite release.
- **Review-aid scope**: Member checkers flag textual and structural discrepancies only and do not issue legal, medical, financial, or customs rulings.
