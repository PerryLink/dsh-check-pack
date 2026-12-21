<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-check-pack/main/docs/assets/dsh-check-pack-hero-zh-dark.webp">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-check-pack/main/docs/assets/dsh-check-pack-hero-zh-light.webp" width="100%" alt="dsh-check-pack 横幅：左侧是插件名、两行价值句与页脚；右侧是一条安装命令、三个带精确版本号的真实成员，以及叠成单张 bundle 卡的成员卡组——卡内三份清单 package.json、cordis.patch.yml、checkers.json 各 53 项，标注 capabilities 为空、无运行时代码；右下是 verify 校验章，底部是八个覆盖领域">
</picture>

# dsh-check-pack

**一条命令装齐 53 个 PerryLink 合规核查器——一层 bundle 同时插入 53 行 Cordis 配置。**

面向中国领域文档核对（外贸、报关、招投标、HSE、医疗、法律、公文、制造）的套件入口：每个核查器保留自己的 npm 名、规则包和版本，本包只负责把它们一起装进来。

最近一次核验：DeepSeek Harness `dsh-v0.3.0-rc.4`（2026-12-19）。

[安装](#三步上手) · [配置](#配置) · [FAQ](#faq) · [3–5 分钟 Demo](https://github.com/PerryLink/dsh-check-pack/blob/main/docs/DEMO.md) · [简体中文](README.md) · [English](README-en.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

[![License](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE)
[![DSH](https://img.shields.io/badge/DSH-%E2%89%A50.2.1%20%3C0.4.0-4B67B4?style=flat-square&labelColor=2B3245)](#兼容性)
[![npm](https://img.shields.io/npm/v/dsh-check-pack?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-check-pack)
[![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-check-pack/ci.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-check-pack/actions/workflows/ci.yml)
[![Node](https://img.shields.io/badge/node-%5E22.19%20%7C%7C%20%3E%3D24-339933?style=flat-square&labelColor=2B3245)](#兼容性)

[![Stars](https://img.shields.io/github/stars/PerryLink/dsh-check-pack?style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-check-pack/stargazers)
[![npm downloads](https://img.shields.io/npm/dm/dsh-check-pack?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-check-pack)
[![dshfind](https://dshfind.com/api/badge/PerryLink/dsh-check-pack?metric=downloads)](https://dshfind.com/plugins/PerryLink/dsh-check-pack?ref=badge)
[![Gitee](https://img.shields.io/badge/Gitee-mirror-C71D23?style=flat-square&labelColor=2B3245&logo=gitee)](https://gitee.com/perrylink/dsh-check-pack)

```sh
dsh plugin --profile <name> add dsh-check-pack
```

</div>

<sub>社区插件，与 DeepSeek 官方无关。唯一仓库：<https://github.com/PerryLink/dsh-check-pack>（Gitee 为镜像）。</sub>

## 它是什么

`dsh-check-pack` 是**一条命令装齐 53 个 PerryLink 合规核查器**的套件入口。它自己不包含核查逻辑：随包的 `cordis.patch.yml` 是一层 bundle patch，安装时一次 `insert` 写入 53 行 Cordis 配置，把每个核查器按 `checkers.json` 里锁定的版本接进当前 profile。

包的依赖列表就是套件成员表——53 个 `dsh-*` 包，版本精确锁定；每个核查器仍保留自己的 npm 名、规则包、README 与版本，升级与配置都在它自己那边完成。本包前身是已弃用的 [`@perrylink/dsh-checkers`](https://www.npmjs.com/package/@perrylink/dsh-checkers)，现已更名为 `dsh-check-pack`，请按新名安装。

核对范围是中国领域文档：外贸、报关、招投标、HSE、医疗、法律、公文、制造。每个核查器只提示材料内部的差异，**不作法律、医疗或海关定性**——结论留给审核人。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-check-pack/main/docs/assets/dsh-check-pack-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-check-pack/main/docs/assets/dsh-check-pack-flow-v5-light.svg" width="100%" alt="dsh-check-pack 结构图：左侧 8 个带精确版本的成员包收束进中间一张 bundle 卡——package.json 依赖、cordis.patch.yml 的 53 行 insert、checkers.json 的 53 条 id/name/version；下方 node verify.mjs 门禁校验三者计数一致，不等即 throw；右侧展开为 Cordis profile 的 53 行 insert；底部虚线回环说明上游新版不会自动进入已发布包，需重新 build 并发布；页脚列八个覆盖领域">
</picture>

## 三步上手

![dsh-check-pack 终端输出示意渲染](https://raw.githubusercontent.com/PerryLink/dsh-check-pack/main/docs/assets/dsh-check-pack-demo.gif)

*示意动图（Illustrative mockup，2026-11-21 由真实命令输出渲染；不是真实截图）。*

**真实 DSH Web UI 截图**（2026-12-13 在隔离的 `DSH_HOME` 中用 `dsh plugin --profile web add` 安装本包后由 `dsh web` 捕获：Plugins → Installed 插件详情页，显示名称、版本与组件状态 `53 total · 53 running`）：

![dsh-check-pack 的真实 DSH Web UI 截图：Plugins → Installed 插件详情页，显示名称 Check Pack、版本 v0.2.12 与组件状态 53 total · 53 running](https://raw.githubusercontent.com/PerryLink/dsh-check-pack/main/docs/assets/dsh-check-pack-plugins-card-2026-12-13.png)

*本图是真实 DSH Web UI 截图，不是渲染图；上方旧图仍标注为 Illustrative mockup 示意渲染。*

1. **安装**（三选一）：

   ```sh
   # npm 通道（已发布版本）
   dsh plugin --profile web add dsh-check-pack
   # git 通道（最新 main；等价于 git+https://github.com/PerryLink/dsh-check-pack.git）
   dsh plugin --profile web add github:PerryLink/dsh-check-pack
   # tarball 通道：本仓库 npm pack 后
   dsh plugin --profile web add ./dsh-check-pack-<version>.tgz
   ```

   > 按本仓记录：npm 对新版本有 2FA 暂存审批；`npm view dsh-check-pack version` 看不到最新版本时，先用 git 通道。

2. **最小配置**：不需要。安装后 53 行配置由 bundle patch 一次插入，全部走各核查器的默认值；要调某个核查器的参数，去它自己的 README 改它自己的键——本包没有可配项。

3. **验证已生效**：

   ```sh
   dsh --profile web --dump-config | grep -A1 'id: dsh-aqua-input-check'
   ```

   能看到套件里的任意一个核查器行，就说明 bundle 层已经展开。也可以在本仓库跑一致性门禁：

   ```sh
   node verify.mjs
   # => suite OK: 53 rows, 53 dependencies
   ```

**卸载**：`dsh plugin --profile web remove dsh-check-pack` 移除套件行；当初单独装过的核查器仍需逐个 `remove`。

### 运行时开销与权限速览

| 维度 | 声明与边界 |
|---|---|
| **挂载组件** | 1 个 bundle 聚合层，通过 `cordis.patch.yml` 一次性挂载 53 个锁定版本的合规核查器（也支持用 `install-pack.sh`/`.ps1 --pack <domain>` 按 10 个领域按需分域安装） |
| **权限与隔离** | 本包自身无运行时代码、`capabilities: []`；各成员核查器均保留独立 npm 包名、版本与权限边界 |
| **外联与网络** | 零外联；成员包版本已在 `package.json` 与 `checkers.json` 中精确锁定，不会在运行时自动拉取上游新版 |
| **模型与上下文开销** | 全量挂载 53 行会在会话中注册较多领域核查工具；如仅关注单一行业，建议优先使用分域安装器以控制上下文工具面开销 |

## 按域安装

整包安装是可选的全量入口（见上一节）：一条命令装齐 53 个核查器。如果只关心一个领域，用分域安装器——它按 `packs/packs.json` 的成员表与 `checkers.json` 的精确版本，逐个执行真正的 bundle 安装（`dsh plugin add`，会写入 profile 的 bundle 选择并应用 Cordis patch）：

```sh
./install-pack.sh --list                        # 列出十个域及成员
./install-pack.sh --pack legal                  # 只装法律合规域的 5 个成员
./install-pack.sh --pack finance --profile web  # 指定 profile（默认取 $DSH_PROFILE 或 web）
./install-pack.sh                               # 不带 --pack：仍全装 53 个
```

Windows PowerShell：

```powershell
.\install-pack.ps1 --list
.\install-pack.ps1 --pack tender
```

| 域 | 说明 | 成员 | 数量 |
|---|---|---|---|
| `legal` 法律合规 | 合同、诉讼、证据、法条引用与出口合规 | `dsh-contract-stance`, `dsh-evidence-check`, `dsh-export-ctl-check`, `dsh-lawcite-adapter`, `dsh-pleading-draft` | 5 |
| `finance` 财务与贸易 | 报关、归类、原产地、信用证、费用考核与铁路运输台账 | `dsh-customs-doc-check`, `dsh-demurrage-ledger`, `dsh-forecast-penalty`, `dsh-hs-classify`, `dsh-lc-doc-check`, `dsh-origin-rvc-check`, `dsh-railway-window`, `dsh-warranty-calc` | 8 |
| `tender` 招投标 | 投标符合性、资格条件、条款摘录、评分矩阵与质疑期限 | `dsh-bid-ca-precheck`, `dsh-bid-qual-check`, `dsh-protest-deadline`, `dsh-tender-extract`, `dsh-tender-matrix` | 5 |
| `research` 科研与教研 | 基金申报、审稿回应、教研评估与能力培养 | `dsh-essay-rubric-check`, `dsh-learning-gap-check`, `dsh-nsfc-form-check`, `dsh-paper-doc-adapter`, `dsh-review-reply-check` | 5 |
| `gongwen` 公文与政务 | 公文格式、流转时限、档案归档、政策专报与许可办理 | `dsh-archive-check`, `dsh-gongwen-flow-check`, `dsh-gongwen-word-check`, `dsh-permit-report-check`, `dsh-policy-brief-draft` | 5 |
| `hse` 安全与应急 | 危化品、隐患、应急预案、演练、工作票与劳保配置 | `dsh-aqua-input-check`, `dsh-drill-script-check`, `dsh-emergency-plan`, `dsh-hazchem-check`, `dsh-hidden-risk-map`, `dsh-power-loss-split`, `dsh-power-ticket-check`, `dsh-safety-brief-check` | 8 |
| `construction` 工程建设 | 环评导则、HAZOP、监理日志、土壤地下水与劳保计划 | `dsh-eia-guide-check`, `dsh-guard-plan-qc`, `dsh-hazplan-check`, `dsh-site-log-check`, `dsh-soilwater-check` | 5 |
| `quality` 质量与制造 | FMEA、PPAP、SPC、在线点评、项目文件链与维修结算 | `dsh-fmea-table-check`, `dsh-ota-review-check`, `dsh-pipeline-check`, `dsh-ppap-check`, `dsh-repair-order-qc`, `dsh-spc-gbt-adapter` | 6 |
| `medical` 医疗病案 | 病案首页、护理记录与 ICD 编码配对核对 | `dsh-icd-rule-check`, `dsh-medrec-qc`, `dsh-nurse-record-check` | 3 |
| `governance` 治理与规程 | 三重一大、作业规程同步与规则库自检 | `dsh-rulefile-check`, `dsh-soe-decision-check`, `dsh-sop-sync-check` | 3 |

`packs/packs.json` 是分域成员表的唯一来源；`node scripts/check-domain-packs.mjs` 校验每个成员都来自现有 53 个核查器、十个域之间无重复、每域 3–8 个，并核对安装器与本节是否仍与该表一致。本包已从 `dsh-kit` 的默认名册标记为 opt-in：默认安装不会自动装 53 个核查器，只有显式 `--include-checkers` 或安装本包才会全量进入。

## 核心能力

- **一条命令，53 个核查器** —— 不用逐个 `add`：`cordis.patch.yml` 一层 `insert` 写入 53 行，装一个包等于装齐整套。
- **版本精确锁定** —— `package.json` 的 53 个依赖全部写成精确版本，`checkers.json` 记录同一组 `id` / `name` / `version`，三者由 `verify.mjs` 互相对齐。
- **只做入口，不做裁决** —— 本包不含核查代码、不读写业务文档；规则、严重级与报告措辞都属于各核查器，本包不改变它们的行为。
- **零能力、零注册** —— `dsh.capabilities` 是空数组：本包不注册工具、命令、服务、事件或 HTTP 路由，只插入 bundle 行。
- **可重建的清单** —— `node build.mjs` 能从工作区的 `../../checkers` 重新生成依赖、`cordis.patch.yml` 与 `checkers.json`；独立仓库里没有该目录，重建是可选的。
- **每晚体检上游** —— `checkers-nightly.yml` 每天 18:00 UTC 逐个克隆 53 个核查器仓库，跑 `pnpm run typecheck` 与 `pnpm test`；`ci.yml` 则在 Node 22 上跑 `node verify.mjs` 与 `npm pack --dry-run`。

## 配置

本包不注册自己的配置键，也没有 Schemastery `Config`：它唯一做的事是插入 53 行，每行的 `id` / `name` 就是对应核查器的包名，`config` 留空即走该核查器的默认值。要调参数，请到对应核查器的 README（例如 [`dsh-aqua-input-check`](https://github.com/PerryLink/dsh-aqua-input-check) 的 `rulesFile`、`disabledRules`、`onlyRules`、`timeoutMs`）——那些键属于核查器，不属于本包。

本包自己的 manifest 字段：

| 字段 | 值 | 含义 |
|---|---|---|
| `dsh.manifestVersion` | `1` | bundle manifest 版本 |
| `dsh.bundle.patch` | `./cordis.patch.yml` | 安装时应用的 bundle 补丁 |
| `dsh.capabilities` | `[]` | 不向宿主申请任何能力 |
| `engines.dsh` | `>=0.2.1-0 <0.4.0-0 || >=0.2.3-0 <0.4.0-0` | 运行时区间 |
| `engines.node` | `^22.19.0 \|\| >=24.0.0` | Node 区间 |
| `dependencies` | 53 个精确版本 | 套件成员与锁定版本 |

<details>
<summary>完整套件清单（53 个成员，逐字取自 checkers.json）</summary>

| 包 | 版本 |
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
<summary>装了这个包，还需要逐个安装 53 个核查器吗？</summary>

不需要。`dsh-check-pack` 的依赖里就是这 53 个包，安装时一并解析，bundle patch 一次插入 53 行 Cordis 配置。你也可以单独安装某一个核查器——它保留自己的 npm 名与版本，卸载本包时单独装过的那一个仍需单独移除。

</details>

<details>
<summary>npm 上装不到最新版本？</summary>

按本仓记录，npm 会在发布新版本时走 2FA 暂存审批；审批落地前，用 git 通道安装最新 main：`dsh plugin --profile web add github:PerryLink/dsh-check-pack`。当前 npm 上的版本是 `0.2.18`，可用 `npm view dsh-check-pack version` 核对。

</details>

<details>
<summary>卸载会把 53 个核查器一起删掉吗？</summary>

`remove dsh-check-pack` 移除的是套件行；本包与 53 个核查器都是独立的 npm 包。如果你当初单独安装过某个核查器，它需要单独 `remove`；套件行消失后仍看到某个核查器行，先确认它是不是你另外装过的那一个。

</details>

<details>
<summary>这些核查器会给出「合规 / 不合规」的结论吗？</summary>

不会。每个核查器只列出材料内部能逐条指认的差异（哪一行、哪一栏、差什么、怎么补），不作法律、医疗或海关定性，也不判断责任；结论留给审核人。本包只负责把核查器装齐，不改变它们的报告口径。

</details>

<details>
<summary>53 个插件的版本会不会自己漂移？</summary>

不会随上游自动漂移。发布出去的 `dsh-check-pack` 把 53 个版本写死在 `package.json` 里，`checkers.json` 与 `cordis.patch.yml` 记录同一组值，`verify.mjs` 校验三者一致（53 行 / 53 个依赖）。上游发新版后，需要重新 `node build.mjs` 再发布本包才会跟上；`checkers-nightly.yml` 每晚验证上游仓库仍能通过 typecheck 与测试。

</details>

## 安全边界

- **不做定性。** 本包与它装入的核查器都只提示差异：不作法律、医疗或海关定性，报告不是合规证明。
- **范围有界。** 只面向中国领域文档（外贸、报关、招投标、HSE、医疗、法律、公文、制造）；超出这个范围的文档不在承诺内。
- **本包不碰数据。** 包内只有 manifest、bundle patch 与清单文件，没有运行时代码：不读文档、不联网、不写文件、不注册工具或命令，`dsh.capabilities` 为空。
- **入口不改变成员行为。** 每个核查器的规则包、严重级与免责声明由它自己决定；安装本包不会放宽或收紧任何一条规则。

## 已知限制

- **套件版本是发布快照。** 53 个依赖在发布时锁定；上游修复不会自动进入已发布的包，需要重新生成并发布本包。
- **npm 发布有 2FA 暂存。** 按本仓记录，新版本可能先停在 npm 的 2FA 审批；git 通道拿到的才是最新 main。
- **DSH 有发布观察期。** DSH 的 pnpm 供应链策略（`minimumReleaseAge`）不会自动安装刚发布不久的版本，所以 `dsh plugin add dsh-check-pack` 可能解析到上一版；需要最新版时用精确版本（`dsh plugin --profile <name> add dsh-check-pack@<version>`），或等观察期结束。
- **本包没有配置项。** 不能在这里统一开关某个核查器或改严重级；请到对应核查器的 README 配置，或只安装你需要的那几个。
- **重建依赖工作区。** `build.mjs` 读取 `../../checkers`；独立克隆的 GitHub 仓库没有该目录，因此 `verify.mjs` 默认只校验已提交的清单，自动重建只在工作区发生（`CHECK_BUILD=1` 且目录存在时才重建并 diff）。
- **上游体检是异步的。** `checkers-nightly.yml` 每晚跑一次，报告的是上游仓库当天的状态，不改变已发布本包的内容。
- **前身包已弃用。** `@perrylink/dsh-checkers` 是旧名，不要再安装；npm 上以 `dsh-check-pack` 为准。

## 与其他 DSH 插件的互操作性

- **只 insert，不覆写。** `cordis.patch.yml` 的每一行都是 `insert`，从不覆写内置行或其他插件的 `config`；53 个 id 全部是 `dsh-*` 包名。
- **不注册任何表面。** 本包没有运行时代码：不提供 service key、不注册工具 / 命令 / 客户端 slot / `webServer` 前缀，也不改全局对象。
- **成员各自独立。** 53 个核查器是独立 npm 包，各自声明自己的依赖与能力；本包不代理它们的工具，也不改变它们的注册方式。
- **卸载不伤及别人。** `remove dsh-check-pack` 只移除套件行与包自身，不改动其他插件行、不删除别人的配置。

## 兼容性

| 维度 | 状态 |
|---|---|
| Harness | DSH `>=0.2.1-0 <0.4.0-0 || >=0.2.3-0 <0.4.0-0`（`engines.dsh`）；bundle manifest 版本 `1` |
| Node | `^22.19.0 \|\| >=24.0.0` |
| 平台 | 任何 DSH 可运行处（本包无原生代码、无网络请求） |
| 包名 | `dsh-check-pack`（npm）；前身 `@perrylink/dsh-checkers` 已弃用 |
| npm 版本 | `0.2.18` |

## 生态与质量

- [Gitee 镜像](https://gitee.com/perrylink/dsh-check-pack)（同步镜像，以 GitHub 为准）
- [dshfind 插件页](https://dshfind.com/plugins/PerryLink/dsh-check-pack)（安装量与排名）
- [npm 包页](https://www.npmjs.com/package/dsh-check-pack)（版本与依赖树）
- [CI 工作流](https://github.com/PerryLink/dsh-check-pack/actions/workflows/ci.yml)（`node verify.mjs` + `npm pack --dry-run`）
- [checkers-nightly](https://github.com/PerryLink/dsh-check-pack/actions/workflows/checkers-nightly.yml)（每晚逐个上游 typecheck + test）
- [生态实测知识库](https://perrylink.github.io/dsh-plugin-guide/)：插件开发指南 · 选型实测数据 · 维护取舍判据

## 开发

```sh
node verify.mjs              # 53 行 / 53 个依赖 / 版本对齐；CI 同款
node scripts/check-domain-packs.mjs   # 十个域包：成员存在、无重复、3–8 个、与安装器/README 一致
node build.mjs               # 仅在工作区（../../checkers 存在）重建三个清单文件
npm pack --dry-run           # 检查发布内容（CI 也会跑）
python scripts/gen-readme-assets.py   # 重新生成配图（Python + Pillow）
```

无构建步骤、无运行时依赖：包内只有 manifest、patch 与清单，`verify.mjs` / `build.mjs` 只用 Node 内置模块。`build.mjs` 从 `../../checkers` 读取 53 个核查器的 `package.json` 与 `cordis.patch.yml`，重写 `package.json` 的依赖、`cordis.patch.yml` 与 `checkers.json`；独立仓库没有该目录，所以重建是 opt-in。

目录布局：

| 路径 | 作用 |
|---|---|
| `package.json` | npm 元数据 + 53 个精确依赖 + bundle manifest |
| `cordis.patch.yml` | 安装时插入的 53 行（生成物） |
| `checkers.json` | 53 个核查器的 `id` / `name` / `version` 清单（生成物） |
| `packs/packs.json` | legal / finance / tender / research / gongwen / hse / construction / quality / medical / governance 十个域包的成员表 |
| `install-pack.sh` / `install-pack.ps1` | 分域安装器：`--pack` 只装一个域，`--list` 列出，默认全装 |
| `scripts/check-domain-packs.mjs` | 分域成员表的一致性门禁 |
| `build.mjs` | 从 `../../checkers` 重建上述三个文件 |
| `verify.mjs` | 一致性门禁：53 / 53 / 53 + 版本对齐 |
| `.github/workflows/ci.yml` | Node 22 上 verify + pack dry-run |
| `.github/workflows/checkers-nightly.yml` | 每晚逐个上游 typecheck + test |
| `scripts/gen-readme-assets.py` | 程序化生成 `docs/assets/` 下的深浅双版流程图 |
| `docs/assets/` | README 配图 |

Topics：`dsh-plugin`、`dsh-bundle`

## 家族与致谢

本项目是 [PerryLink](https://github.com/PerryLink) 维护的 DeepSeek Harness 插件家族成员（全部 Apache-2.0）。如果这个套件帮到了你，**给个 star**——它不解锁任何功能，但会让下一个人更容易找到它。

- [@PerryLink](https://github.com/PerryLink) —— 创建者与维护者：53 个合规核查器的套件清单、bundle 层、`build.mjs` / `verify.mjs` 门禁、每晚上游体检与五语文档。

<details>
<summary>展开全部插件</summary>

| 插件 | 状态 |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 已退役 — 见仓库 README |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 已冻结 — 见仓库 README |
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
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 已冻结 — 见仓库 README |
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
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 已退役 — 见仓库 README |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 已退役 — 见仓库 README |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>

## License

[LICENSE](LICENSE)（Apache License 2.0）© 2026 dsh-check-pack contributors

<p align="center"><sub>Apache-2.0 · 社区插件，与 DeepSeek 无关。</sub></p>
