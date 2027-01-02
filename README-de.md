# dsh-check-pack

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

Installiert alle 53 PerryLink-Compliance-Prüfer mit einem einzigen Befehl — eine Bundle-Schicht fügt 53 exakt gepinnte Cordis-Zeilen ein oder installiert gezielt nach 10 Fachdomänen.

![Installierte Karte von dsh-check-pack in der DSH Web UI](docs/assets/dsh-check-pack-plugins-card-2026-12-13.png)


### Erster Test nach der Installation

> Prüfe den aktuellen Arbeitsbereich kurz mit dsh-check-pack und gib eine strukturierte Zusammenfassung aus.

## Überblick

`dsh-check-pack` ist der Suite-Einstieg für DeepSeek-Harness-(DSH)-Dokumentprüfer im chinesischen Fachkontext (Außenhandel, Zoll, Ausschreibungen, HSE, Medizin, Recht, Behörden, Fertigung; ehemals `@perrylink/dsh-checkers`). Das Paket selbst enthält keinen Prüfcode, sondern bindet über `cordis.patch.yml` die 53 exakt gepinnten Mitglieds-Plugins aus `checkers.json` ein; jedes Mitglied behält eigenen npm-Namen, Regelwerk, Version und Konfigurationsgrenzen.

> **Hinweis zu Installation & Deinstallation**: Dieses Paket registriert **0 Chat-Tools** (reiner Installations-Einstieg); beim Entfernen von `dsh-check-pack` werden manuell angepasste oder separat installierte Mitglieder nicht automatisch gelöscht. Wenn Sie nur eine Domäne benötigen, nutzen Sie die Domänen-Skripte unten, um die Tool-Fläche klein zu halten. Vor der Veröffentlichung prüft `node verify.mjs --check-registry`, ob alle 53 gepinnten Pakete im Ziel-npm-Registry erreichbar sind.

## Schnellstart

### 1. Vollinstallation (53 Prüfer)

```bash
dsh plugin --profile <name> add dsh-check-pack
```

### 2. Domänenweise Installation (empfohlen für Fachteams)

Zur Begrenzung der Sitzungs-Toolfläche nutzen Sie den mitgelieferten Domänen-Installer (10 Domänen aus `packs/packs.json`):

```bash
./install-pack.sh --list
./install-pack.sh --pack legal --profile web
```

Windows PowerShell:

```powershell
.\install-pack.ps1 --list
.\install-pack.ps1 --pack tender
```

## Installation nach Domäne

| Domäne | Bezeichnung | Enthaltene Prüfer | Anzahl |
|---|---|---|---|
| `legal` | Recht & Compliance | `dsh-contract-stance`, `dsh-evidence-check`, `dsh-export-ctl-check`, `dsh-lawcite-adapter`, `dsh-pleading-draft` | 5 |
| `finance` | Finanzen & Handel | `dsh-customs-doc-check`, `dsh-demurrage-ledger`, `dsh-forecast-penalty`, `dsh-hs-classify`, `dsh-lc-doc-check`, `dsh-origin-rvc-check`, `dsh-railway-window`, `dsh-warranty-calc` | 8 |
| `tender` | Ausschreibungen | `dsh-bid-ca-precheck`, `dsh-bid-qual-check`, `dsh-protest-deadline`, `dsh-tender-extract`, `dsh-tender-matrix` | 5 |
| `research` | Forschung & Lehre | `dsh-essay-rubric-check`, `dsh-learning-gap-check`, `dsh-nsfc-form-check`, `dsh-paper-doc-adapter`, `dsh-review-reply-check` | 5 |
| `gongwen` | Behörden & Amtsschreiben | `dsh-archive-check`, `dsh-gongwen-flow-check`, `dsh-gongwen-word-check`, `dsh-permit-report-check`, `dsh-policy-brief-draft` | 5 |
| `hse` | Sicherheit & Notfall (HSE) | `dsh-aqua-input-check`, `dsh-drill-script-check`, `dsh-emergency-plan`, `dsh-hazchem-check`, `dsh-hidden-risk-map`, `dsh-power-loss-split`, `dsh-power-ticket-check`, `dsh-safety-brief-check` | 8 |
| `construction` | Bauwesen | `dsh-eia-guide-check`, `dsh-guard-plan-qc`, `dsh-hazplan-check`, `dsh-site-log-check`, `dsh-soilwater-check` | 5 |
| `quality` | Qualität & Fertigung | `dsh-fmea-table-check`, `dsh-ota-review-check`, `dsh-pipeline-check`, `dsh-ppap-check`, `dsh-repair-order-qc`, `dsh-spc-gbt-adapter` | 6 |
| `medical` | Medizinische Akten | `dsh-icd-rule-check`, `dsh-medrec-qc`, `dsh-nurse-record-check` | 3 |
| `governance` | Governance & Richtlinien | `dsh-rulefile-check`, `dsh-soe-decision-check`, `dsh-sop-sync-check` | 3 |

### 3. Wirksamkeit prüfen

```bash
# macOS / Linux
dsh --profile <name> --dump-config | grep -A1 'id: dsh-aqua-input-check'
# Windows PowerShell
dsh --profile <name> --dump-config | Select-String 'id: dsh-aqua-input-check' -Context 0,1
node verify.mjs
```


### Installation über den DSH-Desktop-Marktplatz

Alle PerryLink-Plugins lassen sich im integrierten Marktplatz von DSH Desktop durchsuchen: **Marktplatz → Quellen → Quelle hinzufügen → Einfügen** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ Auswählen**. Die Installation durchläuft weiterhin die npm-Identitätsprüfung des Marktplatzes und erfordert Ihre Bestätigung.

## Kernfunktionen

- **53 Prüfer mit einem Befehl**: eine einzige `insert`-Schicht in `cordis.patch.yml` trägt alle 53 Cordis-Zeilen ein.
- **Dreifache exakte Versionsfixierung**: `package.json`-Abhängigkeiten, `cordis.patch.yml`-Zeilen und `checkers.json` sind exakt gepinnt und werden durch `node verify.mjs` geprüft.
- **Bedarfsgerecht nach 10 Fachdomänen**: `install-pack.sh` / `install-pack.ps1` und `packs/packs.json` ermöglichen getrennte Installation für `legal`, `finance`, `tender`, `research`, `gongwen`, `hse`, `construction`, `quality`, `medical` und `governance`.
- **Nicht-invasiver Einstieg**: verändert weder Regelwerke noch Berichtsverhalten der einzelnen Mitgliedsprüfer.

## Funktionsweise

Nach der Installation von `dsh-check-pack` löst DSH die 53 gepinnten Abhängigkeiten aus `package.json` auf und wendet `cordis.patch.yml` an, um die 53 Standardzeilen im Zielprofil einzutragen; bei den Domänen-Skripten wird gemäß `packs/packs.json` einzeln `dsh plugin add` aufgerufen.

![Architektur- und Prüfdiagramm von dsh-check-pack](docs/assets/dsh-check-pack-flow-v5-light.svg)

## Befehle, Werkzeuge & Schnittstellen

Dieses Paket registriert keine eigenen Chat-Tools oder CLI-Unterbefehle, sondern liefert folgende Skripte mit:

| Skript / Manifest | Funktion |
|---|---|
| `install-pack.sh` / `install-pack.ps1` | Listet die 10 Domänen auf oder installiert eine Domäne per `--pack <domain>` |
| `verify.mjs` | Prüft 100 % Übereinstimmung der 53 Einträge und Versionen zwischen `package.json`, `cordis.patch.yml` und `checkers.json` |
| `scripts/check-domain-packs.mjs` | Prüft, dass die 10 Domänen in `packs/packs.json` duplikatfrei sind (je 3–8 Mitglieder) und aus der 53er-Gesamtmenge stammen |

Die vollständige Zuordnung der 10 Domänen findet sich in [docs/configuration.md](docs/configuration.md).

## Konfiguration

`dsh-check-pack` registriert kein eigenes Schemastery-`Config`; alle 53 Zeilen in `cordis.patch.yml` nutzen die Standardkonfiguration der jeweiligen Mitglieder. Um `rulesFile`, `disabledRules`, `onlyRules` oder `timeoutMs` eines einzelnen Prüfers anzupassen, überschreiben Sie dessen Abschnitt anhand seiner `id` gemäß dem `docs/configuration.md` des jeweiligen Repos. Manifest-Felder und Domänenpakete siehe [docs/configuration.md](docs/configuration.md).

## Sicherheitsgrenzen, Berechtigungen & bekannte Einschränkungen

- **Kein Prüf-Laufzeitcode, kein Netzwerk**: enthält nur statische Manifeste und Installationsskripte; keine Netzwerkanfragen und kein Lesen von Geschäftsdokumenten zur Laufzeit.
- **Keine automatische Versionsdrift**: neue Upstream-Versionen einzelner Prüfer fließen nicht automatisch ein; warten Sie auf ein neu gepinntes Suite-Release oder aktualisieren Sie das Mitglied gezielt.
- **Hinweis zur Tool-Fläche**: die Vollinstallation aller 53 Prüfer registriert viele Sitzungstools; bei Fokus auf eine Domäne empfiehlt sich der Domänen-Installer.
- **Nur Textabweichungen**: alle Mitgliedsprüfer melden ausschließlich interne wörtliche Abweichungen und treffen keine rechtlichen, medizinischen oder zollrechtlichen Bewertungen.

## Kompatibilität

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` · Node.js `>=24.9.0 <25 || >=26.13.1` · Enthält 53 exakt gepinnte Prüfer-Abhängigkeiten
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> Kumulierte npm-Downloads: **3,049** (2026-11-02 bis 2026-12-21, [offizielle API-Prüfung](https://api.npmjs.org/downloads/point/2026-11-02:2026-12-21/dsh-check-pack); offizielle npm-Zählung inkl. CI/Mirrors/Crawler)
<!-- /automd:npm-downloads -->

## Erweiterung & Vertiefung

- Bei lokalem Prüfer-Spiegel im Arbeitsbereich regeneriert `node build.mjs` Abhängigkeiten, Patch und `checkers.json` aus `../../checkers`.
- In `perrylink-dsh-kit` ist dieses Paket bewusst opt-in (`--include-checkers` oder separate Installation), um die Standardumgebung schlank zu halten.
- Deinstallation der Suite: `dsh plugin --profile <name> remove dsh-check-pack` (zuvor separat installierte Mitglieder müssen getrennt entfernt werden).

## FAQ

**F: Wie migriere ich von `@perrylink/dsh-checkers`?**
A: `@perrylink/dsh-checkers` ist veraltet und wurde in `dsh-check-pack` umbenannt; entfernen Sie das alte Paket und installieren Sie `dsh-check-pack`.

**F: Muss ich alle 53 Prüfer installieren, wenn ich nur Ausschreibungs- oder Rechtsprüfer brauche?**
A: Nein. Mit `./install-pack.sh --pack tender` (oder `legal`) werden nur die 5 Mitglieder dieser Domäne installiert.

**F: Wie deaktiviere ich nach der Installation eine einzelne Regel eines Prüfers?**
A: Überschreiben Sie im aktiven Profil unter der `id` des Prüfers `disabledRules` oder `onlyRules`, ohne `dsh-check-pack` selbst zu ändern.

## Ökosystem & Interoperabilität

- Bündelt alle 53 chinesischsprachigen PerryLink-Fachprüfer über 10 Compliance- und Dokumentprüfszenarien.
- Alle 99 PerryLink-Plugins (inkl. eingefrorener/eingestellter) siehe [docs/family.md](docs/family.md).

## Entwicklung & Lizenz

```bash
node verify.mjs
node scripts/check-domain-packs.mjs
```

Open Source unter der [Apache-2.0](LICENSE)-Lizenz.

<!-- automd:footer -->
