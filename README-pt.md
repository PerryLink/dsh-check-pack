<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-check-pack/main/docs/assets/dsh-check-pack-hero-en-dark.webp">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-check-pack/main/docs/assets/dsh-check-pack-hero-en-light.webp" width="100%" alt="Banner do dsh-check-pack: à esquerda, o nome, duas linhas de valor e o rodapé; à direita, o comando de instalação, três membros reais com a versão exata e uma pilha de cartões que se dobra num único cartão de bundle com package.json, cordis.patch.yml e checkers.json, 53 em cada, capabilities vazio e sem código em tempo de execução; o selo de verificação à direita e os oito domínios cobertos embaixo">
</picture>

# dsh-check-pack

**Instale os 53 verificadores de conformidade da PerryLink com um único comando: uma camada de bundle insere as 53 linhas do Cordis de uma vez.**

O ponto de entrada da suíte para verificações documentais do domínio chinês (comércio, alfândega, licitações, HSE, medicina, jurídico, governo, manufatura): cada verificador mantém seu nome npm, seu pacote de regras e sua versão; este pacote apenas os traz juntos.

Última verificação: DeepSeek Harness `dsh-v0.3.0-rc.4` (2026-12-19).

[Instalar](#instalação-em-três-passos) · [Configuração](#configuração) · [FAQ](#faq) · [Demo de 3–5 minutos](https://github.com/PerryLink/dsh-check-pack/blob/main/docs/DEMO.md) · [简体中文](README.md) · [English](README-en.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

[![License](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE)
[![DSH](https://img.shields.io/badge/DSH-%E2%89%A50.2.1%20%3C0.4.0-4B67B4?style=flat-square&labelColor=2B3245)](#compatibilidade)
[![npm](https://img.shields.io/npm/v/dsh-check-pack?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-check-pack)
[![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-check-pack/ci.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-check-pack/actions/workflows/ci.yml)
[![Node](https://img.shields.io/badge/node-%5E22.19%20%7C%7C%20%3E%3D24-339933?style=flat-square&labelColor=2B3245)](#compatibilidade)

[![Stars](https://img.shields.io/github/stars/PerryLink/dsh-check-pack?style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-check-pack/stargazers)
[![npm downloads](https://img.shields.io/npm/dm/dsh-check-pack?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-check-pack)
[![dshfind](https://dshfind.com/api/badge/PerryLink/dsh-check-pack?metric=downloads)](https://dshfind.com/plugins/PerryLink/dsh-check-pack?ref=badge)
[![Gitee](https://img.shields.io/badge/Gitee-mirror-C71D23?style=flat-square&labelColor=2B3245&logo=gitee)](https://gitee.com/perrylink/dsh-check-pack)

```sh
dsh plugin --profile <name> add dsh-check-pack
```

</div>

<sub>Plugin da comunidade, sem afiliação com a DeepSeek. Repositório canônico: <https://github.com/PerryLink/dsh-check-pack> (o Gitee é um espelho).</sub>

## O que é

`dsh-check-pack` é o ponto de entrada da suíte que instala **os 53 verificadores de conformidade da PerryLink** com um único comando. Ele não contém lógica de verificação própria: o `cordis.patch.yml` incluído é uma camada de bundle que faz `insert` de 53 linhas do Cordis na instalação, conectando cada verificador ao perfil ativo na versão fixada em `checkers.json`.

A lista de dependências é a lista de membros: 53 pacotes `dsh-*` com versões exatas. Cada verificador mantém seu nome npm, seu pacote de regras, seu README e sua versão; atualizações e configuração acontecem do lado dele. Este pacote chamava-se antes [`@perrylink/dsh-checkers`](https://www.npmjs.com/package/@perrylink/dsh-checkers), já obsoleto; agora chama-se `dsh-check-pack`, instale com o nome novo.

O escopo são documentos do domínio chinês: comércio, alfândega, licitações, HSE, medicina, jurídico, governo, manufatura. Cada verificador apenas aponta diferenças dentro do material e **nunca emite uma conclusão jurídica, médica ou aduaneira**; a conclusão fica com o revisor.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-check-pack/main/docs/assets/dsh-check-pack-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-check-pack/main/docs/assets/dsh-check-pack-flow-v5-light.svg" width="100%" alt="Estrutura do dsh-check-pack: oito membros com versão fixa à esquerda convergem num cartão de bundle — dependências do package.json, as 53 linhas insert do cordis.patch.yml e as 53 entradas id/name/version do checkers.json — com o portão node verify.mjs, que lança erro se as três contagens não baterem; à direita o bundle patch expande 53 linhas insert num perfil Cordis; a volta tracejada diz que a versão publicada não acompanha o upstream sozinha: é preciso reconstruir e publicar; o rodapé lista os oito domínios cobertos">
</picture>

![dsh-check-pack: mockup ilustrativo (saída real renderizada) de terminal](https://raw.githubusercontent.com/PerryLink/dsh-check-pack/main/docs/assets/dsh-check-pack-demo.gif)

*Repetição animada de uma mockup ilustrativo (saída real renderizada) deste repositório (2026-11-21).*

**Captura real da interface web do DSH** (capturada em 2026-12-13 com `dsh web` após instalar este pacote em um `DSH_HOME` isolado via `dsh plugin --profile web add`: a página de detalhes do plugin em Plugins → Installed, com o nome, a versão e o estado dos componentes `53 total · 53 running`):

![captura real da interface web do DSH para dsh-check-pack: a página de detalhes do plugin em Plugins → Installed, com o nome Check Pack, a versão v0.2.12 e o estado dos componentes 53 total · 53 running](https://raw.githubusercontent.com/PerryLink/dsh-check-pack/main/docs/assets/dsh-check-pack-plugins-card-2026-12-13.png)

*Esta imagem é uma captura real da interface web do DSH, não um render; as imagens anteriores continuam sendo mockups ilustrativos.*

## Instalação em três passos

1. **Instalar** (escolha um canal):

   ```sh
   # canal npm (versões publicadas)
   dsh plugin --profile web add dsh-check-pack
   # canal git (main mais recente; equivale a git+https://github.com/PerryLink/dsh-check-pack.git)
   dsh plugin --profile web add github:PerryLink/dsh-check-pack
   # canal tarball: npm pack neste repositório e depois
   dsh plugin --profile web add ./dsh-check-pack-<version>.tgz
   ```

   > Segundo o registro deste repositório: o npm deixa as versões novas em aprovação 2FA; se `npm view dsh-check-pack version` não mostrar a versão mais recente, use primeiro o canal git.

2. **Configuração mínima**: nenhuma. A camada de bundle insere as 53 linhas com os padrões de cada verificador; para ajustar um deles, mude as chaves no README dele — este pacote não tem nada para configurar.

3. **Verificar que entrou em vigor**:

   ```sh
   dsh --profile web --dump-config | grep -A1 'id: dsh-aqua-input-check'
   ```

   Ver qualquer linha de verificador da suíte significa que a camada de bundle foi expandida. Você também pode rodar a porta de consistência neste repositório:

   ```sh
   node verify.mjs
   # => suite OK: 53 rows, 53 dependencies
   ```

**Desinstalar**: `dsh plugin --profile web remove dsh-check-pack` remove a linha da suíte; os verificadores que você instalou separadamente precisam do próprio `remove`.

## Instalação por domínio

A instalação da suite completa é a entrada opcional para tudo (ver a secção anterior): um comando instala os 53 verificadores. Se só lhe interessa um campo, use o instalador por domínio — percorre a tabela de membros de `packs/packs.json` e as versões exatas de `checkers.json`, e executa uma instalação de bundle real (`dsh plugin add`, que escreve a seleção de bundles do perfil e aplica o patch Cordis) para cada membro:

```sh
./install-pack.sh --list                        # lista os dez domínios e os seus membros
./install-pack.sh --pack legal                  # instala apenas os 5 membros de conformidade jurídica
./install-pack.sh --pack finance --profile web  # escolhe um perfil (por omissão $DSH_PROFILE ou web)
./install-pack.sh                               # sem --pack: continua a instalar os 53
```

Windows PowerShell:

```powershell
.\install-pack.ps1 --list
.\install-pack.ps1 --pack tender
```

| Domínio | O que cobre | Membros | Quantidade |
|---|---|---|---|
| `legal` Jurídico e conformidade | contratos, litígios, provas, citações legais e conformidade de exportação | `dsh-contract-stance`, `dsh-evidence-check`, `dsh-export-ctl-check`, `dsh-lawcite-adapter`, `dsh-pleading-draft` | 5 |
| `finance` Finanças e comércio | alfândega, classificação, origem, cartas de crédito, avaliação de custos e registos ferroviários | `dsh-customs-doc-check`, `dsh-demurrage-ledger`, `dsh-forecast-penalty`, `dsh-hs-classify`, `dsh-lc-doc-check`, `dsh-origin-rvc-check`, `dsh-railway-window`, `dsh-warranty-calc` | 8 |
| `tender` Concursos e licitações | conformidade de propostas, qualificação, extratos de cláusulas, matrizes de pontuação e prazos de impugnação | `dsh-bid-ca-precheck`, `dsh-bid-qual-check`, `dsh-protest-deadline`, `dsh-tender-extract`, `dsh-tender-matrix` | 5 |
| `research` Investigação e ensino | candidaturas a financiamento, respostas a revisores, avaliação letiva e desenvolvimento de capacidades | `dsh-essay-rubric-check`, `dsh-learning-gap-check`, `dsh-nsfc-form-check`, `dsh-paper-doc-adapter`, `dsh-review-reply-check` | 5 |
| `gongwen` Documentos oficiais e governo | formatação de documentos oficiais, prazos de circulação, arquivo, relatórios de políticas e licenças | `dsh-archive-check`, `dsh-gongwen-flow-check`, `dsh-gongwen-word-check`, `dsh-permit-report-check`, `dsh-policy-brief-draft` | 5 |
| `hse` Segurança e emergências | produtos químicos perigosos, riscos ocultos, planos de emergência, simulacros, licenças de trabalho e EPI | `dsh-aqua-input-check`, `dsh-drill-script-check`, `dsh-emergency-plan`, `dsh-hazchem-check`, `dsh-hidden-risk-map`, `dsh-power-loss-split`, `dsh-power-ticket-check`, `dsh-safety-brief-check` | 8 |
| `construction` Construção | guias de AIA, HAZOP, registos de fiscalização, solo/águas subterrâneas e planos de proteção laboral | `dsh-eia-guide-check`, `dsh-guard-plan-qc`, `dsh-hazplan-check`, `dsh-site-log-check`, `dsh-soilwater-check` | 5 |
| `quality` Qualidade e fabricação | FMEA, PPAP, SPC, revisão em direto, cadeias documentais de projeto e liquidação de reparações | `dsh-fmea-table-check`, `dsh-ota-review-check`, `dsh-pipeline-check`, `dsh-ppap-check`, `dsh-repair-order-qc`, `dsh-spc-gbt-adapter` | 6 |
| `medical` Registos médicos | capas de processos clínicos, registos de enfermagem e pares de codificação CID | `dsh-icd-rule-check`, `dsh-medrec-qc`, `dsh-nurse-record-check` | 3 |
| `governance` Governação e procedimentos | decisões maiores, sincronização de procedimentos e autoverificações do pacote de regras | `dsh-rulefile-check`, `dsh-soe-decision-check`, `dsh-sop-sync-check` | 3 |

`packs/packs.json` é a única fonte de verdade da tabela de membros por domínio; `node scripts/check-domain-packs.mjs` verifica que cada membro vem dos 53 verificadores atuais, que nenhum membro aparece em dois domínios, que cada domínio tem 3–8 membros e que os instaladores e esta secção continuam de acordo com essa tabela. O pacote está marcado como opt-in no roster por omissão do `dsh-kit`: uma instalação por omissão não traz os 53 verificadores; só um `--include-checkers` explícito ou instalar este pacote traz a suite completa.

## Capacidades principais

- **Um comando, 53 verificadores** — sem `add` um por um: um `insert` em `cordis.patch.yml` traz as 53 linhas, então instalar um pacote instala a suíte inteira.
- **Versões exatas fixadas** — as 53 dependências do `package.json` são versões exatas; `checkers.json` registra os mesmos `id` / `name` / `version`, e `verify.mjs` mantém os três em acordo.
- **Apenas ponto de entrada, sem julgamento** — este pacote não tem código de verificação e nunca lê nem grava documentos de negócio; regras, severidades e redação dos relatórios pertencem a cada verificador e não mudam aqui.
- **Sem capacidades nem registros** — `dsh.capabilities` é um array vazio: sem ferramentas, comandos, serviços, eventos ou rotas HTTP; apenas as linhas inseridas do bundle.
- **Manifestos regeneráveis** — `node build.mjs` pode reconstruir as dependências, o `cordis.patch.yml` e o `checkers.json` a partir de `../../checkers` no workspace; esse diretório não existe no repositório independente, então a regeneração é opcional.
- **Verificação noturna do upstream** — `checkers-nightly.yml` clona os 53 repositórios de verificadores todos os dias às 18:00 UTC e roda `pnpm run typecheck` e `pnpm test`; `ci.yml` roda `node verify.mjs` e `npm pack --dry-run` no Node 22.

## Configuração

Este pacote não registra chaves de configuração nem tem um `Config` do Schemastery: a única coisa que faz é inserir 53 linhas cujo `id` / `name` são os nomes dos pacotes dos verificadores, com `config` vazio para que cada um use seus padrões. Para ajustar parâmetros, vá ao README do verificador correspondente (por exemplo `rulesFile`, `disabledRules`, `onlyRules` e `timeoutMs` em [`dsh-aqua-input-check`](https://github.com/PerryLink/dsh-aqua-input-check)); essas chaves pertencem aos verificadores, não a este pacote.

Campos do manifesto deste pacote:

| Campo | Valor | Significado |
|---|---|---|
| `dsh.manifestVersion` | `1` | versão do manifesto de bundle |
| `dsh.bundle.patch` | `./cordis.patch.yml` | patch de bundle aplicado na instalação |
| `dsh.capabilities` | `[]` | não solicita nenhuma capacidade do host |
| `engines.dsh` | `>=0.2.1-0 <0.4.0-0 || >=0.2.3-0 <0.4.0-0` | faixa do runtime |
| `engines.node` | `^22.19.0 \|\| >=24.0.0` | faixa do Node |
| `dependencies` | 53 versões exatas | membros da suíte e versões fixadas |

<details>
<summary>Manifesto completo da suíte (53 membros, copiados literalmente de checkers.json)</summary>

| Pacote | Versão |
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
<summary>Ainda preciso instalar os 53 verificadores um por um?</summary>

Não. Os 53 pacotes são dependências do `dsh-check-pack`, resolvidos na instalação, e a camada de bundle insere as 53 linhas do Cordis de uma vez. Você ainda pode instalar um verificador separadamente: ele mantém seu nome npm e sua versão, e o que você instalou à parte precisa do próprio `remove` ao desinstalar este pacote.

</details>

<details>
<summary>Por que o npm não me dá a versão mais recente?</summary>

Segundo o registro deste repositório, o npm deixa as versões novas em aprovação 2FA. Até essa aprovação sair, use o canal git: `dsh plugin --profile web add github:PerryLink/dsh-check-pack`. A versão que está no npm agora é `0.2.18`; confira com `npm view dsh-check-pack version`.

</details>

<details>
<summary>Desinstalar remove os 53 verificadores?</summary>

`remove dsh-check-pack` remove a linha da suíte; este pacote e os 53 verificadores são pacotes npm independentes. Se você instalou um verificador separadamente, remova-o separadamente; se sobrar uma linha de verificador depois de remover a suíte, verifique primeiro se é a que você mesmo instalou.

</details>

<details>
<summary>Esses verificadores dão um veredito de conforme / não conforme?</summary>

Não. Cada verificador apenas lista as diferenças que consegue apontar dentro do material (qual linha, qual coluna, o que falta, como completar), não emite conclusão jurídica, médica ou aduaneira e não atribui responsabilidade; a conclusão fica com o revisor. Este pacote apenas instala os verificadores e não muda a redação dos relatórios.

</details>

<details>
<summary>As 53 versões podem divergir sozinhas?</summary>

Não há divergência automática do upstream. Um `dsh-check-pack` publicado fixa as 53 versões no `package.json`; `checkers.json` e `cordis.patch.yml` registram o mesmo conjunto, e `verify.mjs` verifica que os três coincidem (53 linhas / 53 dependências). Depois de um lançamento upstream é preciso regenerar com `node build.mjs` e publicar este pacote para acompanhar; `checkers-nightly.yml` verifica toda noite se os repositórios upstream ainda passam em typecheck e test.

</details>

## Limites de segurança

- **Sem julgamento.** Este pacote e os verificadores que ele instala apenas apontam diferenças: não emitem conclusão jurídica, médica ou aduaneira, e um relatório não é prova de conformidade.
- **Escopo limitado.** Apenas documentos do domínio chinês (comércio, alfândega, licitações, HSE, medicina, jurídico, governo, manufatura); documentos fora desse escopo não são prometidos.
- **Este pacote não toca dados.** Ele inclui apenas um manifesto, um patch de bundle e arquivos de manifesto, sem código em tempo de execução: não lê documentos, não faz requisições de rede, não grava arquivos e não registra ferramentas ou comandos; `dsh.capabilities` está vazio.
- **O ponto de entrada não muda o comportamento dos membros.** Cada verificador decide seu pacote de regras, suas severidades e seu aviso legal; instalar este pacote não afrouxa nem endurece nenhuma regra.

## Limitações conhecidas

- **A versão da suíte é um instantâneo do lançamento.** As 53 dependências são fixadas no lançamento; correções upstream não entram em um pacote já publicado: é preciso regenerar e publicar este pacote para acompanhar.
- **Os lançamentos no npm passam por aprovação 2FA.** Segundo o registro deste repositório, uma versão nova pode ficar na aprovação 2FA do npm; só o canal git entrega o main mais recente.
- **O DSH tem uma janela de idade de publicação.** A política de cadeia de suprimentos do pnpm no DSH (`minimumReleaseAge`) não instala automaticamente uma versão publicada há pouco tempo, então `dsh plugin add dsh-check-pack` pode resolver para a versão anterior. Fixe a versão exata (`dsh plugin --profile <name> add dsh-check-pack@<version>`) ou espere a janela passar.
- **Não tem configuração própria.** Você não pode ligar ou desligar um verificador nem mudar uma severidade daqui; configure no README daquele verificador, ou instale apenas os que precisar.
- **Regenerar exige o workspace.** `build.mjs` lê `../../checkers`; um clone independente do GitHub não tem esse diretório, então `verify.mjs` confere os manifestos commitados por padrão e a regeneração automática só acontece no workspace (`CHECK_BUILD=1` e o diretório presente).
- **A verificação do upstream é assíncrona.** `checkers-nightly.yml` roda uma vez por noite e informa o estado dos repositórios upstream naquele dia; não muda o que um pacote publicado contém.
- **O nome antigo está obsoleto.** `@perrylink/dsh-checkers` é o nome anterior; não o instale: use `dsh-check-pack` no npm.

## Interoperabilidade com outros plugins DSH

- **Somente insert, nunca sobrescreve.** Cada linha do `cordis.patch.yml` é um `insert`; nunca sobrescreve o `config` de uma linha integrada nem de outro plugin. Os 53 ids são nomes de pacotes `dsh-*`.
- **Não registra nenhuma superfície.** Este pacote não tem código em tempo de execução: não fornece service key, não registra ferramenta / comando / slot de cliente / prefixo `webServer` e não modifica nenhum objeto global.
- **Os membros continuam independentes.** Os 53 verificadores são pacotes npm independentes que declaram suas próprias dependências e capacidades; este pacote não faz proxy das ferramentas deles nem muda como se registram.
- **Desinstalar é local.** `remove dsh-check-pack` remove apenas a linha da suíte e o pacote; não toca nas linhas de outros plugins nem apaga a configuração de ninguém.

## Compatibilidade

| Dimensão | Estado |
|---|---|
| Harness | DSH `>=0.2.1-0 <0.4.0-0 || >=0.2.3-0 <0.4.0-0` (`engines.dsh`); versão do manifesto de bundle `1` |
| Node | `^22.19.0 \|\| >=24.0.0` |
| Plataformas | Onde o DSH rodar (sem código nativo, sem requisições de rede) |
| Nome do pacote | `dsh-check-pack` no npm; o anterior `@perrylink/dsh-checkers` está obsoleto |
| Versão npm | `0.2.18` |

## Ecossistema e qualidade

- [Espelho no Gitee](https://gitee.com/perrylink/dsh-check-pack) (espelho sincronizado; o GitHub é o canônico)
- [Página do plugin no dshfind](https://dshfind.com/plugins/PerryLink/dsh-check-pack) (instalações e ranking)
- [Página do pacote no npm](https://www.npmjs.com/package/dsh-check-pack) (versão e árvore de dependências)
- [Fluxo de CI](https://github.com/PerryLink/dsh-check-pack/actions/workflows/ci.yml) (`node verify.mjs` + `npm pack --dry-run`)
- [checkers-nightly](https://github.com/PerryLink/dsh-check-pack/actions/workflows/checkers-nightly.yml) (typecheck + test de cada upstream toda noite)
- [Base de conhecimento do ecossistema](https://perrylink.github.io/dsh-plugin-guide/): guia de desenvolvimento de plugins · dados de seleção · critérios de manutenção

## Desenvolvimento

```sh
node verify.mjs              # 53 linhas / 53 dependências / versões em acordo; igual ao CI
node scripts/check-domain-packs.mjs   # dez pacotes de domínio: membros existentes, sem duplicados, 3–8 cada, instaladores/README de acordo
node build.mjs               # regenera os três manifestos (só no workspace: ../../checkers)
npm pack --dry-run           # inspeciona o conteúdo publicado (o CI também roda)
python scripts/gen-readme-assets.py   # regenera as imagens (Python + Pillow)
```

Sem etapa de build nem dependências em tempo de execução: o pacote contém apenas um manifesto, um patch e arquivos de manifesto, e `verify.mjs` / `build.mjs` usam só módulos nativos do Node. `build.mjs` lê o `package.json` e o `cordis.patch.yml` dos 53 verificadores em `../../checkers` e reescreve as dependências do `package.json`, o `cordis.patch.yml` e o `checkers.json`; um clone independente não tem esse diretório, então regenerar é opcional.

Estrutura:

| Caminho | Função |
|---|---|
| `package.json` | metadados npm + 53 dependências exatas + manifesto de bundle |
| `cordis.patch.yml` | as 53 linhas inseridas na instalação (gerado) |
| `checkers.json` | lista `id` / `name` / `version` dos 53 verificadores (gerada) |
| `packs/packs.json` | tabela de membros dos dez pacotes de domínio: legal / finance / tender / research / gongwen / hse / construction / quality / medical / governance |
| `install-pack.sh` / `install-pack.ps1` | instalador por domínio: `--pack` instala um domínio, `--list` os lista, por padrão instala tudo |
| `scripts/check-domain-packs.mjs` | porta de consistência da tabela de membros por domínio |
| `build.mjs` | reconstrói os três arquivos acima a partir de `../../checkers` |
| `verify.mjs` | porta de consistência: 53 / 53 / 53 + versões em acordo |
| `.github/workflows/ci.yml` | verify + pack dry-run no Node 22 |
| `.github/workflows/checkers-nightly.yml` | typecheck + test de cada upstream toda noite |
| `scripts/gen-readme-assets.py` | gera o diagrama de fluxo claro/escuro em `docs/assets/` |
| `docs/assets/` | imagens do README |

Topics: `dsh-plugin`, `dsh-bundle`

## Família e agradecimentos

Este projeto faz parte da família de plugins do DeepSeek Harness da [PerryLink](https://github.com/PerryLink) (todos Apache-2.0). Se esta suíte for útil, **uma estrela ajuda a próxima pessoa a encontrá-la**; nada é desbloqueado por isso.

- [@PerryLink](https://github.com/PerryLink) — criador e mantenedor: o manifesto da suíte de 53 verificadores, a camada de bundle, as portas `build.mjs` / `verify.mjs`, a verificação noturna do upstream e a documentação em cinco idiomas.

<details>
<summary>Expandir todos os plugins</summary>

| Plugin | Estado |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 RETIRADO — ver o README do repositório |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 CONGELADO — ver o README do repo |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 CONGELADO — ver o README do repositório |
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
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 CONGELADO — ver o README do repo |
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
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 CONGELADO — ver o README do repo |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 RETIRADO — ver o README do repositório |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 RETIRADO — ver o README do repositório |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>

## Licença

[LICENSE](LICENSE) (Apache License 2.0) © 2026 dsh-check-pack contributors

<p align="center"><sub>Apache-2.0 · Plugin da comunidade, sem afiliação com a DeepSeek.</sub></p>
