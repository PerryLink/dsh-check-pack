---
name: table-ingest-audit-report
description: Zero-code chaining recipe for GB18030-safe table ingestion, quality audit, and rendered summary reporting.
---

# 表格入库-审计-出报串联配方（`perrylink.envelope/v1`）

1. **安全入库与编码兜底**：使用 `dsh-table-ingest`（或 `perrylink-dsh-kit/tabular` GB18030 兜底）读取 `.xlsx`/`.csv` 文件，记录 `sha256` 与编码信息。
2. **质量与合规核查**：按业务类型衔接 `dsh-data-quality`、`dsh-invoice-ledger` 或 `dsh-bankrec`，输出标准 `perrylink.report/v1` JSON。
3. **宿主单点渲染**：经 `ctx.reportRender` 渲染四段式报告（结论横幅 + 严重度排序 Top 20 + 跳过项折叠抽屉 + 免责声明），单次输出控制在 `<= 4K tokens`。
4. **清理临时目录**：大体积中间表落盘 `.dsh/tmp/<runId>/`，满 24h 由 `dsh-clinic gc` 回收。
