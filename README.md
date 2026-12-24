# dsh-check-pack

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[English](README-en.md)

一条命令装齐 53 个 PerryLink 合规核查器——通过单层 bundle 补丁一次性插入 53 行精确锁定版本的 Cordis 配置，也支持按 10 个业务域按需分域安装。

![dsh-check-pack 在 DSH Web UI 中的已安装卡片](docs/assets/dsh-check-pack-plugins-card-2026-12-13.png)

## 简介

`dsh-check-pack` 是面向中国领域文档核对（外贸、报关、招投标、HSE、医疗、法律、公文、制造）的 DeepSeek Harness（DSH）合规核查器套件入口（前身为已弃用的 `@perrylink/dsh-checkers`）。本包自身不包含核查代码，仅通过 `cordis.patch.yml` 一次性挂载 `checkers.json` 中精确锁定的 53 个成员插件；每个成员仍保留独立的 npm 包名、规则包、版本与配置边界。

## 快速上手

### 1. 全量安装（53 个核查器）

```bash
dsh plugin --profile <name> add dsh-check-pack
```

### 2. 按业务域按需安装（推荐单行业团队使用）

如需控制会话工具面开销，可使用随包分域安装器（依据 `packs/packs.json` 覆盖 10 个域）：

```bash
./install-pack.sh --list
./install-pack.sh --pack legal --profile web
```

Windows PowerShell：

```powershell
.\install-pack.ps1 --list
.\install-pack.ps1 --pack tender
```

### 3. 验证生效

```bash
dsh --profile <name> --dump-config | grep -A1 'id: dsh-aqua-input-check'
node verify.mjs
```

## 核心能力

- **一条命令装齐 53 个核查器**：通过 `cordis.patch.yml` 一层 `insert` 写入 53 行 Cordis 配置，免去逐包安装与维护的繁琐。
- **三方精确版本锁定**：`package.json` 依赖、`cordis.patch.yml` 插入行与 `checkers.json` 成员表全部精确锁版，并由 `node verify.mjs` 门禁强制核对一致性。
- **10 个业务域按需分域**：通过 `install-pack.sh` / `install-pack.ps1` 与 `packs/packs.json` 支持 `legal`、`finance`、`tender`、`research`、`gongwen`、`hse`、`construction`、`quality`、`medical`、`governance` 十个领域独立安装。
- **纯入口零侵入**：`dsh.capabilities` 为空数组，不注册工具、命令或 HTTP 路由，不改变任何成员核查器的规则与报告行为。

## 工作原理

安装 `dsh-check-pack` 后，DSH 会解析 `package.json` 锁定的 53 个成员依赖并应用 `cordis.patch.yml` 补丁，将 53 行默认配置一次性展开到目标 profile 中；若使用分域脚本，则按 `packs/packs.json` 逐个调用 `dsh plugin add` 安装对应领域子集。

![dsh-check-pack 架构与校验流程图](docs/assets/dsh-check-pack-flow-v5-light.svg)

## 命令、工具与界面

本包自身不注册对话工具或 CLI 子命令，随包提供以下安装与校验脚本：

| 脚本 / 清单 | 作用 |
|---|---|
| `install-pack.sh` / `install-pack.ps1` | 列出 10 个业务域或按 `--pack <domain>` 执行分域 bundle 安装 |
| `verify.mjs` | 校验 `package.json`、`cordis.patch.yml` 与 `checkers.json` 的 53 项计数与版本完全一致 |
| `scripts/check-domain-packs.mjs` | 校验 `packs/packs.json` 10 个分域无重复、每域 3–8 个且均来自 53 成员全集 |

10 个业务域的完整成员映射见 [docs/configuration.md](docs/configuration.md)。

## 配置

`dsh-check-pack` 本身不注册 Schemastery `Config` 配置项；53 行 `cordis.patch.yml` 插入行均采用各成员插件的默认配置。如需自定义某个核查器的 `rulesFile`、`disabledRules`、`onlyRules` 或 `timeoutMs`，请按成员 `id` 在对应核查器仓库的 `docs/configuration.md` 中查阅并覆盖。Manifest 字段与分域清单详见 [docs/configuration.md](docs/configuration.md)。

## 安全边界、权限与已知限制

- **零运行时代码与零联网**：本包仅含静态清单与安装脚本，运行时不发起网络请求、不读取业务文档。
- **锁定版本不自动漂移**：上游核查器发布新版本后，不会自动进入已安装的 `dsh-check-pack`，需等待套件重新锁定发布或单独升级目标成员包。
- **上下文工具面提示**：全量安装 53 个核查器会向会话注册较多工具；如仅关注单一业务域，建议优先采用分域安装脚本。
- **仅作差异提示**：各成员核查器均只列材料内部字面差异，不作法律、医疗或海关定性结论。

## 兼容性

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-alpha.1 <0.5.0-0` · Node.js `>=24.9.0 <25` · 含 53 个精确锁定版本的核查器依赖
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm 累计下载量：**3,049**（2026-11-02 至 2026-12-21，[官方 API 核验](https://api.npmjs.org/downloads/point/2026-11-02:2026-12-21/dsh-check-pack)；npm 官方口径，含 CI/镜像/爬虫）
<!-- /automd:npm-downloads -->

## 扩展与进阶

- 如在工作区维护本地核查器镜像，可运行 `node build.mjs` 从 `../../checkers` 重新生成依赖、补丁与 `checkers.json` 清单。
- 本包在 `dsh-kit` 中为显式 opt-in 选项（需 `--include-checkers` 或单独安装），便于保持轻量级默认环境。
- 卸载套件执行 `dsh plugin --profile <name> remove dsh-check-pack`（此前单独安装过的成员插件需另行移除）。

## FAQ

**Q：之前装过 `@perrylink/dsh-checkers`，如何迁移？**
A：`@perrylink/dsh-checkers` 已弃用并更名为 `dsh-check-pack`，直接移除旧包后按新包名安装即可。

**Q：如果只想用招投标或法律相关的几个核查器，必须装齐 53 个吗？**
A：不必。运行 `./install-pack.sh --pack tender`（或 `legal`）即可只安装对应领域的 5 个成员插件。

**Q：安装后如何单独停用某一个核查器里的某条规则？**
A：在当前 profile 配置中按该核查器的 `id` 覆盖 `disabledRules` 或 `onlyRules` 即可，无需改动 `dsh-check-pack` 本身。

## 生态与互操作

- 直接汇聚全部 53 个 PerryLink 领域核查器，覆盖 10 大中文合规与专业文档审查场景。
- 浏览全部 99 个 PerryLink 插件（含冻结/退役状态）请见 [docs/family.md](docs/family.md)。

## 开发与许可证

```bash
node verify.mjs
node scripts/check-domain-packs.mjs
```

本仓库采用 [Apache-2.0](LICENSE) 许可证开源。

<!-- automd:footer -->
