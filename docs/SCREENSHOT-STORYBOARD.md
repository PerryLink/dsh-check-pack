# Screenshot Storyboard — `dsh-check-pack`

## Existing Visual Assets (Preserved)

1. **`docs/assets/dsh-check-pack-plugins-card-2026-12-13.png`**
   - **Role**: Primary hero visual in `README*.md` and `docs/MARKET-{zh,en}.md`.
   - **Focus**: DSH Web UI installed plugins card for `dsh-check-pack`, showing the 53-checker bundle entry point.
2. **`docs/assets/dsh-check-pack-flow-v5-light.svg`** (and dark/v1 variants + hero `.webp` + `dsh-check-pack-demo.gif`)
   - **Role**: Architecture & verification flow diagram showing three-way parity (`package.json`, `cordis.patch.yml`, `checkers.json`) and 10-domain selective installation via `packs/packs.json`.

## Planned Capture / Refresh Guidelines

- **Viewport**: 1440×900 desktop window, light theme, sanitized profile names only.
- **Shot A (Bundle Card)**: Show `dsh-check-pack` installed in DSH Plugins view alongside version-pinned status.
- **Shot B (Domain Pack CLI)**: Show `./install-pack.sh --list` / `.\install-pack.ps1 --list` listing all 10 domain packs and `node verify.mjs` reporting `suite OK: 53 rows, 53 dependencies`.
