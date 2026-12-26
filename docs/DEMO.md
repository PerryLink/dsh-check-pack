# dsh-check-pack：3–5 分钟可复现 Demo

> 目标：用最少命令确认「一条命令装齐 53 个核查器」这件事真的成立，并实跑一个随包核查器的脱敏样例，看到真实输入与输出。
>
> **本 Demo 实际运行于 2026-12-19**：DeepSeek Harness `dsh-v0.3.0-rc.4`（`dsh --version` 输出 `0.3.0-rc.4`）、Node `v24.22.3`、Linux（WSL2）。安装时使用 `--registry=https://registry.npmjs.org/`（本机默认镜像当时缺少个别最新成员版本）；下文所有命令输出均为该次运行的真实文本，不是示意图，也没有截图。
>
> 社区插件，与 DeepSeek 官方无关。本 Demo 的边界与未验证项见文末，**不要把本页当作「53 个核查器已在 0.3.0-rc.4 上逐个验证」的声明**。

## 1. 拿到仓库，确认套件清单（约 30 秒）

`verify.mjs` 和 `check-domain-packs.mjs` 只用 Node 内置模块，不需要先 `pnpm install`。

```sh
git clone https://github.com/PerryLink/dsh-check-pack.git
cd dsh-check-pack

node verify.mjs
# 实跑输出：
# suite OK: 53 rows, 53 dependencies

node scripts/check-domain-packs.mjs
# 实跑输出（节选）：
# domain packs OK: 10 packs, 53 members, all from 53 checkers, no duplicates
#   legal      5  dsh-contract-stance, dsh-evidence-check, dsh-export-ctl-check, dsh-lawcite-adapter, dsh-pleading-draft
#   finance    8  dsh-customs-doc-check, dsh-demurrage-ledger, dsh-forecast-penalty, dsh-hs-classify, dsh-lc-doc-check, dsh-origin-rvc-check, dsh-railway-window, dsh-warranty-calc
#   ...

./install-pack.sh --list | head -3
# 实跑输出：
# legal	法律合规	dsh-contract-stance, dsh-evidence-check, dsh-export-ctl-check, dsh-lawcite-adapter, dsh-pleading-draft
# finance	财务与贸易	dsh-customs-doc-check, dsh-demurrage-ledger, dsh-forecast-penalty, dsh-hs-classify, dsh-lc-doc-check, dsh-origin-rvc-check, dsh-railway-window, dsh-warranty-calc
# tender	招投标	dsh-bid-ca-precheck, dsh-bid-qual-check, dsh-protest-deadline, dsh-tender-extract, dsh-tender-matrix
```

`verify.mjs` 校验的是三份清单一致：`package.json` 的 53 个依赖、`cordis.patch.yml` 的 53 行 insert、`checkers.json` 的 53 条 `id/name/version`。它不是功能测试。

## 2. 装进一个隔离 profile，看 53 行是否展开（约 1 分钟）

**不要用真实 `~/.dsh` 做演示**，用一个临时 `DSH_HOME`（下面的路径只在本次 shell 有效）：

```sh
DEMO_DSH_HOME="$(mktemp -d /tmp/dsh-check-pack-demo-XXXXXX)"
DSH_HOME="$DEMO_DSH_HOME" dsh plugin --profile demo add dsh-check-pack@0.2.17 --registry=https://registry.npmjs.org/
```

实跑输出（节选）：

```text
+ dsh-check-pack 0.2.17
✗ 4 peer dependencies have issues: @deepseek-ai/cordis, @deepseek-ai/dsh-error, @deepseek-ai/dsh-tools and 1 more
```

**为什么要写 `@0.2.17`**：DSH 的 pnpm 供应链策略 `minimumReleaseAge` 不会自动选择刚发布不久的版本；不写版本时，`dsh plugin --profile demo add dsh-check-pack` 可能解析到上一版本。需要新版本时显式写 `@<version>`，或等观察期结束。这是 DSH/pnpm 的策略，不是安装失败。

那 4 条 peer 警告来自成员声明的宿主包 peer 依赖；这个 profile 安装只装了 54 个包（含套件本身），没有把宿主侧包装进 profile。本 Demo **没有启动 Web UI 去确认 53 个成员全部 running**，只验证了配置展开。

```sh
DSH_HOME="$DEMO_DSH_HOME" dsh --profile demo --dump-config | grep -c 'id: dsh-'
# Windows PowerShell
DSH_HOME="$DEMO_DSH_HOME" dsh --profile demo --dump-config | Select-String 'id: dsh-'
# 实跑输出：
# 53

DSH_HOME="$DEMO_DSH_HOME" dsh --profile demo --dump-config | grep -A1 'id: dsh-aqua-input-check'
# Windows PowerShell
DSH_HOME="$DEMO_DSH_HOME" dsh --profile demo --dump-config | Select-String 'id: dsh-aqua-input-check'
# 实跑输出：
# - id: dsh-aqua-input-check
#   name: dsh-aqua-input-check
```

## 3. 一条真实的脱敏输入（随包样例）

`dsh-aqua-input-check` 是 53 个成员之一（水产投入品记录核查）。它随包带了一份**合成样例**，其中的养殖场名、人名、证号都是占位值，不是客户数据：

```json
{
  "farm": "某某水产养殖场",
  "site": "某某镇某某村",
  "area": "86 亩",
  "period": "2026 年 2—6 月",
  "rows": [
    {
      "序号": "1",
      "塘口编号": "",
      "养殖品种": "",
      "投苗日期": "2026-02-20",
      "投苗数量": "12000",
      "苗种规格": "8 cm",
      "苗种来源": "某某苗种场",
      "检疫证号": "JY-2026-0031",
      "投入品类型": "配合饲料",
      "投入品名称": "草鱼配合饲料 2 号",
      "投入量": "350",
      "投入量单位": "kg",
      "使用日期": "2026-03-01",
      "休药期天数": "0",
      "起捕日期": "2026-06-20",
      "排水日期": "2026-06-25",
      "记录人": "张工"
    }
  ]
}
```

样例意图：`塘口编号`、`养殖品种` 两列是空的；规则 `AQ-001` 要求二者至少填一项。`AQ-006` 需要本机构配置投入品取值范围（规则库未配），`AQ-007` 需要 `batchNo` 列（材料没有），这两条会进入「未执行的检查」。

## 4. 离线实跑一个核查器（约 1 分钟）

正常用户路径是：在 DSH 对话里把这份材料交给装了本套件的 profile。为了**不依赖模型和 Web UI** 地复现这一条工具的真实输出，本次在隔离 profile 里补装了宿主 peer 包，然后运行成员自带的 `samples/quickstart/run.mjs`（调用的是成员 `lib/index.mjs` 注册的真实 `aqua_input_check` 工具）：

```sh
cd "$DEMO_DSH_HOME/profiles/demo"

pnpm add -D @deepseek-ai/cordis@4.2.1 @deepseek-ai/schemastery@3.20.1 @deepseek-ai/dsh-tools@0.3.0-rc.4
pnpm add -D @deepseek-ai/dsh-agent@0.3.0-rc.4 @deepseek-ai/dsh-error@0.3.0-rc.4 @deepseek-ai/dsh-llm@0.3.0-rc.4 \
  @deepseek-ai/dsh-scope@0.3.0-rc.4 @deepseek-ai/dsh-session@0.3.0-rc.4 @deepseek-ai/dsh-system-prompt@0.3.0-rc.4 \
  @deepseek-ai/dsh-user-approval@0.3.0-rc.4 @deepseek-ai/dsh-storage@0.3.0-rc.4 @deepseek-ai/dsh-storage-domain@0.3.0-rc.4 \
  @deepseek-ai/dsh-util-values@0.3.0-rc.4

node node_modules/dsh-aqua-input-check/samples/quickstart/run.mjs --json
# 实跑输出：
# {
#   "tool": "aqua_input_check",
#   "issueCount": 1,
#   "summary": { "error": 0, "warn": 1, "info": 0 },
#   "skippedCount": 2
# }
```

真实报告正文（同一次运行里取 `result.markdown`；执行脚本见下方）：

```text
# dsh-aqua-input-check 检查结果

- 检查对象：(内联材料)
- 检查时间：2026-12-19T03:55:12.080Z
- 规则集版本：2026.1
- 统计：错误 0 · 提示 1 · 参考 0

## 差异明细

### warn（1 条）

- `AQ-001` [第1行 · 字段 pondNo] 第 1 行 pondNo、species 都为空
  - 依据：pondNo、species 至少应填写一项
  - 条款：《水产养殖质量安全管理规定》（农业部令（现行令号与条号本次未核实）） 关于养殖生产记录的条款（本次未取得条号）：「该条文本次未取得：核查未获得该文件的逐字原文，本规则库不伪造引文。」［原则性条款推论，非针对本项的明文要求］
  - 建议核对：补填塘口编号与养殖品种；本条只核对是否填写

## 未执行的检查

以下 2 项检查未执行，其结论不包含在本报告中：

- `AQ-006`：规则库未配置 values：「inputType」的取值口径由本机构规定，本引擎不硬编码
- `AQ-007`：材料没有「batchNo」列，本条不适用

---

免责声明：本报告由程序按声明的规则集自动生成，仅列出与所引条款之间的字面差异，供人工复核线索使用；不构成对任何事实、行为或文件的定性意见，也不替代主管人员、评审专家或监管机构的判断。规则集的时效性与适用范围以引用文件的最新有效版本为准。
```

取出 `result.markdown` 的脚本（就是本次实际执行的调用，只读本地样例）：

```sh
cd "$DEMO_DSH_HOME/profiles/demo"
node --input-type=module -e '
import { readFile } from "node:fs/promises";
import * as plugin from "./node_modules/dsh-aqua-input-check/lib/index.mjs";
const registered = [];
plugin.apply({ tools: { register: (t) => { registered.push(t); return () => {}; } } }, plugin.Config ? plugin.Config({}) : {});
const tool = registered.find((t) => t.name === plugin.TOOL_NAME);
const material = await readFile("./node_modules/dsh-aqua-input-check/samples/quickstart/input/AQ-001-unsafe.json", "utf8");
const result = await tool.execute({ material }, { signal: new AbortController().signal });
console.log(result.markdown);
'
```

## 5. 验证：和成员自带的期望结果对比

```sh
cd "$DEMO_DSH_HOME/profiles/demo"
node node_modules/dsh-aqua-input-check/samples/quickstart/run.mjs --json \
  | diff -u node_modules/dsh-aqua-input-check/samples/quickstart/expected/result.json -
# 无输出、退出码 0 = 一致
```

本次运行也单独做了同样的文件对比：`run.mjs --json` 的输出与 `samples/quickstart/expected/result.json` 字节一致（`diff` 无输出）。

另外，仓库层的一致性门禁再跑一次即可：`node verify.mjs` → `suite OK: 53 rows, 53 dependencies`。

## 6. 限制与未验证项（请先读）

- **本 Demo 没有启动 DSH Web UI，也没有让模型调用 53 个工具。** 已验证的是：清单一致性（53/53/53）、隔离 profile 里的 53 行配置展开、以及 1 个成员（`dsh-aqua-input-check`）的离线样例真实执行。README 的「最近一次核验 rc.4」不应被理解为「53 个成员都已逐个端到端验证」。
- **套件版本是发布快照；0.2.17 使用与 0.2.16 相同的刷新后 pin。** 0.2.16 已将 53 个成员 pin 全部更新到 npm `latest`（例如 `dsh-aqua-input-check` `0.2.27`、`dsh-customs-doc-check` `0.2.23`），并逐个核对每个 latest 的 `engines.dsh` 与 `@deepseek-ai/dsh-tools` peer 范围接受 `0.3.0-rc.4`。发布前用 aqua / customs-doc / soe / tender 四个成员的随包样例做了真实运行，均与各自的 `expected/result.json` 一致；**其余 49 个成员没有逐个运行样例，也未全部启动 Web UI 确认 running**。
- **profile 安装会出现 4 条 peer 警告**（见第 2 步），本 Demo 没有处理它们。
- **安装可能落到上一版**：DSH 的 `minimumReleaseAge` 会跳过太新的 npm 版本；需要指定版本时用 `dsh-check-pack@<version>`。
- **离线实跑要补宿主 peer 包**（见第 4 步），这是维护者验证路径；普通用户不需要装这些，直接在 DSH 里安装套件并在对话里给材料即可。
- **没有截图、没有伪造输出**：本页所有输出均为 2026-12-19 在临时 `DSH_HOME` 中的文本结果；截图请以仓库 README 中标注了采集日期的既有图片为准。
- **不作定性**：核查器只列字面差异，不作法律、医疗或海关定性；本包只是安装入口。社区项目，与 DeepSeek 官方无关。

## 7. 清理

```sh
rm -rf "$DEMO_DSH_HOME"
```

删除前确认 `DEMO_DSH_HOME` 是你用 `mktemp -d` 建的 `/tmp/dsh-check-pack-demo-*` 临时目录；不要对真实 `$DSH_HOME` 执行这一步。
