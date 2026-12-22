# dsh-check-pack 配置与套件清单参考

## Manifest 字段

`dsh-check-pack` 为纯 bundle 聚合入口，不注册自有 Schemastery `Config` 键，也不申请宿主能力：

| 字段 | 值 | 说明 |
|---|---|---|
| `dsh.manifestVersion` | `1` | DSH bundle manifest 版本 |
| `dsh.bundle.patch` | `./cordis.patch.yml` | 安装时一次性插入 53 行 Cordis 核查器配置 |
| `dsh.capabilities` | `[]` | 本包自身无运行时代码、不注册工具或路由 |
| `dependencies` | 53 个精确版本 | 成员清单与 `checkers.json`、`cordis.patch.yml` 由 `verify.mjs` 强制三方对齐 |

如需调整单个核查器的配置键（如 `rulesFile`、`disabledRules`、`onlyRules`、`timeoutMs`），请在对应核查器仓库的 `docs/configuration.md` 中查阅并按成员 `id` 覆盖配置。

## 分域安装器（10 个业务域）

分域安装器依据 `packs/packs.json` 与 `checkers.json` 逐个执行 `dsh plugin add`：

```sh
./install-pack.sh --list                        # 列出 10 个域及成员
./install-pack.sh --pack legal                  # 仅安装法律合规域（5 个成员）
./install-pack.sh --pack finance --profile web  # 指定 profile
./install-pack.sh                               # 不带 --pack：全量安装 53 个成员
```

| 域 | 说明 | 成员数 | 成员列表 |
|---|---|---|---|
| `legal` | 法律合规 | 5 | `dsh-contract-stance`, `dsh-evidence-check`, `dsh-export-ctl-check`, `dsh-lawcite-adapter`, `dsh-pleading-draft` |
| `finance` | 财务与贸易 | 8 | `dsh-customs-doc-check`, `dsh-demurrage-ledger`, `dsh-forecast-penalty`, `dsh-hs-classify`, `dsh-lc-doc-check`, `dsh-origin-rvc-check`, `dsh-railway-window`, `dsh-warranty-calc` |
| `tender` | 招投标 | 5 | `dsh-bid-ca-precheck`, `dsh-bid-qual-check`, `dsh-protest-deadline`, `dsh-tender-extract`, `dsh-tender-matrix` |
| `research` | 科研与教研 | 5 | `dsh-essay-rubric-check`, `dsh-learning-gap-check`, `dsh-nsfc-form-check`, `dsh-paper-doc-adapter`, `dsh-review-reply-check` |
| `gongwen` | 公文与政务 | 5 | `dsh-archive-check`, `dsh-gongwen-flow-check`, `dsh-gongwen-word-check`, `dsh-permit-report-check`, `dsh-policy-brief-draft` |
| `hse` | 安全与应急 | 8 | `dsh-aqua-input-check`, `dsh-drill-script-check`, `dsh-emergency-plan`, `dsh-hazchem-check`, `dsh-hidden-risk-map`, `dsh-power-loss-split`, `dsh-power-ticket-check`, `dsh-safety-brief-check` |
| `construction` | 工程建设 | 5 | `dsh-eia-guide-check`, `dsh-guard-plan-qc`, `dsh-hazplan-check`, `dsh-site-log-check`, `dsh-soilwater-check` |
| `quality` | 质量与制造 | 6 | `dsh-fmea-table-check`, `dsh-ota-review-check`, `dsh-pipeline-check`, `dsh-ppap-check`, `dsh-repair-order-qc`, `dsh-spc-gbt-adapter` |
| `medical` | 医疗病案 | 3 | `dsh-icd-rule-check`, `dsh-medrec-qc`, `dsh-nurse-record-check` |
| `governance` | 治理与规程 | 3 | `dsh-rulefile-check`, `dsh-soe-decision-check`, `dsh-sop-sync-check` |

## 校验脚本

- `node verify.mjs`：校验 `package.json` 依赖、`cordis.patch.yml` 行数与 `checkers.json` 成员表三方完全一致。
- `node scripts/check-domain-packs.mjs`：校验 10 个分域无重复、每域 3–8 个成员且均属于 53 成员全集。
