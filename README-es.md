<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-check-pack/main/docs/assets/dsh-check-pack-hero-en-dark.webp">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-check-pack/main/docs/assets/dsh-check-pack-hero-en-light.webp" width="100%" alt="Banner de dsh-check-pack: a la izquierda, el nombre, dos líneas de valor y el pie; a la derecha, el comando de instalación, tres miembros reales con su versión exacta y una pila de tarjetas que se pliega en una sola tarjeta de bundle con package.json, cordis.patch.yml y checkers.json, 53 en cada una, capabilities vacío y sin código en tiempo de ejecución; el sello de verificación a la derecha y los ocho ámbitos cubiertos abajo">
</picture>

# dsh-check-pack

**Instala los 53 comprobadores de cumplimiento de PerryLink con un solo comando: una capa de bundle inserta las 53 filas de Cordis a la vez.**

El punto de entrada de la suite para comprobaciones documentales del dominio chino (comercio, aduanas, licitaciones, HSE, medicina, legal, administración pública, manufactura): cada comprobador conserva su nombre npm, su paquete de reglas y su versión; este paquete solo los trae juntos.

Última verificación: DeepSeek Harness `dsh-v0.3.0-rc.4` (2026-12-19).

[Instalar](#instalación-en-tres-pasos) · [Configuración](#configuración) · [FAQ](#faq) · [Demo de 3–5 minutos](https://github.com/PerryLink/dsh-check-pack/blob/main/docs/DEMO.md) · [简体中文](README.md) · [English](README-en.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

[![License](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE)
[![DSH](https://img.shields.io/badge/DSH-%E2%89%A50.2.1%20%3C0.4.0-4B67B4?style=flat-square&labelColor=2B3245)](#compatibilidad)
[![npm](https://img.shields.io/npm/v/dsh-check-pack?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-check-pack)
[![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-check-pack/ci.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-check-pack/actions/workflows/ci.yml)
[![Node](https://img.shields.io/badge/node-%5E22.19%20%7C%7C%20%3E%3D24-339933?style=flat-square&labelColor=2B3245)](#compatibilidad)

[![Stars](https://img.shields.io/github/stars/PerryLink/dsh-check-pack?style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-check-pack/stargazers)
[![npm downloads](https://img.shields.io/npm/dm/dsh-check-pack?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-check-pack)
[![dshfind](https://dshfind.com/api/badge/PerryLink/dsh-check-pack?metric=downloads)](https://dshfind.com/plugins/PerryLink/dsh-check-pack?ref=badge)
[![Gitee](https://img.shields.io/badge/Gitee-mirror-C71D23?style=flat-square&labelColor=2B3245&logo=gitee)](https://gitee.com/perrylink/dsh-check-pack)

```sh
dsh plugin --profile <name> add dsh-check-pack
```

</div>

<sub>Plugin de la comunidad, no afiliado a DeepSeek. Repositorio canónico: <https://github.com/PerryLink/dsh-check-pack> (Gitee es un espejo).</sub>

## Qué es

`dsh-check-pack` es el punto de entrada de la suite que instala **los 53 comprobadores de cumplimiento de PerryLink** con un solo comando. No contiene lógica de comprobación propia: el `cordis.patch.yml` incluido es una capa de bundle que hace `insert` de 53 filas de Cordis durante la instalación, conectando cada comprobador con el perfil activo en la versión fijada en `checkers.json`.

La lista de dependencias es la lista de miembros: 53 paquetes `dsh-*` con versiones exactas. Cada comprobador conserva su nombre npm, su paquete de reglas, su README y su versión; las actualizaciones y la configuración ocurren de su lado. Este paquete se llamaba antes [`@perrylink/dsh-checkers`](https://www.npmjs.com/package/@perrylink/dsh-checkers), ya obsoleto; ahora se llama `dsh-check-pack`, instálalo con el nombre nuevo.

El alcance son documentos del dominio chino: comercio, aduanas, licitaciones, HSE, medicina, legal, administración pública, manufactura. Cada comprobador solo señala diferencias dentro del material y **nunca emite una calificación legal, médica o aduanera**; la conclusión queda en el revisor.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-check-pack/main/docs/assets/dsh-check-pack-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-check-pack/main/docs/assets/dsh-check-pack-flow-v5-light.svg" width="100%" alt="Estructura de dsh-check-pack: ocho miembros con versión fija a la izquierda se juntan en una tarjeta de bundle — dependencias de package.json, las 53 filas insert de cordis.patch.yml y las 53 entradas id/name/version de checkers.json — con la puerta node verify.mjs, que lanza error si los tres recuentos no coinciden; a la derecha el bundle patch expande 53 filas insert en un perfil de Cordis; la vuelta discontinua indica que la versión publicada no cambia sola con el upstream: hay que reconstruir y publicar; el pie enumera los ocho ámbitos cubiertos">
</picture>

![dsh-check-pack: mockup ilustrativo (salida real renderizada) de terminal](https://raw.githubusercontent.com/PerryLink/dsh-check-pack/main/docs/assets/dsh-check-pack-demo.gif)

*Repetición animada de una mockup ilustrativo (salida real renderizada) de este repositorio (2026-11-21).*

**Captura real de la interfaz web de DSH** (capturada el 2026-12-13 con `dsh web` tras instalar este paquete en un `DSH_HOME` aislado mediante `dsh plugin --profile web add`: la página de detalle del plugin en Plugins → Installed, con el nombre, la versión y el estado de los componentes `53 total · 53 running`):

![captura real de la interfaz web de DSH para dsh-check-pack: la página de detalle del plugin en Plugins → Installed, con el nombre Check Pack, la versión v0.2.12 y el estado de los componentes 53 total · 53 running](https://raw.githubusercontent.com/PerryLink/dsh-check-pack/main/docs/assets/dsh-check-pack-plugins-card-2026-12-13.png)

*Esta imagen es una captura real de la interfaz web de DSH, no un render; las imágenes anteriores siguen siendo mockups ilustrativos.*

## Instalación en tres pasos

1. **Instalar** (elige un canal):

   ```sh
   # canal npm (versiones publicadas)
   dsh plugin --profile web add dsh-check-pack
   # canal git (main más reciente; equivale a git+https://github.com/PerryLink/dsh-check-pack.git)
   dsh plugin --profile web add github:PerryLink/dsh-check-pack
   # canal tarball: npm pack en este repositorio y luego
   dsh plugin --profile web add ./dsh-check-pack-<version>.tgz
   ```

   > Según el registro de este repositorio: npm deja las versiones nuevas en aprobación 2FA; si `npm view dsh-check-pack version` no muestra la última versión, usa primero el canal git.

2. **Configuración mínima**: ninguna. La capa de bundle inserta las 53 filas con los valores por defecto de cada comprobador; para ajustar uno, cambia sus claves en su propio README: este paquete no tiene nada que configurar.

3. **Verificar que surtió efecto**:

   ```sh
   dsh --profile web --dump-config | grep -A1 'id: dsh-aqua-input-check'
   ```

   Ver cualquier fila de comprobador de la suite significa que la capa de bundle se expandió. También puedes ejecutar la puerta de consistencia en este repositorio:

   ```sh
   node verify.mjs
   # => suite OK: 53 rows, 53 dependencies
   ```

**Desinstalar**: `dsh plugin --profile web remove dsh-check-pack` quita la fila de la suite; los comprobadores que instalaste por separado necesitan su propio `remove`.

## Instalación por dominio

La instalación de la suite completa es la entrada opcional para todo (véase la sección anterior): un comando instala los 53 comprobadores. Si solo le interesa un campo, use el instalador por dominio: recorre la tabla de miembros de `packs/packs.json` y las versiones exactas de `checkers.json`, y ejecuta una instalación de bundle real (`dsh plugin add`, que escribe la selección de bundles del perfil y aplica el patch de Cordis) para cada miembro:

```sh
./install-pack.sh --list                        # lista los diez dominios y sus miembros
./install-pack.sh --pack legal                  # instala solo los 5 miembros de cumplimiento jurídico
./install-pack.sh --pack finance --profile web  # elige un perfil (por defecto $DSH_PROFILE o web)
./install-pack.sh                               # sin --pack: sigue instalando los 53
```

Windows PowerShell:

```powershell
.\install-pack.ps1 --list
.\install-pack.ps1 --pack tender
```

| Dominio | Qué cubre | Miembros | Cantidad |
|---|---|---|---|
| `legal` Jurídico y cumplimiento | contratos, litigios, pruebas, citas legales y cumplimiento de exportaciones | `dsh-contract-stance`, `dsh-evidence-check`, `dsh-export-ctl-check`, `dsh-lawcite-adapter`, `dsh-pleading-draft` | 5 |
| `finance` Finanzas y comercio | aduana, clasificación, origen, cartas de crédito, evaluación de costes y libros de ferrocarril | `dsh-customs-doc-check`, `dsh-demurrage-ledger`, `dsh-forecast-penalty`, `dsh-hs-classify`, `dsh-lc-doc-check`, `dsh-origin-rvc-check`, `dsh-railway-window`, `dsh-warranty-calc` | 8 |
| `tender` Licitaciones | cumplimiento de ofertas, cualificación, extractos de cláusulas, matrices de puntuación y plazos de impugnación | `dsh-bid-ca-precheck`, `dsh-bid-qual-check`, `dsh-protest-deadline`, `dsh-tender-extract`, `dsh-tender-matrix` | 5 |
| `research` Investigación y docencia | solicitudes de subvención, respuestas a revisores, evaluación docente y desarrollo de capacidades | `dsh-essay-rubric-check`, `dsh-learning-gap-check`, `dsh-nsfc-form-check`, `dsh-paper-doc-adapter`, `dsh-review-reply-check` | 5 |
| `gongwen` Documentos oficiales y administración | formato de documentos oficiales, plazos de circulación, archivo, informes de políticas y permisos | `dsh-archive-check`, `dsh-gongwen-flow-check`, `dsh-gongwen-word-check`, `dsh-permit-report-check`, `dsh-policy-brief-draft` | 5 |
| `hse` Seguridad y emergencias | productos químicos peligrosos, riesgos ocultos, planes de emergencia, simulacros, permisos de trabajo y EPI | `dsh-aqua-input-check`, `dsh-drill-script-check`, `dsh-emergency-plan`, `dsh-hazchem-check`, `dsh-hidden-risk-map`, `dsh-power-loss-split`, `dsh-power-ticket-check`, `dsh-safety-brief-check` | 8 |
| `construction` Construcción | guías de EIA, HAZOP, registros de supervisión, suelo/aguas subterráneas y planes de protección laboral | `dsh-eia-guide-check`, `dsh-guard-plan-qc`, `dsh-hazplan-check`, `dsh-site-log-check`, `dsh-soilwater-check` | 5 |
| `quality` Calidad y fabricación | FMEA, PPAP, SPC, revisión en vivo, cadenas de documentos de proyecto y liquidación de reparaciones | `dsh-fmea-table-check`, `dsh-ota-review-check`, `dsh-pipeline-check`, `dsh-ppap-check`, `dsh-repair-order-qc`, `dsh-spc-gbt-adapter` | 6 |
| `medical` Historiales médicos | portadas de historiales, registros de enfermería y pares de codificación CIE | `dsh-icd-rule-check`, `dsh-medrec-qc`, `dsh-nurse-record-check` | 3 |
| `governance` Gobernanza y procedimientos | decisiones mayores, sincronización de procedimientos y autocomprobaciones del paquete de reglas | `dsh-rulefile-check`, `dsh-soe-decision-check`, `dsh-sop-sync-check` | 3 |

`packs/packs.json` es la única fuente de verdad de la tabla de miembros por dominio; `node scripts/check-domain-packs.mjs` comprueba que cada miembro procede de los 53 comprobadores actuales, que ningún miembro aparece en dos dominios, que cada dominio tiene 3–8 miembros y que los instaladores y esta sección siguen de acuerdo con esa tabla. El paquete está marcado como opt-in en el roster por defecto de `dsh-kit`: una instalación por defecto no trae los 53 comprobadores; solo un `--include-checkers` explícito o instalar este paquete trae la suite completa.

## Capacidades clave

- **Un comando, 53 comprobadores** — sin `add` uno por uno: un `insert` en `cordis.patch.yml` trae las 53 filas, así que instalar un paquete instala la suite completa.
- **Versiones exactas fijadas** — las 53 dependencias de `package.json` son versiones exactas; `checkers.json` registra los mismos `id` / `name` / `version`, y `verify.mjs` mantiene los tres de acuerdo.
- **Solo punto de entrada, sin dictamen** — este paquete no tiene código de comprobación y nunca lee ni escribe documentos de negocio; las reglas, las severidades y la redacción de los informes pertenecen a cada comprobador y no cambian aquí.
- **Sin capacidades ni registros** — `dsh.capabilities` es un arreglo vacío: sin herramientas, comandos, servicios, eventos ni rutas HTTP; solo las filas insertadas del bundle.
- **Manifiestos regenerables** — `node build.mjs` puede reconstruir las dependencias, `cordis.patch.yml` y `checkers.json` desde `../../checkers` en el espacio de trabajo; ese directorio no existe en el repositorio independiente, así que la regeneración es opcional.
- **Chequeo nocturno del upstream** — `checkers-nightly.yml` clona los 53 repositorios de comprobadores todos los días a las 18:00 UTC y ejecuta `pnpm run typecheck` y `pnpm test`; `ci.yml` ejecuta `node verify.mjs` y `npm pack --dry-run` en Node 22.

## Configuración

Este paquete no registra claves de configuración ni tiene un `Config` de Schemastery: lo único que hace es insertar 53 filas cuyo `id` / `name` son los nombres de los paquetes de los comprobadores, con `config` vacío para que cada uno use sus valores por defecto. Para ajustar parámetros, ve al README del comprobador correspondiente (por ejemplo `rulesFile`, `disabledRules`, `onlyRules` y `timeoutMs` en [`dsh-aqua-input-check`](https://github.com/PerryLink/dsh-aqua-input-check)); esas claves pertenecen a los comprobadores, no a este paquete.

Campos del manifiesto de este paquete:

| Campo | Valor | Significado |
|---|---|---|
| `dsh.manifestVersion` | `1` | versión del manifiesto de bundle |
| `dsh.bundle.patch` | `./cordis.patch.yml` | parche de bundle aplicado al instalar |
| `dsh.capabilities` | `[]` | no solicita ninguna capacidad del host |
| `engines.dsh` | `>=0.2.1-0 <0.4.0-0 || >=0.2.3-0 <0.4.0-0` | rango del runtime |
| `engines.node` | `^22.19.0 \|\| >=24.0.0` | rango de Node |
| `dependencies` | 53 versiones exactas | miembros de la suite y versiones fijadas |

<details>
<summary>Manifiesto completo de la suite (53 miembros, copiados literalmente de checkers.json)</summary>

| Paquete | Versión |
|---|---|
| `dsh-aqua-input-check` | `0.2.27` |
| `dsh-archive-check` | `0.2.24` |
| `dsh-bid-ca-precheck` | `0.2.24` |
| `dsh-bid-qual-check` | `0.2.23` |
| `dsh-contract-stance` | `0.2.22` |
| `dsh-customs-doc-check` | `0.2.23` |
| `dsh-demurrage-ledger` | `0.2.22` |
| `dsh-drill-script-check` | `0.2.21` |
| `dsh-eia-guide-check` | `0.2.23` |
| `dsh-emergency-plan` | `0.2.21` |
| `dsh-essay-rubric-check` | `0.2.21` |
| `dsh-evidence-check` | `0.2.25` |
| `dsh-export-ctl-check` | `0.2.24` |
| `dsh-fmea-table-check` | `0.2.21` |
| `dsh-forecast-penalty` | `0.2.22` |
| `dsh-gongwen-flow-check` | `0.2.23` |
| `dsh-gongwen-word-check` | `0.3.3` |
| `dsh-guard-plan-qc` | `0.2.22` |
| `dsh-hazchem-check` | `0.2.25` |
| `dsh-hazplan-check` | `0.2.23` |
| `dsh-hidden-risk-map` | `0.2.22` |
| `dsh-hs-classify` | `0.2.23` |
| `dsh-icd-rule-check` | `0.2.25` |
| `dsh-lawcite-adapter` | `0.2.25` |
| `dsh-lc-doc-check` | `0.2.22` |
| `dsh-learning-gap-check` | `0.2.21` |
| `dsh-medrec-qc` | `0.2.24` |
| `dsh-nsfc-form-check` | `0.2.23` |
| `dsh-nurse-record-check` | `0.2.24` |
| `dsh-origin-rvc-check` | `0.2.24` |
| `dsh-ota-review-check` | `0.2.23` |
| `dsh-paper-doc-adapter` | `0.2.21` |
| `dsh-permit-report-check` | `0.2.25` |
| `dsh-pipeline-check` | `0.2.20` |
| `dsh-pleading-draft` | `0.2.22` |
| `dsh-policy-brief-draft` | `0.2.23` |
| `dsh-power-loss-split` | `0.3.10` |
| `dsh-power-ticket-check` | `0.2.21` |
| `dsh-ppap-check` | `0.2.22` |
| `dsh-protest-deadline` | `0.2.22` |
| `dsh-railway-window` | `0.2.20` |
| `dsh-repair-order-qc` | `0.2.23` |
| `dsh-review-reply-check` | `0.2.21` |
| `dsh-rulefile-check` | `0.2.21` |
| `dsh-safety-brief-check` | `0.2.21` |
| `dsh-site-log-check` | `0.3.12` |
| `dsh-soe-decision-check` | `0.2.26` |
| `dsh-soilwater-check` | `0.2.20` |
| `dsh-sop-sync-check` | `0.2.20` |
| `dsh-spc-gbt-adapter` | `0.2.21` |
| `dsh-tender-extract` | `0.2.24` |
| `dsh-tender-matrix` | `0.2.27` |
| `dsh-warranty-calc` | `0.2.22` |

</details>

## FAQ

<details>
<summary>¿Todavía tengo que instalar los 53 comprobadores uno por uno?</summary>

No. Los 53 paquetes son dependencias de `dsh-check-pack`, se resuelven al instalar y la capa de bundle inserta las 53 filas de Cordis de una vez. Puedes seguir instalando un comprobador por separado: conserva su nombre npm y su versión, y el que instalaste aparte necesita su propio `remove` al desinstalar este paquete.

</details>

<details>
<summary>¿Por qué npm no me da la última versión?</summary>

Según el registro de este repositorio, npm deja las versiones nuevas en aprobación 2FA. Hasta que esa aprobación llegue, usa el canal git: `dsh plugin --profile web add github:PerryLink/dsh-check-pack`. La versión que está ahora en npm es `0.2.16`; compruébalo con `npm view dsh-check-pack version`.

</details>

<details>
<summary>¿Desinstalar elimina los 53 comprobadores?</summary>

`remove dsh-check-pack` quita la fila de la suite; este paquete y los 53 comprobadores son paquetes npm independientes. Si instalaste un comprobador por separado, quítalo por separado; si queda una fila de comprobador después de quitar la suite, comprueba primero si es la que instalaste tú.

</details>

<details>
<summary>¿Estos comprobadores dan un veredicto de cumple / no cumple?</summary>

No. Cada comprobador solo enumera las diferencias que puede señalar dentro del material (qué fila, qué columna, qué falta, cómo completarlo), no emite una calificación legal, médica o aduanera y no atribuye responsabilidad; la conclusión queda en el revisor. Este paquete solo instala los comprobadores y no cambia la redacción de sus informes.

</details>

<details>
<summary>¿Las 53 versiones pueden desviarse solas?</summary>

No hay desviación automática desde el upstream. Un `dsh-check-pack` publicado fija las 53 versiones en `package.json`; `checkers.json` y `cordis.patch.yml` registran el mismo conjunto, y `verify.mjs` comprueba que los tres coincidan (53 filas / 53 dependencias). Tras una publicación upstream hace falta regenerar con `node build.mjs` y publicar este paquete para seguirla; `checkers-nightly.yml` verifica cada noche que los repositorios upstream sigan pasando typecheck y test.

</details>

## Límites de seguridad

- **Sin dictamen.** Este paquete y los comprobadores que instala solo señalan diferencias: no emiten una calificación legal, médica o aduanera, y un informe no es prueba de cumplimiento.
- **Alcance acotado.** Solo documentos del dominio chino (comercio, aduanas, licitaciones, HSE, medicina, legal, administración pública, manufactura); los documentos fuera de ese alcance no están prometidos.
- **Este paquete no toca datos.** Solo incluye un manifiesto, un parche de bundle y archivos de manifiesto, sin código en tiempo de ejecución: no lee documentos, no hace peticiones de red, no escribe archivos y no registra herramientas ni comandos; `dsh.capabilities` está vacío.
- **El punto de entrada no cambia el comportamiento de los miembros.** Cada comprobador decide su paquete de reglas, sus severidades y su descargo de responsabilidad; instalar este paquete no relaja ni endurece ninguna regla.

## Limitaciones conocidas

- **La versión de la suite es una instantánea de publicación.** Las 53 dependencias se fijan al publicar; las correcciones upstream no entran en un paquete ya publicado: hay que regenerar y publicar este paquete para seguirlas.
- **Las publicaciones npm pasan por aprobación 2FA.** Según el registro de este repositorio, una versión nueva puede quedarse en la aprobación 2FA de npm; solo el canal git da el main más reciente.
- **DSH tiene una ventana de antigüedad de publicación.** La política de cadena de suministro de pnpm en DSH (`minimumReleaseAge`) no instala automáticamente una versión publicada hace muy poco, así que `dsh plugin add dsh-check-pack` puede resolver a la versión anterior. Fija la versión exacta (`dsh plugin --profile <name> add dsh-check-pack@<version>`) o espera a que pase la ventana.
- **No tiene configuración propia.** No puedes activar o desactivar un comprobador ni cambiar una severidad desde aquí; configúralo en el README de ese comprobador, o instala solo los que necesites.
- **Regenerar requiere el espacio de trabajo.** `build.mjs` lee `../../checkers`; un clon independiente de GitHub no tiene ese directorio, así que `verify.mjs` comprueba los manifiestos confirmados por defecto y la regeneración automática solo ocurre en el espacio de trabajo (`CHECK_BUILD=1` y el directorio presente).
- **El chequeo del upstream es asíncrono.** `checkers-nightly.yml` se ejecuta una vez por noche e informa del estado de los repositorios upstream ese día; no cambia lo que contiene un paquete publicado.
- **El nombre antiguo está obsoleto.** `@perrylink/dsh-checkers` es el nombre anterior; no lo instales: usa `dsh-check-pack` en npm.

## Interoperabilidad con otros plugins DSH

- **Solo insert, nunca sobrescribe.** Cada fila de `cordis.patch.yml` es un `insert`; nunca sobrescribe el `config` de una fila integrada ni de otro plugin. Los 53 id son nombres de paquetes `dsh-*`.
- **No registra ninguna superficie.** Este paquete no tiene código en tiempo de ejecución: no aporta service key, no registra herramienta / comando / slot de cliente / prefijo `webServer` y no modifica ningún objeto global.
- **Los miembros siguen siendo independientes.** Los 53 comprobadores son paquetes npm independientes que declaran sus propias dependencias y capacidades; este paquete no actúa como proxy de sus herramientas ni cambia cómo se registran.
- **Desinstalar es local.** `remove dsh-check-pack` quita solo la fila de la suite y el paquete; no toca las filas de otros plugins ni borra la configuración de nadie.

## Compatibilidad

| Dimensión | Estado |
|---|---|
| Harness | DSH `>=0.2.1-0 <0.4.0-0 || >=0.2.3-0 <0.4.0-0` (`engines.dsh`); versión del manifiesto de bundle `1` |
| Node | `^22.19.0 \|\| >=24.0.0` |
| Plataformas | Donde corra DSH (sin código nativo, sin peticiones de red) |
| Nombre del paquete | `dsh-check-pack` en npm; el anterior `@perrylink/dsh-checkers` está obsoleto |
| Versión npm | `0.2.16` |

## Ecosistema y calidad

- [Espejo en Gitee](https://gitee.com/perrylink/dsh-check-pack) (espejo sincronizado; GitHub es el canónico)
- [Página del plugin en dshfind](https://dshfind.com/plugins/PerryLink/dsh-check-pack) (instalaciones y ranking)
- [Página del paquete en npm](https://www.npmjs.com/package/dsh-check-pack) (versión y árbol de dependencias)
- [Flujo de CI](https://github.com/PerryLink/dsh-check-pack/actions/workflows/ci.yml) (`node verify.mjs` + `npm pack --dry-run`)
- [checkers-nightly](https://github.com/PerryLink/dsh-check-pack/actions/workflows/checkers-nightly.yml) (typecheck + test de cada upstream cada noche)
- [Base de conocimiento del ecosistema](https://perrylink.github.io/dsh-plugin-guide/): guía de desarrollo de plugins · datos de selección · criterios de mantenimiento

## Desarrollo

```sh
node verify.mjs              # 53 filas / 53 dependencias / versiones coincidentes; igual que CI
node scripts/check-domain-packs.mjs   # diez paquetes de dominio: miembros existentes, sin duplicados, 3–8 cada uno, instaladores/README de acuerdo
node build.mjs               # regenera los tres manifiestos (solo en el espacio de trabajo: ../../checkers)
npm pack --dry-run           # inspecciona el contenido publicado (CI también lo ejecuta)
python scripts/gen-readme-assets.py   # regenera las imágenes (Python + Pillow)
```

Sin paso de build ni dependencias en tiempo de ejecución: el paquete solo contiene un manifiesto, un parche y archivos de manifiesto, y `verify.mjs` / `build.mjs` usan solo módulos integrados de Node. `build.mjs` lee el `package.json` y el `cordis.patch.yml` de los 53 comprobadores desde `../../checkers` y reescribe las dependencias de `package.json`, `cordis.patch.yml` y `checkers.json`; un clon independiente no tiene ese directorio, así que regenerar es opcional.

Estructura:

| Ruta | Función |
|---|---|
| `package.json` | metadatos npm + 53 dependencias exactas + manifiesto de bundle |
| `cordis.patch.yml` | las 53 filas insertadas al instalar (generado) |
| `checkers.json` | lista `id` / `name` / `version` de los 53 comprobadores (generada) |
| `packs/packs.json` | tabla de miembros de los diez paquetes de dominio: legal / finance / tender / research / gongwen / hse / construction / quality / medical / governance |
| `install-pack.sh` / `install-pack.ps1` | instalador por dominio: `--pack` instala un dominio, `--list` los lista, por defecto instala todo |
| `scripts/check-domain-packs.mjs` | puerta de consistencia de la tabla de miembros por dominio |
| `build.mjs` | reconstruye los tres archivos anteriores desde `../../checkers` |
| `verify.mjs` | puerta de consistencia: 53 / 53 / 53 + versiones coincidentes |
| `.github/workflows/ci.yml` | verify + pack dry-run en Node 22 |
| `.github/workflows/checkers-nightly.yml` | typecheck + test de cada upstream cada noche |
| `scripts/gen-readme-assets.py` | genera el diagrama de flujo claro/oscuro en `docs/assets/` |
| `docs/assets/` | imágenes del README |

Topics: `dsh-plugin`, `dsh-bundle`

## Familia y agradecimientos

Este proyecto forma parte de la familia de plugins de DeepSeek Harness de [PerryLink](https://github.com/PerryLink) (todos Apache-2.0). Si esta suite te resulta útil, **una estrella ayuda a que la siguiente persona la encuentre**; no desbloquea nada.

- [@PerryLink](https://github.com/PerryLink) — creador y mantenedor: el manifiesto de la suite de 53 comprobadores, la capa de bundle, las puertas `build.mjs` / `verify.mjs`, el chequeo nocturno del upstream y la documentación en cinco idiomas.

<details>
<summary>Desplegar todos los plugins</summary>

| Plugin | Estado |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 RETIRADO — ver el README del repositorio |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 CONGELADO — ver el README del repo |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-drill-script-check](https://github.com/PerryLink/dsh-drill-script-check)** |  |
| **[dsh-eia-guide-check](https://github.com/PerryLink/dsh-eia-guide-check)** |  |
| **[dsh-emergency-plan](https://github.com/PerryLink/dsh-emergency-plan)** |  |
| **[dsh-essay-rubric-check](https://github.com/PerryLink/dsh-essay-rubric-check)** |  |
| **[dsh-evidence-check](https://github.com/PerryLink/dsh-evidence-check)** |  |
| **[dsh-export-ctl-check](https://github.com/PerryLink/dsh-export-ctl-check)** |  |
| **[dsh-fast](https://github.com/PerryLink/dsh-fast)** |  |
| **[dsh-fmea-table-check](https://github.com/PerryLink/dsh-fmea-table-check)** |  |
| **[dsh-forecast-penalty](https://github.com/PerryLink/dsh-forecast-penalty)** |  |
| **[dsh-fund-research](https://github.com/PerryLink/dsh-fund-research)** |  |
| **[dsh-github-bot](https://github.com/PerryLink/dsh-github-bot)** |  |
| **[dsh-gongwen-flow-check](https://github.com/PerryLink/dsh-gongwen-flow-check)** |  |
| **[dsh-gongwen-word-check](https://github.com/PerryLink/dsh-gongwen-word-check)** |  |
| **[dsh-guard-plan-qc](https://github.com/PerryLink/dsh-guard-plan-qc)** |  |
| **[dsh-hazchem-check](https://github.com/PerryLink/dsh-hazchem-check)** |  |
| **[dsh-hazplan-check](https://github.com/PerryLink/dsh-hazplan-check)** |  |
| **[dsh-hidden-risk-map](https://github.com/PerryLink/dsh-hidden-risk-map)** |  |
| **[dsh-hs-classify](https://github.com/PerryLink/dsh-hs-classify)** |  |
| **[dsh-icd-rule-check](https://github.com/PerryLink/dsh-icd-rule-check)** |  |
| **[dsh-industry-research](https://github.com/PerryLink/dsh-industry-research)** |  |
| **[dsh-lawcite-adapter](https://github.com/PerryLink/dsh-lawcite-adapter)** |  |
| **[dsh-laya](https://github.com/PerryLink/dsh-laya)** |  |
| **[dsh-lc-doc-check](https://github.com/PerryLink/dsh-lc-doc-check)** |  |
| **[dsh-learning-gap-check](https://github.com/PerryLink/dsh-learning-gap-check)** |  |
| **[dsh-library](https://github.com/PerryLink/dsh-library)** |  |
| **[dsh-local-ai](https://github.com/PerryLink/dsh-local-ai)** |  |
| **[dsh-lsp-actions](https://github.com/PerryLink/dsh-lsp-actions)** |  |
| **[dsh-mask](https://github.com/PerryLink/dsh-mask)** |  |
| **[dsh-mcp-panel](https://github.com/PerryLink/dsh-mcp-panel)** |  |
| **[dsh-medrec-qc](https://github.com/PerryLink/dsh-medrec-qc)** |  |
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 CONGELADO — ver el README del repo |
| **[dsh-nsfc-form-check](https://github.com/PerryLink/dsh-nsfc-form-check)** |  |
| **[dsh-nurse-record-check](https://github.com/PerryLink/dsh-nurse-record-check)** |  |
| **[dsh-observe](https://github.com/PerryLink/dsh-observe)** |  |
| **[dsh-origin-rvc-check](https://github.com/PerryLink/dsh-origin-rvc-check)** |  |
| **[dsh-ota-review-check](https://github.com/PerryLink/dsh-ota-review-check)** |  |
| **[dsh-output-styles](https://github.com/PerryLink/dsh-output-styles)** |  |
| **[dsh-paper-doc-adapter](https://github.com/PerryLink/dsh-paper-doc-adapter)** |  |
| **[dsh-param-repair](https://github.com/PerryLink/dsh-param-repair)** |  |
| **[dsh-permission-rules](https://github.com/PerryLink/dsh-permission-rules)** |  |
| **[dsh-permit-report-check](https://github.com/PerryLink/dsh-permit-report-check)** |  |
| **[dsh-phocinae](https://github.com/PerryLink/dsh-phocinae)** |  |
| **[dsh-phone-inbox](https://github.com/PerryLink/dsh-phone-inbox)** |  |
| **[dsh-pipeline-check](https://github.com/PerryLink/dsh-pipeline-check)** |  |
| **[dsh-pleading-draft](https://github.com/PerryLink/dsh-pleading-draft)** |  |
| **[dsh-policy-brief-draft](https://github.com/PerryLink/dsh-policy-brief-draft)** |  |
| **[dsh-power-loss-split](https://github.com/PerryLink/dsh-power-loss-split)** |  |
| **[dsh-power-ticket-check](https://github.com/PerryLink/dsh-power-ticket-check)** |  |
| **[dsh-ppap-check](https://github.com/PerryLink/dsh-ppap-check)** |  |
| **[dsh-primer](https://github.com/PerryLink/dsh-primer)** |  |
| **[dsh-protest-deadline](https://github.com/PerryLink/dsh-protest-deadline)** |  |
| **[dsh-railway-window](https://github.com/PerryLink/dsh-railway-window)** |  |
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 CONGELADO — ver el README del repo |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 RETIRADO — ver el README del repositorio |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 RETIRADO — ver el README del repositorio |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>

## Licencia

[LICENSE](LICENSE) (Apache License 2.0) © 2026 dsh-check-pack contributors

<p align="center"><sub>Apache-2.0 · Plugin de la comunidad, no afiliado a DeepSeek.</sub></p>
