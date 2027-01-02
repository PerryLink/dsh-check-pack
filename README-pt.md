# dsh-check-pack

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

Instalador em um único comando para a suíte de conformidade de 53 verificadores da PerryLink — inserindo todas as 53 linhas Cordis com versão exata fixada em uma camada de pacote, ou instalando seletivamente em 10 domínios de negócio.

![dsh-check-pack installed card in DSH Web UI](docs/assets/dsh-check-pack-plugins-card-2026-12-13.png)

## Visão geral

`dsh-check-pack` (anteriormente o pacote descontinuado `@perrylink/dsh-checkers`) é um ponto de entrada de pacote do DeepSeek Harness (DSH) que cobre 53 verificadores de documentos em chinês para comércio exterior, alfândega, licitações, HSE, saúde, jurídico, documentos oficiais e manufatura. Não contém código de verificação em tempo de execução próprio — apenas uma camada `cordis.patch.yml` e dependências com versões exatas fixadas para que cada verificador mantenha seu nome de pacote, conjunto de regras e versão.

## Início rápido

### 1. Instalar a suíte completa de 53 verificadores

```bash
dsh plugin --profile <name> add dsh-check-pack
```

### 2. Ou instalar um único pacote de domínio (recomendado para equipes focadas)

```bash
./install-pack.sh --list
./install-pack.sh --pack legal --profile web
```

Windows PowerShell:

```powershell
.\install-pack.ps1 --list
.\install-pack.ps1 --pack tender
```

## Instalação por domínio

| Domínio | Nome | Verificadores membros | Quantidade |
|---|---|---|---|
| `legal` | Conformidade jurídica | `dsh-contract-stance`, `dsh-evidence-check`, `dsh-export-ctl-check`, `dsh-lawcite-adapter`, `dsh-pleading-draft` | 5 |
| `finance` | Finanças e comércio | `dsh-customs-doc-check`, `dsh-demurrage-ledger`, `dsh-forecast-penalty`, `dsh-hs-classify`, `dsh-lc-doc-check`, `dsh-origin-rvc-check`, `dsh-railway-window`, `dsh-warranty-calc` | 8 |
| `tender` | Licitações | `dsh-bid-ca-precheck`, `dsh-bid-qual-check`, `dsh-protest-deadline`, `dsh-tender-extract`, `dsh-tender-matrix` | 5 |
| `research` | Pesquisa e ensino | `dsh-essay-rubric-check`, `dsh-learning-gap-check`, `dsh-nsfc-form-check`, `dsh-paper-doc-adapter`, `dsh-review-reply-check` | 5 |
| `gongwen` | Documentos oficiais | `dsh-archive-check`, `dsh-gongwen-flow-check`, `dsh-gongwen-word-check`, `dsh-permit-report-check`, `dsh-policy-brief-draft` | 5 |
| `hse` | Segurança e emergência (HSE) | `dsh-aqua-input-check`, `dsh-drill-script-check`, `dsh-emergency-plan`, `dsh-hazchem-check`, `dsh-hidden-risk-map`, `dsh-power-loss-split`, `dsh-power-ticket-check`, `dsh-safety-brief-check` | 8 |
| `construction` | Engenharia e obras | `dsh-eia-guide-check`, `dsh-guard-plan-qc`, `dsh-hazplan-check`, `dsh-site-log-check`, `dsh-soilwater-check` | 5 |
| `quality` | Qualidade e manufatura | `dsh-fmea-table-check`, `dsh-ota-review-check`, `dsh-pipeline-check`, `dsh-ppap-check`, `dsh-repair-order-qc`, `dsh-spc-gbt-adapter` | 6 |
| `medical` | Prontuários médicos | `dsh-icd-rule-check`, `dsh-medrec-qc`, `dsh-nurse-record-check` | 3 |
| `governance` | Governança e procedimentos | `dsh-rulefile-check`, `dsh-soe-decision-check`, `dsh-sop-sync-check` | 3 |

### 3. Verificar a instalação

```bash
dsh --profile <name> --dump-config | grep -A1 'id: dsh-aqua-input-check'
# Windows PowerShell
dsh --profile <name> --dump-config | Select-String 'id: dsh-aqua-input-check'
node verify.mjs
```

## Recursos principais

- **Pacote de 53 verificadores em um comando**: Insere todas as 53 linhas Cordis via um único patch `cordis.patch.yml` em vez de instalar os plugins um por um.
- **Trava exata de versão em três vias**: `package.json`, `cordis.patch.yml` e `checkers.json` fixam versões exatas idênticas e são validados por `node verify.mjs`.
- **10 pacotes de domínio**: Instalação seletiva via `install-pack.sh` / `install-pack.ps1` e `packs/packs.json` (`legal`, `finance`, `tender`, `research`, `gongwen`, `hse`, `construction`, `quality`, `medical`, `governance`).
- **Zero impacto em tempo de execução**: Declara `dsh.capabilities: []`, não registra ferramentas, comandos ou rotas HTTP e preserva integralmente o comportamento dos verificadores membros.

## Como funciona

Ao instalar, o DSH resolve os 53 pacotes verificadores fixados e aplica `cordis.patch.yml` para registrar as linhas Cordis padrão no perfil ativo. Os scripts de domínio percorrem `packs/packs.json` e executam `dsh plugin add` apenas para o domínio escolhido.

![dsh-check-pack architecture and verification flow](docs/assets/dsh-check-pack-flow-v5-light.svg)

## Comandos, ferramentas e interface

Este pacote não registra ferramentas de chat nem subcomandos CLI próprios e fornece os seguintes scripts auxiliares:

| Script | Finalidade |
|---|---|
| `install-pack.sh` / `install-pack.ps1` | Lista os 10 domínios ou instala um único subconjunto `--pack <domain>` |
| `verify.mjs` | Verifica a paridade dos 53 membros entre `package.json`, `cordis.patch.yml` e `checkers.json` |
| `scripts/check-domain-packs.mjs` | Valida que `packs/packs.json` particiona os membros sem duplicidades |

Veja [docs/configuration.md](docs/configuration.md) para a lista completa dos 10 domínios e detalhes do manifesto.

## Configuração

`dsh-check-pack` não expõe chaves Schemastery `Config` próprias; cada linha inserida utiliza os padrões do verificador membro. Para ajustar `rulesFile`, `disabledRules`, `onlyRules` ou `timeoutMs`, sobrescreva a linha do verificador individual pelo seu `id` conforme o `docs/configuration.md` correspondente.

## Limites de segurança, permissões e limitações conhecidas

- **Sem código de runtime e offline**: Contém apenas manifestos estáticos e scripts de instalação; não faz chamadas de rede em tempo de execução nem lê documentos corporativos.
- **Versões fixadas**: Atualizações de verificadores individuais não se propagam automaticamente para um `dsh-check-pack` já publicado até que a suíte seja reconstruída e republicada.
- **Sobrecarga da superfície de ferramentas**: Carregar todos os 53 verificadores adiciona muitas ferramentas à sessão; use `--pack <domain>` ao atuar em uma única vertical.
- **Escopo de apoio à revisão**: Os verificadores membros sinalizam apenas discrepâncias textuais e estruturais e não emitem pareceres jurídicos, médicos ou aduaneiros.

## Compatibilidade

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` · Node.js `>=24.9.0 <25 || >=26.13.1` · Pins 53 exact checker dependencies
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> Downloads acumulados no npm: **3,049** (2026-11-02 a 2026-12-21, [API oficial](https://api.npmjs.org/downloads/point/2026-11-02:2026-12-21/dsh-check-pack); contagem bruta do npm incl. CI/espelhos/bots)
<!-- /automd:npm-downloads -->

## Extensões e uso avançado

- Reconstrua os manifestos a partir de um workspace local `../../checkers` usando `node build.mjs`.
- Ative opcionalmente dentro do `perrylink-dsh-kit` (`--include-checkers`) para manter perfis padrão leves.
- Desinstale via `dsh plugin --profile <name> remove dsh-check-pack` (verificadores instalados separadamente precisam ser removidos individualmente).

## Perguntas frequentes

**P: Como migro de `@perrylink/dsh-checkers`?**
R: `@perrylink/dsh-checkers` foi descontinuado e renomeado para `dsh-check-pack`. Remova o pacote antigo e adicione `dsh-check-pack`.

**P: Preciso dos 53 verificadores se reviso apenas licitações ou arquivos jurídicos?**
R: Não. Execute `./install-pack.sh --pack tender` (ou `legal`) para instalar apenas os 5 verificadores daquele domínio.

**P: Como desativar uma regra específica dentro de um verificador membro?**
R: Sobrescreva `disabledRules` ou `onlyRules` na linha Cordis daquele verificador pelo seu `id` na configuração do seu perfil.

## Ecossistema e interoperabilidade

- Agrega todos os 53 verificadores de conformidade da PerryLink em 10 verticais de verificação documental em chinês.
- Navegue por todos os 99 plugins DSH da PerryLink em [docs/family.md](docs/family.md).

## Desenvolvimento e licença

```bash
node verify.mjs
node scripts/check-domain-packs.mjs
```

Licenciado sob [Apache-2.0](LICENSE).

<!-- automd:footer -->
