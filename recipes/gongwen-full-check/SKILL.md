---
name: gongwen-full-check
description: Zero-code chaining recipe for Chinese official document (GB/T 9704) full inspection and redline handoff.
---

# 公文全检串联配方（`perrylink.envelope/v1`）

1. **格式与要素核查**：调用 `dsh-gongwen-word-check` 校验发文字号、版头、主送机关、正文层级与落款日期，输出 `perrylink.report/v1` 并记录源文件 `sha256`。
2. **行文流程核查**：调用 `dsh-gongwen-flow-check` 核对请示/报告文种、抄送规则与签发节点；若存在未配置规则，保持 `skipped` 显式透出（严禁判 PASS）。
3. **归档预检**：如需立卷归档，衔接 `dsh-archive-check` 检查档号与元数据完整度。
4. **修订留痕交接**：仅在人工确认后，将大体积中间清单落盘至 `.dsh/tmp/<runId>/` 并携带源文件 `sha256` 乐观锁交给 `dsh-docx-redline` 生成修订留痕稿（默认保留 `DRAFT — UNREVIEWED` 水印）。
