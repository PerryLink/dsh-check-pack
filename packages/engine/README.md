# dsh-check-engine

Shared compliance core for the 53-checker `dsh-check` family in this repository.
It is a library, not a standalone product or brand: the checkers stay the
products, and this package is the one place for the rule-pack model, the
evidence/finding/report contract, the wording guard and report rendering.

Extracted from `src/shared/` of the checker plugins. Zero runtime dependencies:
the YAML subset parser needed to load rule packs ships inside the package.

## Install / build

```sh
npm install
npm test          # build + node --test (25 tests)
npm run typecheck
npm run test:migration   # needs the sibling checker repositories (see below)
```

Requires Node `^22.19.0 || >=24.0.0`. `build` emits ESM + `.d.ts` into `lib/`.

## API

| Area | Exports |
|---|---|
| Rule pack & evidence | `loadRuleset(yaml)`, `loadRulesetObject(value)`, `loadRulesetFile(path, maxBytes?)`, `clearRulesetCache`, `ruleById`, `paramNumber`, `paramStrings`, `paramNumberMap`, `requireConfiguredParam`, `formatBasis`, `disabledAsSkipped`, `RULESET_JSON_SCHEMA`, `YamlSubsetError` |
| Types | `Severity`, `BasisKind`, `Basis` (the citation/evidence type: document, number, clause, verbatim excerpt, kind, source), `Rule`, `Ruleset` (incl. optional `crossRules`), `Locator` (incl. optional `table`), `Issue`, `Skipped`, `Execution`, `Report` (incl. optional `clean`, `warnings`, `execution`), `MakeReportInput` |
| Findings & report | `issueId`, `hashLocator`, `summarize`, `makeReport`, `dedupeIssues`, `capIssueSeverities`, `canonicalJson` |
| Rendering | `renderMarkdown`, `formatIssue`, `formatLocator`, `renderSarif`, `DISCLAIMER`, `findForbiddenWording`, `assertReportWording` |
| Severity | `SEVERITY_CEILING`, `SEVERITY_RANK`, `severityCeiling(kind)`, `capSeverity(kind, severity)` |

Behaviour kept from the checkers' `ruleset.ts` / `report.ts` / `rules.ts` /
`render.ts` / `wording.ts` / `yaml.ts` / `memo.ts`:

- `loadRuleset` validates required fields, verbatim-excerpt length, unique ids
  (across `rules` and `crossRules`), known `disabled` ids, and caps severity by
  basis kind: `derived-from-principle` ≤ `warn`, `institutional-configuration` ≤
  `info`. Errors are `YamlSubsetError` with the same messages.
- `makeReport` keeps the legacy shape and key order by default. `ruleset` (re-cap
  severities by basis ceiling), `dedupe` (same `id` → highest severity wins),
  and `clean` / `warnings` / `execution` are opt-in; without them the output is
  byte-identical to the legacy `makeReport`.
- `renderMarkdown` reproduces the legacy Markdown and throws on adjudicating
  wording; `renderSarif` is an additive, deterministic SARIF 2.1.0 view.
- `RULESET_JSON_SCHEMA` (2020-12) mirrors the runtime rule-pack shape and the
  severity ceiling for editors and CI.

## Vendored mode (no npm publication)

When `dsh-check-engine` is not available from the registry, the checkers can
carry a built copy of the engine. The engine remains the source of truth in
this package; each checker receives `src/shared/engine/*.js` and
`src/shared/engine/*.d.ts`, and its seven shared core modules become thin
re-exports from `./engine/index.js`. No `package.json` dependency or lockfile
change is required, so `verify:self-contained` and `check:lockfile` continue to
pass.

```sh
# report which checkers are stale (read-only)
node scripts/vendor-into-checkers.mjs --verify

# sync all 53 checkers, build and run each repository's gate
node scripts/vendor-into-checkers.mjs --apply --build --check

# one checker
node scripts/vendor-into-checkers.mjs --apply --build --check --only dsh-archive-check
```

The script is the durable migration path: rerun `--apply` after an engine
change, and rerun `--verify` in CI to detect drift. When the engine is
eventually published, the same seven shims can switch to
`export * from 'dsh-check-engine'` plus a semver dependency; nothing else in the
checkers changes.

## Migrating one checker

Only the seven compliance-core modules change; `src/` and `tests/` keep their
imports untouched.

```sh
# 1. in the checker repository
#    replace each of these files with a one-line re-export
#    src/shared/{ruleset,report,rules,render,wording,yaml,memo}.ts
echo "export * from 'dsh-check-engine'" > src/shared/ruleset.ts   # ... same for the other six
# 2. add the registry dependency and refresh the lockfile
#    package.json: "dependencies": { "dsh-check-engine": "0.1.0" }
pnpm install --lockfile-only
# 3. run the repository's own gate
pnpm run check   # typecheck, test, citations, readmes, self-contained, lockfile
```

Why shims instead of rewriting imports: the diff is 8 files, `+17 / -1115` lines
per checker, every existing import path and test stays valid, and
`verify-self-contained` accepts a registry semver dependency. A later cleanup
can import `dsh-check-engine` directly and drop the shims.

## Vendored migration evidence (2026-12-16)

All 53 checkers were migrated to the vendored engine path and each passed its
own `pnpm run build` and `pnpm run check` (typecheck, tests, citations, READMEs,
self-contained, lockfile). The recorded list and checker commits are in
[`evidence/vendored-migration.json`](evidence/vendored-migration.json).

This path requires no package.json dependency and no npm publication: the
checker keeps its seven shims, its lockfile and its self-contained gate. The
engine remains the single source; rerun `node scripts/vendor-into-checkers.mjs
--apply --build --check` after an engine change.

## Verification evidence

`npm run test:migration` exports committed `HEAD` snapshots of real checkers into
`/tmp/check-engine-migration` (no checker repository is modified), replaces the
seven modules in the copy and compares outputs and gates against the untouched
copy. Latest run (2026-12-14, Node 24.22.3, evidence in
`evidence/migration-equivalence.json`):

- `dsh-medrec-qc` @ `575a875`: 31 outputs (15 fixture dirs + quickstart) byte-identical;
  tests 33/33 before and after; migrated `tsc --noEmit`, `verify:self-contained`,
  `check:citations` all exit 0; patch `8 files, +17 / -1115`.
- `dsh-aqua-input-check` @ `643677e`: 15 outputs byte-identical; tests 33/33 before
  and after; typecheck, self-contained, citations exit 0; patch `8 files, +17 / -1115`.
- `node scripts/verify-family-packs.mjs`: 53/53 rule packs (410 rules) parse
  identically through the engine and the checkers' current `ruleset.ts`.
- The union of the family's in-flight variants is covered: `crossRules` (20
  checkers), `assertReportWording` (20), `clean`/`warnings` (1), `Locator.table` +
  `execution` (1), same-indent YAML block sequences + memo size cap (4).

Not covered: publishing to npm, lockfile regeneration inside the scratch copies
(`pnpm install --lockfile-only` and `check:lockfile` are left to the real
migration), and Node 22.19 execution (verified on Node 24.22.3).

See `scripts/migration-equivalence.mjs` for the full harness and
`evidence/migration-equivalence.json` for the recorded run.
