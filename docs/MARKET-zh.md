# 合规核查套件（`dsh-check-pack`）

一条命令装齐 53 个 PerryLink 中文合规核查器——通过单层 `cordis.patch.yml` 一次性插入 53 行精确锁定版本的 Cordis 配置，也支持通过随包脚本按 10 个业务域按需分域安装。

![dsh-check-pack 在 DSH Web UI 中的已安装卡片](assets/dsh-check-pack-plugins-card-2026-12-13.png)

## 适用场景与核心价值

- **53 个领域核查器一键汇总**：覆盖 `legal`（5）、`finance`（8）、`tender`（5）、`research`（5）、`gongwen`（5）、`hse`（8）、`construction`（5）、`quality`（6）、`medical`（3）、`governance`（3）十个业务域，前身为已弃用的 `@perrylink/dsh-checkers`。
- **三方精确版本锁定**：`package.json`、`cordis.patch.yml` 与 `checkers.json` 的 53 项版本完全锁定，并由 `node verify.mjs` 与 `scripts/check-domain-packs.mjs` 门禁强校验。
- **按域按需安装，控制工具面**：单一行业团队可通过 `./install-pack.sh --pack <domain>` 或 `.\install-pack.ps1 --pack <domain>` 只安装目标领域的 3–8 个插件。
- **纯入口零侵入**：本包自身不包含运行时核查代码、不注册对话工具（0 个工具）、不联网，每个成员核查器保留独立包名、规则库与配置边界。

## 装完后第一句试试

> 先运行 `./install-pack.sh --list`（或 Windows 下 `.\install-pack.ps1 --list`）查看 10 个业务域分包，再按需安装对应领域的核查器并在会话中直接核对你的目标文档。

## 安全边界与使用须知

- **卸载不误删手工配置**：移除 `dsh-check-pack` 不会自动清空独立安装或手工定制的成员插件配置。
- **锁版不自动漂移**：成员插件上游升级不会自动进入已安装的套件版本，需等待套件重新锁版或单独升级目标成员。
- **仅作差异提示**：全部 53 个成员核查器仅列出材料内部字面与结构差异，不作法律、医疗、财务或海关定性结论。
