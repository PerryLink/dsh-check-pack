# dsh-check-pack

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

一條命令裝齊 53 個 PerryLink 合規核查器——透過單層 bundle 補丁一次性插入 53 行精確鎖定版本的 Cordis 設定，也支援按 10 個業務域按需分域安裝。

![dsh-check-pack 在 DSH Web UI 中的已安裝卡片](docs/assets/dsh-check-pack-plugins-card-2026-12-13.png)


### 裝完後第一句試試

> 使用 dsh-check-pack 對目前工作區執行一次快速檢查並輸出結構化摘要。

## 簡介

`dsh-check-pack` 是面向中國領域文件核對（外貿、報關、招投標、HSE、醫療、法律、公文、製造）的 DeepSeek Harness（DSH）合規核查器套件入口（前身為已棄用的 `@perrylink/dsh-checkers`）。本套件自身不包含核查程式碼，僅透過 `cordis.patch.yml` 一次性掛載 `checkers.json` 中精確鎖定的 53 個成員外掛；每個成員仍保留獨立的 npm 套件名、規則包、版本與設定邊界。

> **安裝與解除安裝須知**：本套件自身註冊 **0 個對話工具**（純安裝入口）；解除安裝 `dsh-check-pack` 時不會自動清空你手工自訂或獨立保留的成員設定。若只關注單一業務域，強烈建議改用下方分域腳本按需安裝，以控制工作階段工具面體積。發布前可執行 `node verify.mjs --check-registry` 預檢 53 個鎖版套件在目標 npm registry 上是否全部可達。

## 快速上手

### 1. 全量安裝（53 個核查器）

```bash
dsh plugin --profile <name> add dsh-check-pack
```

### 2. 按業務域按需安裝（推薦單一行業團隊使用）

如需控制工作階段工具面開銷，可使用隨套件附帶的分域安裝器（依據 `packs/packs.json` 覆蓋 10 個域）：

```bash
./install-pack.sh --list
./install-pack.sh --pack legal --profile web
```

Windows PowerShell：

```powershell
.\install-pack.ps1 --list
.\install-pack.ps1 --pack tender
```

## 按域安裝

| 領域 | 名稱 | 成員核查器 | 數量 |
|---|---|---|---|
| `legal` | 法律合規 | `dsh-contract-stance`、`dsh-evidence-check`、`dsh-export-ctl-check`、`dsh-lawcite-adapter`、`dsh-pleading-draft` | 5 |
| `finance` | 財務與貿易 | `dsh-customs-doc-check`、`dsh-demurrage-ledger`、`dsh-forecast-penalty`、`dsh-hs-classify`、`dsh-lc-doc-check`、`dsh-origin-rvc-check`、`dsh-railway-window`、`dsh-warranty-calc` | 8 |
| `tender` | 招投標 | `dsh-bid-ca-precheck`、`dsh-bid-qual-check`、`dsh-protest-deadline`、`dsh-tender-extract`、`dsh-tender-matrix` | 5 |
| `research` | 科研與教研 | `dsh-essay-rubric-check`、`dsh-learning-gap-check`、`dsh-nsfc-form-check`、`dsh-paper-doc-adapter`、`dsh-review-reply-check` | 5 |
| `gongwen` | 公文與政務 | `dsh-archive-check`、`dsh-gongwen-flow-check`、`dsh-gongwen-word-check`、`dsh-permit-report-check`、`dsh-policy-brief-draft` | 5 |
| `hse` | 安全與應急 | `dsh-aqua-input-check`、`dsh-drill-script-check`、`dsh-emergency-plan`、`dsh-hazchem-check`、`dsh-hidden-risk-map`、`dsh-power-loss-split`、`dsh-power-ticket-check`、`dsh-safety-brief-check` | 8 |
| `construction` | 工程建設 | `dsh-eia-guide-check`、`dsh-guard-plan-qc`、`dsh-hazplan-check`、`dsh-site-log-check`、`dsh-soilwater-check` | 5 |
| `quality` | 品質與製造 | `dsh-fmea-table-check`、`dsh-ota-review-check`、`dsh-pipeline-check`、`dsh-ppap-check`、`dsh-repair-order-qc`、`dsh-spc-gbt-adapter` | 6 |
| `medical` | 醫療病案 | `dsh-icd-rule-check`、`dsh-medrec-qc`、`dsh-nurse-record-check` | 3 |
| `governance` | 治理與規程 | `dsh-rulefile-check`、`dsh-soe-decision-check`、`dsh-sop-sync-check` | 3 |

### 3. 驗證生效

```bash
# macOS / Linux
dsh --profile <name> --dump-config | grep -A1 'id: dsh-aqua-input-check'
# Windows PowerShell
dsh --profile <name> --dump-config | Select-String 'id: dsh-aqua-input-check' -Context 0,1
node verify.mjs
```


### 從 DSH Desktop 市場安裝

所有 PerryLink 外掛均可在 DSH Desktop 內建市場中瀏覽：**市場 → 來源 → 新增來源 → 貼上** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ 選取**。安裝仍須通過市場的 npm 身分校驗與你的確認。

## 核心能力

- **一條命令裝齊 53 個核查器**：透過 `cordis.patch.yml` 一層 `insert` 寫入 53 行 Cordis 設定，免去逐套件安裝與維護的繁瑣。
- **三方精確版本鎖定**：`package.json` 相依、`cordis.patch.yml` 插入行與 `checkers.json` 成員表全部精確鎖版，並由 `node verify.mjs` 門禁強制核對一致性。
- **10 個業務域按需分域**：透過 `install-pack.sh` / `install-pack.ps1` 與 `packs/packs.json` 支援 `legal`、`finance`、`tender`、`research`、`gongwen`、`hse`、`construction`、`quality`、`medical`、`governance` 十個領域獨立安裝。
- **純入口零侵入**：`dsh.capabilities` 僅為套件入口所需，不改變任何成員核查器的規則與報告行為。

## 工作原理

安裝 `dsh-check-pack` 後，DSH 會解析 `package.json` 鎖定的 53 個成員相依並套用 `cordis.patch.yml` 補丁，將 53 行預設設定一次性展開到目標 profile 中；若使用分域腳本，則按 `packs/packs.json` 逐一呼叫 `dsh plugin add` 安裝對應領域子集。

![dsh-check-pack 架構與校驗流程圖](docs/assets/dsh-check-pack-flow-v5-light.svg)

## 命令、工具與介面

本套件自身不註冊對話工具或 CLI 子命令，隨套件提供以下安裝與校驗腳本：

| 腳本 / 清單 | 作用 |
|---|---|
| `install-pack.sh` / `install-pack.ps1` | 列出 10 個業務域或按 `--pack <domain>` 執行分域 bundle 安裝 |
| `verify.mjs` | 校驗 `package.json`、`cordis.patch.yml` 與 `checkers.json` 的 53 項計數與版本完全一致 |
| `scripts/check-domain-packs.mjs` | 校驗 `packs/packs.json` 10 個分域無重複、每域 3–8 個且均來自 53 成員全集 |

10 個業務域的完整成員對應見 [docs/configuration.md](docs/configuration.md)。

## 設定

`dsh-check-pack` 本身不註冊 Schemastery `Config` 設定項；53 行 `cordis.patch.yml` 插入行均採用各成員外掛的預設設定。如需自訂某個核查器的 `rulesFile`、`disabledRules`、`onlyRules` 或 `timeoutMs`，請按成員 `id` 在對應核查器倉庫的 `docs/configuration.md` 中查閱並覆寫。Manifest 欄位與分域清單詳見 [docs/configuration.md](docs/configuration.md)。

## 安全邊界、權限與已知限制

- **零執行期程式碼與零聯網**：本套件僅含靜態清單與安裝腳本，執行期不發起網路請求、不讀取業務文件。
- **鎖定版本不自動漂移**：上游核查器發布新版本後，不會自動進入已安裝的 `dsh-check-pack`，需等待套件重新鎖定發布或單獨升級目標成員套件。
- **上下文工具面提示**：全量安裝 53 個核查器會向工作階段註冊較多工具；如僅關注單一業務域，建議優先採用分域安裝腳本。
- **僅作差異提示**：各成員核查器均只列材料內部字面差異，不作法律、醫療或海關定性結論。

## 相容性

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` · Node.js `>=24.9.0 <25 || >=26.13.1` · 含 53 個精確鎖定版本的核查器相依
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm 累計下載量：**3,049**（2026-11-02 至 2026-12-21，[官方 API 核驗](https://api.npmjs.org/downloads/point/2026-11-02:2026-12-21/dsh-check-pack)；npm 官方口徑，含 CI/鏡像/爬蟲）
<!-- /automd:npm-downloads -->

## 擴充與進階

- 如在工作區維護本機核查器鏡像，可執行 `node build.mjs` 從 `../../checkers` 重新產生相依、補丁與 `checkers.json` 清單。
- 本套件在 `perrylink-dsh-kit` 中為顯式 opt-in 選項（需 `--include-checkers` 或單獨安裝），便於保持輕量級預設環境。
- 解除安裝套件執行 `dsh plugin --profile <name> remove dsh-check-pack`（此前單獨安裝過的成員外掛需另行移除）。

## FAQ

**Q：之前裝過 `@perrylink/dsh-checkers`，如何遷移？**
A：`@perrylink/dsh-checkers` 已棄用並更名為 `dsh-check-pack`，直接移除舊套件後按新套件名安裝即可。

**Q：如果只想用招投標或法律相關的幾個核查器，必須裝齊 53 個嗎？**
A：不必。執行 `./install-pack.sh --pack tender`（或 `legal`）即可只安裝對應領域的 5 個成員外掛。

**Q：安裝後如何單獨停用某一個核查器裡的某條規則？**
A：在目前 profile 設定中按該核查器的 `id` 覆寫 `disabledRules` 或 `onlyRules` 即可，無需改動 `dsh-check-pack` 本身。

## 生態與互操作

- 直接匯聚全部 53 個 PerryLink 領域核查器，覆蓋 10 大中文合規與專業文件審查場景。
- 瀏覽全部 99 個 PerryLink 外掛（含凍結/退役狀態）請見 [docs/family.md](docs/family.md)。

## 開發與授權

```bash
node verify.mjs
node scripts/check-domain-packs.mjs
```

本倉庫採用 [Apache-2.0](LICENSE) 授權開源。

<!-- automd:footer -->
