# 财务与单据 CSV/TSV 零 Token 直读工作流（Recipe）

面向财务对账、三单匹配、账龄催收与考勤核对等高频结构化台账场景：直接把导出的 CSV/TSV 文件交给已升级的核查器处理，通过斜杠命令直出结构化差异报告，免去手工拼接 JSON 与额外的 LLM 路由 Token 消耗。

## 适用插件（按需单装或配合分域安装）

- `dsh-ap-three-way`：采购订单 / 收货单 / 发票三单匹配（支持 CSV/TSV + `/ap-three-way`）
- `dsh-ar-aging`：应收账龄分档与坏账核对（支持 CSV/TSV + `/ar-aging`）
- `dsh-ar-collection`：催收台账与逾期回款核查（支持 CSV/TSV + `/ar-collection`）
- `dsh-bankrec`：银行对账单（CSV / MT940 / CAMT.053）与总账勾稽（支持 `/bankrec`）
- `dsh-attendance-check`：考勤明细与异常工时核查（支持 CSV/TSV + `/attendance-check`）
- `dsh-einvoice`：数电票台账与重复报销核对（支持 CSV/TSV + `/einvoice`）

## 安装与验证

```bash
# 仅安装财务与对账所需成员（避免全量 53 包拉高上下文工具面）
dsh plugin --profile finance add dsh-ap-three-way dsh-ar-aging dsh-bankrec dsh-einvoice
```

Windows PowerShell 验证：

```powershell
dsh --profile finance --dump-config | Select-String 'dsh-bankrec'
```

## 典型首跑命令

在 DSH 会话中直接输入斜杠命令（零路由 Token）：

```text
/bankrec --bank ./bank.csv --gl ./gl.csv
/ap-three-way --po ./po.csv --gr ./gr.csv --inv ./invoice.csv
```

> 说明：各核查器均只列台账内部字面差异与金额勾稽结果，不替代正式审计或会计入账确认。
