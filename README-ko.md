# dsh-check-pack

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

명령 한 번으로 PerryLink 컴플라이언스 체커 53종을 일괄 설치합니다 — 단일 bundle 패치로 정확히 버전 고정된 Cordis 설정 53행을 한 번에 삽입하며, 10개 업무 도메인별 선택 설치도 지원합니다.

![DSH Web UI에 설치된 dsh-check-pack 카드](docs/assets/dsh-check-pack-plugins-card-2026-12-13.png)

### 설치 후 첫 문장 예시

> 먼저 `./install-pack.sh --list`(Windows는 `.\install-pack.ps1 --list`)로 10개 도메인 팩을 확인한 뒤, 필요한 도메인의 체커를 설치해 현재 작업 대상 문서를 점검해 주세요.

## 개요

`dsh-check-pack`(구 `@perrylink/dsh-checkers`)은 중국 업무 문서 점검(무역, 통관, 입찰, HSE, 의료, 법률, 공문서, 제조)을 위한 DeepSeek Harness(DSH) 컴플라이언스 체커 스위트 진입점입니다. 이 패키지 자체에는 검사 코드가 포함되지 않으며, `cordis.patch.yml`을 통해 `checkers.json`에 정확히 버전 고정된 53개 멤버 플러그인을 한 번에 마운트합니다. 각 멤버는 독립된 npm 패키지명, 규칙 팩, 버전 및 설정 경계를 유지합니다.

> **설치 및 제거 안내**: 이 패키지 자체는 **대화 도구를 0개** 등록합니다(순수 설치 진입점). `dsh-check-pack`을 제거해도 수동으로 커스터마이즈하거나 개별 설치한 멤버 설정은 자동 삭제되지 않습니다. 단일 도메인만 필요하다면 세션 도구 수를 줄이기 위해 아래 도메인별 설치 스크립트 사용을 권장합니다. 배포 전 `node verify.mjs --check-registry`로 고정된 53개 패키지가 대상 npm 레지스트리에 모두 도달 가능한지 사전 점검할 수 있습니다.

## 빠른 시작

### 1. 전체 설치(53개 체커)

```bash
dsh plugin --profile <name> add dsh-check-pack
```

### 2. 업무 도메인별 선택 설치(단일 업종 팀 권장)

세션 도구 표면적을 줄이려면 내장 도메인 설치기(`packs/packs.json` 기준 10개 도메인)를 사용합니다:

```bash
./install-pack.sh --list
./install-pack.sh --pack legal --profile web
```

Windows PowerShell:

```powershell
.\install-pack.ps1 --list
.\install-pack.ps1 --pack tender
```

## 도메인별 설치

| 도메인 | 이름 | 포함 체커 | 개수 |
|---|---|---|---|
| `legal` | 법률 컴플라이언스 | `dsh-contract-stance`, `dsh-evidence-check`, `dsh-export-ctl-check`, `dsh-lawcite-adapter`, `dsh-pleading-draft` | 5 |
| `finance` | 재무·무역 | `dsh-customs-doc-check`, `dsh-demurrage-ledger`, `dsh-forecast-penalty`, `dsh-hs-classify`, `dsh-lc-doc-check`, `dsh-origin-rvc-check`, `dsh-railway-window`, `dsh-warranty-calc` | 8 |
| `tender` | 입찰·조달 | `dsh-bid-ca-precheck`, `dsh-bid-qual-check`, `dsh-protest-deadline`, `dsh-tender-extract`, `dsh-tender-matrix` | 5 |
| `research` | 연구·교육 | `dsh-essay-rubric-check`, `dsh-learning-gap-check`, `dsh-nsfc-form-check`, `dsh-paper-doc-adapter`, `dsh-review-reply-check` | 5 |
| `gongwen` | 공문서·행정 | `dsh-archive-check`, `dsh-gongwen-flow-check`, `dsh-gongwen-word-check`, `dsh-permit-report-check`, `dsh-policy-brief-draft` | 5 |
| `hse` | 안전·비상(HSE) | `dsh-aqua-input-check`, `dsh-drill-script-check`, `dsh-emergency-plan`, `dsh-hazchem-check`, `dsh-hidden-risk-map`, `dsh-power-loss-split`, `dsh-power-ticket-check`, `dsh-safety-brief-check` | 8 |
| `construction` | 건설·공사 | `dsh-eia-guide-check`, `dsh-guard-plan-qc`, `dsh-hazplan-check`, `dsh-site-log-check`, `dsh-soilwater-check` | 5 |
| `quality` | 품질·제조 | `dsh-fmea-table-check`, `dsh-ota-review-check`, `dsh-pipeline-check`, `dsh-ppap-check`, `dsh-repair-order-qc`, `dsh-spc-gbt-adapter` | 6 |
| `medical` | 의료 기록 | `dsh-icd-rule-check`, `dsh-medrec-qc`, `dsh-nurse-record-check` | 3 |
| `governance` | 거버넌스·규정 | `dsh-rulefile-check`, `dsh-soe-decision-check`, `dsh-sop-sync-check` | 3 |

### 3. 적용 확인

```bash
# macOS / Linux
dsh --profile <name> --dump-config | grep -A1 'id: dsh-aqua-input-check'
# Windows PowerShell
dsh --profile <name> --dump-config | Select-String 'id: dsh-aqua-input-check' -Context 0,1
node verify.mjs
```

## 핵심 기능

- **한 줄 명령으로 53개 체커 설치**: `cordis.patch.yml` 단일 패치로 53개 Cordis 설정 행을 한 번에 추가합니다.
- **3자 정확 버전 고정**: `package.json` 의존성, `cordis.patch.yml` 삽입 행, `checkers.json` 목록이 동일한 정확 버전을 유지하며 `node verify.mjs`로 일관성을 강제 검증합니다.
- **10개 도메인 팩 선택 설치**: `install-pack.sh` / `install-pack.ps1` 및 `packs/packs.json`으로 10개 도메인 중 필요한 영역만 설치할 수 있습니다.
- **무침투 순수 진입점**: 자체 도구·명령·HTTP 라우트를 등록하지 않고 각 멤버 체커의 규칙과 보고 동작을 그대로 보존합니다.

## 작동 방식

`dsh-check-pack`을 설치하면 DSH가 `package.json`에 고정된 53개 멤버 의존성을 해석하고 `cordis.patch.yml`을 적용해 대상 프로필에 기본 Cordis 행 53개를 전개합니다. 도메인 스크립트를 쓰면 `packs/packs.json`을 순회하며 선택된 도메인 멤버만 `dsh plugin add`로 설치합니다.

![dsh-check-pack 아키텍처 및 검증 흐름도](docs/assets/dsh-check-pack-flow-v5-light.svg)

## 명령, 도구 및 UI

이 번들은 자체 대화 도구나 CLI 하위 명령을 등록하지 않으며 다음 보조 스크립트를 제공합니다:

| 스크립트 / 목록 | 용도 |
|---|---|
| `install-pack.sh` / `install-pack.ps1` | 10개 업무 도메인 조회 또는 `--pack <domain>` 분도메인 설치 |
| `verify.mjs` | `package.json`, `cordis.patch.yml`, `checkers.json`의 53개 항목 수와 버전 일치 검증 |
| `scripts/check-domain-packs.mjs` | `packs/packs.json` 10개 도메인 중복 없음 및 53개 전체 집합 소속 검증 |

10개 업무 도메인의 전체 멤버 매핑은 [docs/configuration.md](docs/configuration.md)를 참조하세요.

## 구성

`dsh-check-pack` 자체는 Schemastery `Config` 키를 등록하지 않으며 53개 `cordis.patch.yml` 행은 각 멤버의 기본 설정을 사용합니다. 특정 체커의 `rulesFile`, `disabledRules`, `onlyRules`, `timeoutMs`를 조정하려면 해당 체커의 `id`로 프로필 설정에서 덮어쓰세요. 자세한 내용은 [docs/configuration.md](docs/configuration.md)를 참조하세요.

## 보안 경계, 권한 및 알려진 제한

- **런타임 코드 및 네트워크 호출 없음**: 정적 매니페스트와 설치 스크립트만 포함하며 런타임에 네트워크 요청을 보내거나 업무 문서를 읽지 않습니다.
- **고정 버전 자동 드리프트 방지**: 개별 체커의 신규 릴리스는 스위트가 재고정·재배포되기 전까지 자동 반영되지 않습니다.
- **컨텍스트 도구 수 유의**: 53개 전체를 설치하면 세션에 다수의 도구가 등록되므로 단일 도메인 작업 시 `--pack <domain>` 사용을 권장합니다.
- **검토 보조 범위**: 각 멤버 체커는 문서의 문언적·구조적 차이만 제시하며 법률·의료·통관 최종 판단을 내리지 않습니다.

## 호환성

DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`（`0.4.1-alpha.1` PTC 기본 모드 정렬） · Node.js `^24.22.3 || >=26.13.1` · 53개 정확 버전 고정 의존성

## 확장 및 고급 사용

- 로컬 `../../checkers` 워크스페이스에서 `node build.mjs`로 의존성·패치·`checkers.json`을 재생성할 수 있습니다.
- `perrylink-dsh-kit`에서는 기본 환경을 가볍게 유지하기 위해 명시적 opt-in(`--include-checkers`)으로 제공됩니다.
- 스위트 제거: `dsh plugin --profile <name> remove dsh-check-pack`(별도 설치한 멤버는 개별 제거 필요).

## FAQ

**Q: 기존 `@perrylink/dsh-checkers`에서 어떻게 마이그레이션하나요?**
A: `@perrylink/dsh-checkers`는 지원 중단되어 `dsh-check-pack`으로 개명되었습니다. 구 패키지를 제거한 뒤 `dsh-check-pack`을 설치하세요.

**Q: 입찰이나 법률 관련 체커 몇 개만 필요한데 53개를 모두 설치해야 하나요?**
A: 아닙니다. `./install-pack.sh --pack tender`(또는 `legal`)로 해당 도메인의 5개 멤버만 설치할 수 있습니다.

**Q: 설치 후 특정 체커의 개별 규칙만 비활성화하려면 어떻게 하나요?**
A: 현재 프로필 설정에서 해당 체커 `id`의 `disabledRules` 또는 `onlyRules`를 덮어쓰면 됩니다.

## 생태계 및 상호운용성

- 10개 중국어 컴플라이언스 및 전문 문서 점검 도메인에 걸친 PerryLink 체커 53종을 하나로 묶습니다.
- 전체 PerryLink DSH 플러그인 목록은 [docs/family.md](docs/family.md)에서 확인하세요.

## 개발 및 라이선스

```bash
node verify.mjs
node scripts/check-domain-packs.mjs
```

본 저장소는 [Apache-2.0](LICENSE) 라이선스로 공개됩니다.
