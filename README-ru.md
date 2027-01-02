# dsh-check-pack

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

Установите все 53 проверяющих соответствие плагина PerryLink одной командой — один слой bundle добавляет 53 строки Cordis с точно зафиксированными версиями, либо устанавливайте выборочно по 10 отраслевым доменам.

![Карточка установленного dsh-check-pack в DSH Web UI](docs/assets/dsh-check-pack-plugins-card-2026-12-13.png)


### Первая команда после установки

> Используй dsh-check-pack для быстрой проверки текущей рабочей области и выведи структурированную сводку.

## Описание

`dsh-check-pack` — единая точка входа для набора проверяющих документов Китая (внешняя торговля, таможня, тендеры, HSE, медицина, право, госсектор, производство) в DeepSeek Harness (ранее `@perrylink/dsh-checkers`). Сам пакет не содержит кода проверок и лишь подключает через `cordis.patch.yml` 53 закреплённых в `checkers.json` плагина; каждый участник сохраняет собственное имя npm, набор правил, версию и настройки.

> **Важно об установке и удалении**: сам пакет регистрирует **0 диалоговых инструментов** (чистая точка входа); удаление `dsh-check-pack` не очищает ваши вручную настроенные или отдельно установленные плагины. Если нужен только один домен, используйте скрипты выборочной установки ниже, чтобы не раздувать список инструментов в сессии. Перед публикацией можно запустить `node verify.mjs --check-registry` для проверки доступности всех 53 закреплённых пакетов в целевом npm registry.

## Быстрый старт

### 1. Полная установка (53 проверяющих)

```bash
dsh plugin --profile <name> add dsh-check-pack
```

### 2. Выборочная установка по домену (рекомендуется для профильных команд)

Чтобы сократить число инструментов в сессии, используйте установщик по доменам (10 доменов из `packs/packs.json`):

```bash
./install-pack.sh --list
./install-pack.sh --pack legal --profile web
```

Windows PowerShell:

```powershell
.\install-pack.ps1 --list
.\install-pack.ps1 --pack tender
```

## Установка по доменам

| Домен | Название | Состав проверяющих | Кол-во |
|---|---|---|---|
| `legal` | Право и комплаенс | `dsh-contract-stance`, `dsh-evidence-check`, `dsh-export-ctl-check`, `dsh-lawcite-adapter`, `dsh-pleading-draft` | 5 |
| `finance` | Финансы и торговля | `dsh-customs-doc-check`, `dsh-demurrage-ledger`, `dsh-forecast-penalty`, `dsh-hs-classify`, `dsh-lc-doc-check`, `dsh-origin-rvc-check`, `dsh-railway-window`, `dsh-warranty-calc` | 8 |
| `tender` | Тендеры и закупки | `dsh-bid-ca-precheck`, `dsh-bid-qual-check`, `dsh-protest-deadline`, `dsh-tender-extract`, `dsh-tender-matrix` | 5 |
| `research` | Наука и обучение | `dsh-essay-rubric-check`, `dsh-learning-gap-check`, `dsh-nsfc-form-check`, `dsh-paper-doc-adapter`, `dsh-review-reply-check` | 5 |
| `gongwen` | Госдокументы | `dsh-archive-check`, `dsh-gongwen-flow-check`, `dsh-gongwen-word-check`, `dsh-permit-report-check`, `dsh-policy-brief-draft` | 5 |
| `hse` | Безопасность и ЧС (HSE) | `dsh-aqua-input-check`, `dsh-drill-script-check`, `dsh-emergency-plan`, `dsh-hazchem-check`, `dsh-hidden-risk-map`, `dsh-power-loss-split`, `dsh-power-ticket-check`, `dsh-safety-brief-check` | 8 |
| `construction` | Строительство | `dsh-eia-guide-check`, `dsh-guard-plan-qc`, `dsh-hazplan-check`, `dsh-site-log-check`, `dsh-soilwater-check` | 5 |
| `quality` | Качество и производство | `dsh-fmea-table-check`, `dsh-ota-review-check`, `dsh-pipeline-check`, `dsh-ppap-check`, `dsh-repair-order-qc`, `dsh-spc-gbt-adapter` | 6 |
| `medical` | Медицинские карты | `dsh-icd-rule-check`, `dsh-medrec-qc`, `dsh-nurse-record-check` | 3 |
| `governance` | Управление и регламенты | `dsh-rulefile-check`, `dsh-soe-decision-check`, `dsh-sop-sync-check` | 3 |

### 3. Проверка установки

```bash
# macOS / Linux
dsh --profile <name> --dump-config | grep -A1 'id: dsh-aqua-input-check'
# Windows PowerShell
dsh --profile <name> --dump-config | Select-String 'id: dsh-aqua-input-check' -Context 0,1
node verify.mjs
```


### Установка из каталога DSH Desktop

Все плагины PerryLink доступны во встроенном каталоге DSH Desktop: **Каталог → Источники → Добавить источник → Вставить** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ Выбрать**. Установка по-прежнему проходит проверку подлинности npm в каталоге и требует вашего подтверждения.

## Основные возможности

- **53 проверяющих одной командой**: один слой `insert` в `cordis.patch.yml` записывает все 53 строки Cordis без ручной установки по одному пакету.
- **Тройная фиксация версий**: зависимости `package.json`, строки `cordis.patch.yml` и таблица `checkers.json` строго закреплены и сверяются командой `node verify.mjs`.
- **Выборочная установка по 10 доменам**: `install-pack.sh` / `install-pack.ps1` и `packs/packs.json` позволяют устанавливать отдельно `legal`, `finance`, `tender`, `research`, `gongwen`, `hse`, `construction`, `quality`, `medical` или `governance`.
- **Невмешательство**: не изменяет правила и формат отчётов ни одного из входящих проверяющих.

## Принцип работы

При установке `dsh-check-pack` хост DSH разрешает 53 закреплённые зависимости из `package.json` и применяет `cordis.patch.yml`, разворачивая 53 строки конфигурации по умолчанию в выбранном профиле; при использовании доменных скриптов для каждого участника из `packs/packs.json` вызывается `dsh plugin add`.

![Схема архитектуры и проверки dsh-check-pack](docs/assets/dsh-check-pack-flow-v5-light.svg)

## Команды, инструменты и интерфейсы

Сам пакет не регистрирует диалоговых инструментов или CLI-подкоманд и включает следующие скрипты:

| Скрипт / Манифест | Назначение |
|---|---|
| `install-pack.sh` / `install-pack.ps1` | Вывод 10 доменов или установка выбранного домена через `--pack <domain>` |
| `verify.mjs` | Проверка точного совпадения 53 записей и версий в `package.json`, `cordis.patch.yml` и `checkers.json` |
| `scripts/check-domain-packs.mjs` | Проверка 10 доменов `packs/packs.json` на отсутствие дубликатов (3–8 в каждом) и принадлежность к набору из 53 участников |

Полное соответствие 10 доменов см. в [docs/configuration.md](docs/configuration.md).

## Конфигурация

`dsh-check-pack` не регистрирует собственный Schemastery `Config`; все 53 строки в `cordis.patch.yml` используют настройки по умолчанию соответствующих плагинов. Чтобы переопределить `rulesFile`, `disabledRules`, `onlyRules` или `timeoutMs` для конкретного проверяющего, задайте параметры по его `id` согласно `docs/configuration.md` нужного репозитория. Подробности полей манифеста и доменных пакетов — в [docs/configuration.md](docs/configuration.md).

## Границы безопасности, права и известные ограничения

- **Без runtime-кода и сети**: пакет содержит только статические манифесты и скрипты установки; во время работы не выполняет сетевых запросов и не читает деловые документы.
- **Фиксация версий без автодрейфа**: новые версии отдельных проверяющих не подтягиваются автоматически; дождитесь нового релиза набора или обновите нужный пакет отдельно.
- **Размер списка инструментов**: полная установка 53 проверяющих добавляет много инструментов в сессию; для одного профиля задач используйте доменную установку.
- **Только текстовые расхождения**: каждый проверяющий указывает только на буквальные несоответствия внутри документов и не даёт юридических, медицинских или таможенных заключений.

## Совместимость

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` · Node.js `>=24.9.0 <25 || >=26.13.1` · Включает 53 зависимости проверяющих с точно закреплёнными версиями
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> Суммарные загрузки npm: **3,049** (с 2026-11-02 по 2026-12-21, [проверка официального API](https://api.npmjs.org/downloads/point/2026-11-02:2026-12-21/dsh-check-pack); официальный подсчёт npm, включая CI/зеркала/ботов)
<!-- /automd:npm-downloads -->

## Расширенное использование

- При поддержке локального зеркала проверяющих в рабочей области запустите `node build.mjs` для пересборки зависимостей, патча и `checkers.json` из `../../checkers`.
- В `perrylink-dsh-kit` этот пакет подключается явно (`--include-checkers` или отдельная установка), чтобы сохранять базовое окружение лёгким.
- Удаление набора: `dsh plugin --profile <name> remove dsh-check-pack` (установленные отдельно ранее участники удаляются отдельно).

## FAQ

**В: Ранее был установлен `@perrylink/dsh-checkers`, как перейти?**
О: `@perrylink/dsh-checkers` устарел и переименован в `dsh-check-pack`; удалите старый пакет и установите `dsh-check-pack`.

**В: Если нужны только проверяющие для тендеров или права, обязательно ставить все 53?**
О: Нет. Выполните `./install-pack.sh --pack tender` (или `legal`), чтобы установить только 5 плагинов нужного домена.

**В: Как отключить конкретное правило у одного проверяющего после установки?**
О: Переопределите `disabledRules` или `onlyRules` под `id` нужного проверяющего в активном профиле, не меняя сам `dsh-check-pack`.

## Экосистема и совместимость

- Объединяет все 53 отраслевых проверяющих PerryLink по 10 направлениям проверки документов на китайском языке.
- Полный каталог из 99 плагинов PerryLink (включая замороженные/выведенные) см. в [docs/family.md](docs/family.md).

## Разработка и лицензия

```bash
node verify.mjs
node scripts/check-domain-packs.mjs
```

Распространяется по лицензии [Apache-2.0](LICENSE).

<!-- automd:footer -->
