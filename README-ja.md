# dsh-check-pack

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

PerryLink のコンプライアンスチェッカー 53 種を 1 コマンドで一括導入——単一 bundle パッチでバージョン固定済みの 53 行の Cordis 設定を展開でき、10 業務ドメインごとの選択導入にも対応します。

![DSH Web UI 上の dsh-check-pack 導入済みカード](docs/assets/dsh-check-pack-plugins-card-2026-12-13.png)


### 導入後にまず試す一言

> dsh-check-pack を使って現在のワークスペースを簡易チェックし、構造化サマリーを出力して。

## 概要

`dsh-check-pack` は中国向け業務文書チェック（貿易・通関・入札・HSE・医療・法務・公文書・製造）のための DeepSeek Harness（DSH）スイート入口です（旧名 `@perrylink/dsh-checkers`）。本パッケージ自体は検査ロジックを持たず、`cordis.patch.yml` 経由で `checkers.json` に厳密固定された 53 メンバーを一括マウントします。各メンバーは独自の npm 名・ルールパック・バージョン・設定境界を維持します。

> **導入・削除時の注意**：本パッケージ自体は**対話ツールを 0 個**登録します（純粋な導入入口）。`dsh-check-pack` を削除しても、手動カスタマイズ済みまたは個別導入したメンバー設定は自動消去されません。特定ドメインのみ必要な場合は、セッション内のツール数を抑えるため下記のドメイン別スクリプトを推奨します。公開前に `node verify.mjs --check-registry` を実行すると、53 個の固定パッケージが対象 npm レジストリに到達可能か事前検証できます。

## クイックスタート

### 1. 一括導入（全 53 チェッカー）

```bash
dsh plugin --profile <name> add dsh-check-pack
```

### 2. 業務ドメイン別の選択導入（単一業種チーム向け推奨）

セッションのツール面を抑えたい場合は、同梱のドメイン別インストーラ（`packs/packs.json` で 10 ドメインを定義）を使用します：

```bash
./install-pack.sh --list
./install-pack.sh --pack legal --profile web
```

Windows PowerShell：

```powershell
.\install-pack.ps1 --list
.\install-pack.ps1 --pack tender
```

## ドメイン別導入一覧

| ドメイン | 名称 | メンバーチェッカー | 件数 |
|---|---|---|---|
| `legal` | 法務コンプライアンス | `dsh-contract-stance`、`dsh-evidence-check`、`dsh-export-ctl-check`、`dsh-lawcite-adapter`、`dsh-pleading-draft` | 5 |
| `finance` | 財務・貿易 | `dsh-customs-doc-check`、`dsh-demurrage-ledger`、`dsh-forecast-penalty`、`dsh-hs-classify`、`dsh-lc-doc-check`、`dsh-origin-rvc-check`、`dsh-railway-window`、`dsh-warranty-calc` | 8 |
| `tender` | 入札・調達 | `dsh-bid-ca-precheck`、`dsh-bid-qual-check`、`dsh-protest-deadline`、`dsh-tender-extract`、`dsh-tender-matrix` | 5 |
| `research` | 研究・教育 | `dsh-essay-rubric-check`、`dsh-learning-gap-check`、`dsh-nsfc-form-check`、`dsh-paper-doc-adapter`、`dsh-review-reply-check` | 5 |
| `gongwen` | 公文書・行政 | `dsh-archive-check`、`dsh-gongwen-flow-check`、`dsh-gongwen-word-check`、`dsh-permit-report-check`、`dsh-policy-brief-draft` | 5 |
| `hse` | 安全・防災（HSE） | `dsh-aqua-input-check`、`dsh-drill-script-check`、`dsh-emergency-plan`、`dsh-hazchem-check`、`dsh-hidden-risk-map`、`dsh-power-loss-split`、`dsh-power-ticket-check`、`dsh-safety-brief-check` | 8 |
| `construction` | 建設・工事 | `dsh-eia-guide-check`、`dsh-guard-plan-qc`、`dsh-hazplan-check`、`dsh-site-log-check`、`dsh-soilwater-check` | 5 |
| `quality` | 品質・製造 | `dsh-fmea-table-check`、`dsh-ota-review-check`、`dsh-pipeline-check`、`dsh-ppap-check`、`dsh-repair-order-qc`、`dsh-spc-gbt-adapter` | 6 |
| `medical` | 医療・カルテ | `dsh-icd-rule-check`、`dsh-medrec-qc`、`dsh-nurse-record-check` | 3 |
| `governance` | ガバナンス・規程 | `dsh-rulefile-check`、`dsh-soe-decision-check`、`dsh-sop-sync-check` | 3 |

### 3. 反映確認

```bash
# macOS / Linux
dsh --profile <name> --dump-config | grep -A1 'id: dsh-aqua-input-check'
# Windows PowerShell
dsh --profile <name> --dump-config | Select-String 'id: dsh-aqua-input-check' -Context 0,1
node verify.mjs
```


### DSH Desktop マーケットプレイスから導入

すべての PerryLink プラグインは DSH Desktop 内蔵マーケットプレイスから閲覧できます：**マーケット → ソース → ソースを追加 → 貼り付け** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ 選択**。インストール時は引き続きマーケットの npm 本人確認とユーザー承認が必要です。

## 主な機能

- **1 コマンドで 53 チェッカーを一括導入**：`cordis.patch.yml` の単一 `insert` 層で 53 行の Cordis 設定を書き込み、個別導入の手間を省きます。
- **3 箇所の厳密バージョン固定**：`package.json` 依存・`cordis.patch.yml` 挿入行・`checkers.json` 一覧を厳密一致させ、`node verify.mjs` で強制検証します。
- **10 業務ドメインのオンデマンド導入**：`install-pack.sh` / `install-pack.ps1` と `packs/packs.json` により 10 ドメインを個別に導入可能。
- **非侵襲な入口設計**：メンバーチェッカーのルールやレポート出力仕様を一切改変しません。

## 動作の仕組み

`dsh-check-pack` を導入すると、DSH が `package.json` の 53 固定依存を解決し、`cordis.patch.yml` パッチを適用して対象プロファイルへ 53 行のデフォルト設定を展開します。ドメイン別スクリプトでは `packs/packs.json` に沿って `dsh plugin add` を順次実行します。

![dsh-check-pack のアーキテクチャと検証フロー図](docs/assets/dsh-check-pack-flow-v5-light.svg)

## コマンド・ツール・インターフェース

本パッケージ自体は対話ツールや CLI サブコマンドを登録せず、以下の導入・検証スクリプトを提供します：

| スクリプト／マニフェスト | 役割 |
|---|---|
| `install-pack.sh` / `install-pack.ps1` | 10 ドメイン一覧表示、または `--pack <domain>` によるドメイン別導入 |
| `verify.mjs` | `package.json`・`cordis.patch.yml`・`checkers.json` 間の 53 件数とバージョン完全一致を検証 |
| `scripts/check-domain-packs.mjs` | `packs/packs.json` の 10 ドメインに重複がなく（各 3〜8 件）、全 53 メンバー集合に収まることを検証 |

10 ドメインの全メンバー対応表は [docs/configuration.md](docs/configuration.md) を参照してください。

## 設定

`dsh-check-pack` 自体は Schemastery `Config` を宣言せず、`cordis.patch.yml` の 53 行は各メンバーのデフォルト設定を使用します。個別チェッカーの `rulesFile`・`disabledRules`・`onlyRules`・`timeoutMs` を変更したい場合は、該当リポジトリの `docs/configuration.md` を参照しメンバー `id` ごとに上書きしてください。マニフェスト項目とドメイン一覧の詳細は [docs/configuration.md](docs/configuration.md) を参照してください。

## セキュリティ境界・権限・既知の制限

- **ランタイム検査コードゼロ・通信ゼロ**：静的マニフェストと導入スクリプトのみを含み、実行時に外部通信や業務文書読取を行いません。
- **固定バージョンの自動ドリフトなし**：個別チェッカーの新版が出ても自動更新されません。スイート再固定リリースを待つか、対象メンバーを個別更新してください。
- **ツール面サイズへの注意**：全 53 種の一括導入はセッション内ツール数が増えるため、単一業務用途ではドメイン別導入を推奨します。
- **差分提示のみ**：各メンバーチェッカーは文書内の字面差分のみを列挙し、法務・医療・通関の確定判断は行いません。

## 互換性

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` · Node.js `>=24.9.0 <25 || >=26.13.1` · 厳密バージョン固定済みの 53 チェッカー依存を同梱
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm 累計ダウンロード数：**3,049**（2026-11-02〜2026-12-21、[公式 API 検証](https://api.npmjs.org/downloads/point/2026-11-02:2026-12-21/dsh-check-pack)；CI・ミラー・クローラを含む npm 公式集計）
<!-- /automd:npm-downloads -->

## 応用と発展

- ワークスペースにローカルのチェッカーミラーを保守している場合、`node build.mjs` で `../../checkers` から依存・パッチ・`checkers.json` を再生成できます。
- `perrylink-dsh-kit` では軽量な既定環境を保つため明示的 opt-in（`--include-checkers` または個別導入）扱いとなっています。
- スイート削除は `dsh plugin --profile <name> remove dsh-check-pack`（事前に個別導入したメンバーは別途削除が必要）。

## FAQ

**Q：以前 `@perrylink/dsh-checkers` を入れていましたが、どう移行しますか？**
A：`@perrylink/dsh-checkers` は非推奨となり `dsh-check-pack` へ改名されました。旧パッケージを削除し、新パッケージ名で再導入してください。

**Q：入札や法務のチェッカー数個だけ使いたい場合も 53 個全部入れる必要がありますか？**
A：不要です。`./install-pack.sh --pack tender`（または `legal`）で該当ドメインの 5 メンバーのみ導入できます。

**Q：導入後に特定チェッカーの 1 ルールだけ無効化するには？**
A：アクティブなプロファイル設定で該当チェッカーの `id` 配下に `disabledRules` または `onlyRules` を上書きするだけで、`dsh-check-pack` 本体の変更は不要です。

## エコシステムと相互運用

- 10 大中国語コンプライアンス・専門文書レビュー領域をカバーする全 53 種の PerryLink ドメインチェッカーを集約。
- 凍結・退役分を含む全 99 種の PerryLink プラグイン一覧は [docs/family.md](docs/family.md) を参照してください。

## 開発とライセンス

```bash
node verify.mjs
node scripts/check-domain-packs.mjs
```

[Apache-2.0](LICENSE) ライセンスで公開されています。

<!-- automd:footer -->
