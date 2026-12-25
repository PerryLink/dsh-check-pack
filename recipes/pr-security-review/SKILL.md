---
name: pr-security-review
description: Zero-code chaining recipe for PR diff review, preclaim evidence gating, and SBOM/policy verification.
---

# PR 安全审查串联配方（`perrylink.envelope/v1`）

1. **变更审计**：调用 `dsh-auto-review` 检查受限路径、权限扩大与高危命令，确保读面严格锁定在 `cwd` 内。
2. **声明与证据门禁**：调用 `dsh-preclaim` 与 `dsh-doublecheck` 核对 PR 描述中的“测试已通过”声明与本会话实际运行记录是否一致。
3. **依赖与策略扫描**：按需衔接 `dsh-sbom` 与 `dsh-policylens` 输出 `perrylink.report/v1`，通过 `ctx.reportRender` 汇总高危项与未执行项。
4. **放行决策**：存在任意 `FAIL` 或未验证跳过项时阻断自动合并，交由人工审批。
