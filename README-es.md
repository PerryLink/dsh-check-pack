# dsh-check-pack

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

Instalador en un solo comando para la suite de cumplimiento de 53 verificadores de PerryLink: inserta las 53 filas de Cordis fijadas exactamente en una capa de paquete, o instala de forma selectiva en 10 dominios de negocio.

![dsh-check-pack installed card in DSH Web UI](docs/assets/dsh-check-pack-plugins-card-2026-12-13.png)

## Descripción general

`dsh-check-pack` (anteriormente el paquete obsoleto `@perrylink/dsh-checkers`) es un punto de entrada de paquete de DeepSeek Harness (DSH) que cubre 53 verificadores de documentos en chino en comercio exterior, aduanas, licitaciones, HSE, salud, legal, documentos oficiales y manufactura. No incluye código de verificación en tiempo de ejecución propio: solo una capa `cordis.patch.yml` y dependencias fijadas exactamente para que cada verificador conserve su propio nombre de paquete, conjunto de reglas y versión.

## Inicio rápido

### 1. Instalar la suite completa de 53 verificadores

```bash
dsh plugin --profile <name> add dsh-check-pack
```

### 2. O instalar un solo paquete de dominio (recomendado para equipos enfocados)

```bash
./install-pack.sh --list
./install-pack.sh --pack legal --profile web
```

Windows PowerShell:

```powershell
.\install-pack.ps1 --list
.\install-pack.ps1 --pack tender
```

## Instalación por dominio

| Dominio | Nombre | Verificadores miembros | Cantidad |
|---|---|---|---|
| `legal` | Cumplimiento legal | `dsh-contract-stance`, `dsh-evidence-check`, `dsh-export-ctl-check`, `dsh-lawcite-adapter`, `dsh-pleading-draft` | 5 |
| `finance` | Finanzas y comercio | `dsh-customs-doc-check`, `dsh-demurrage-ledger`, `dsh-forecast-penalty`, `dsh-hs-classify`, `dsh-lc-doc-check`, `dsh-origin-rvc-check`, `dsh-railway-window`, `dsh-warranty-calc` | 8 |
| `tender` | Licitaciones | `dsh-bid-ca-precheck`, `dsh-bid-qual-check`, `dsh-protest-deadline`, `dsh-tender-extract`, `dsh-tender-matrix` | 5 |
| `research` | Investigación y docencia | `dsh-essay-rubric-check`, `dsh-learning-gap-check`, `dsh-nsfc-form-check`, `dsh-paper-doc-adapter`, `dsh-review-reply-check` | 5 |
| `gongwen` | Documentos oficiales | `dsh-archive-check`, `dsh-gongwen-flow-check`, `dsh-gongwen-word-check`, `dsh-permit-report-check`, `dsh-policy-brief-draft` | 5 |
| `hse` | Seguridad y emergencias (HSE) | `dsh-aqua-input-check`, `dsh-drill-script-check`, `dsh-emergency-plan`, `dsh-hazchem-check`, `dsh-hidden-risk-map`, `dsh-power-loss-split`, `dsh-power-ticket-check`, `dsh-safety-brief-check` | 8 |
| `construction` | Construcción | `dsh-eia-guide-check`, `dsh-guard-plan-qc`, `dsh-hazplan-check`, `dsh-site-log-check`, `dsh-soilwater-check` | 5 |
| `quality` | Calidad y manufactura | `dsh-fmea-table-check`, `dsh-ota-review-check`, `dsh-pipeline-check`, `dsh-ppap-check`, `dsh-repair-order-qc`, `dsh-spc-gbt-adapter` | 6 |
| `medical` | Registros médicos | `dsh-icd-rule-check`, `dsh-medrec-qc`, `dsh-nurse-record-check` | 3 |
| `governance` | Gobernanza y procedimientos | `dsh-rulefile-check`, `dsh-soe-decision-check`, `dsh-sop-sync-check` | 3 |

### 3. Verificar la instalación

```bash
dsh --profile <name> --dump-config | grep -A1 'id: dsh-aqua-input-check'
# Windows PowerShell
dsh --profile <name> --dump-config | Select-String 'id: dsh-aqua-input-check'
node verify.mjs
```

## Capacidades principales

- **Paquete de 53 verificadores en un comando**: Inserta las 53 filas de Cordis mediante un único parche `cordis.patch.yml` en lugar de instalar los complementos uno por uno.
- **Bloqueo exacto de versiones en tres vías**: `package.json`, `cordis.patch.yml` y `checkers.json` fijan versiones idénticas exactas y son validados por `node verify.mjs`.
- **10 paquetes de dominio**: Instalación selectiva con `install-pack.sh` / `install-pack.ps1` y `packs/packs.json` (`legal`, `finance`, `tender`, `research`, `gongwen`, `hse`, `construction`, `quality`, `medical`, `governance`).
- **Cero huella en tiempo de ejecución**: Declara `dsh.capabilities: []`, no registra herramientas, comandos ni rutas HTTP y mantiene intacto el comportamiento de cada verificador miembro.

## Cómo funciona

Al instalarse, DSH resuelve los 53 paquetes verificadores fijados y aplica `cordis.patch.yml` para registrar las filas Cordis predeterminadas en el perfil activo. Los scripts de dominio recorren `packs/packs.json` y ejecutan `dsh plugin add` solo para el dominio seleccionado.

![dsh-check-pack architecture and verification flow](docs/assets/dsh-check-pack-flow-v5-light.svg)

## Comandos, herramientas e interfaz

Este paquete no registra herramientas de chat ni subcomandos CLI propios y proporciona los siguientes scripts auxiliares:

| Script | Propósito |
|---|---|
| `install-pack.sh` / `install-pack.ps1` | Lista los 10 dominios o instala un único subconjunto `--pack <domain>` |
| `verify.mjs` | Comprueba la paridad de los 53 miembros entre `package.json`, `cordis.patch.yml` y `checkers.json` |
| `scripts/check-domain-packs.mjs` | Valida que `packs/packs.json` particione los miembros limpiamente sin duplicados |

Consulta [docs/configuration.md](docs/configuration.md) para la lista completa de los 10 dominios y detalles del manifiesto.

## Configuración

`dsh-check-pack` no expone claves Schemastery `Config` propias; cada fila insertada usa los valores predeterminados de su verificador miembro. Para ajustar `rulesFile`, `disabledRules`, `onlyRules` o `timeoutMs`, sobrescribe la fila del verificador individual por su `id` según su `docs/configuration.md`.

## Límites de seguridad, permisos y limitaciones conocidas

- **Sin código en tiempo de ejecución y sin conexión**: Contiene solo manifiestos estáticos y scripts de instalación; no realiza llamadas de red en tiempo de ejecución ni lee documentos empresariales.
- **Versiones fijadas**: Las nuevas versiones de verificadores individuales no se propagan automáticamente a un `dsh-check-pack` ya publicado hasta que se reconstruya y publique la suite.
- **Superficie de herramientas**: Cargar los 53 verificadores añade muchas herramientas a una sesión; usa `--pack <domain>` cuando trabajes en un solo vertical.
- **Alcance de apoyo a revisión**: Los verificadores miembros solo señalan discrepancias textuales y estructurales y no emiten dictámenes legales, médicos ni aduaneros.

## Compatibilidad

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` · Node.js `>=24.9.0 <25 || >=26.13.1` · Pins 53 exact checker dependencies
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> Descargas acumuladas en npm: **3,049** (2026-11-02 a 2026-12-21, [API oficial](https://api.npmjs.org/downloads/point/2026-11-02:2026-12-21/dsh-check-pack); conteo bruto de npm incl. CI/espejos/bots)
<!-- /automd:npm-downloads -->

## Extensiones y uso avanzado

- Reconstruye los manifiestos desde un espacio de trabajo local `../../checkers` con `node build.mjs`.
- Actívalo de forma opcional dentro de `perrylink-dsh-kit` (`--include-checkers`) para mantener ligeros los perfiles predeterminados.
- Desinstálalo con `dsh plugin --profile <name> remove dsh-check-pack` (los verificadores instalados por separado deben eliminarse individualmente).

## Preguntas frecuentes

**P: ¿Cómo migro desde `@perrylink/dsh-checkers`?**
R: `@perrylink/dsh-checkers` está obsoleto y pasó a llamarse `dsh-check-pack`. Elimina el paquete antiguo y añade `dsh-check-pack`.

**P: ¿Necesito los 53 verificadores si solo reviso licitaciones o archivos legales?**
R: No. Ejecuta `./install-pack.sh --pack tender` (o `legal`) para instalar solo los 5 verificadores de ese dominio.

**P: ¿Cómo desactivo una regla específica dentro de un verificador miembro?**
R: Sobrescribe `disabledRules` u `onlyRules` en la fila Cordis de ese verificador por su `id` en la configuración de tu perfil.

## Ecosistema e interoperabilidad

- Agrupa los 53 verificadores de cumplimiento de PerryLink en 10 verticales de verificación documental en chino.
- Explora los 99 complementos DSH de PerryLink en [docs/family.md](docs/family.md).

## Desarrollo y licencia

```bash
node verify.mjs
node scripts/check-domain-packs.mjs
```

Con licencia [Apache-2.0](LICENSE).

<!-- automd:footer -->
