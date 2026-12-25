---
name: bidding-closed-loop
description: Zero-code chaining recipe for bidding qualification, CA precheck, tender matrix extraction, and anomaly review.
---

# 招投标闭环串联配方（`perrylink.envelope/v1`）

1. **资质与 CA 预检**：并行运行 `dsh-bid-qual-check` 与 `dsh-bid-ca-precheck`，输出 `perrylink.report/v1` 并在存在跳过项时标记 `INCOMPLETE`。
2. **标书要素抽取**：调用 `dsh-tender-extract` 抽取商务/技术条款与关键时间节点，中间 JSON 落盘至 `.dsh/tmp/<runId>/` 并附源文档 `sha256`。
3. **横向比对矩阵**：调用 `dsh-tender-matrix` 生成多投标方响应矩阵，交由宿主 `ctx.reportRender` 按 `detail: "issues"` 分页输出 Top 20 偏离项。
4. **人工复核**：导出底稿默认带 `DRAFT — UNREVIEWED` 水印，由人工核签后定稿。
