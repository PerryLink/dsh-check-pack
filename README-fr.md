# dsh-check-pack

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

Installez les 53 vérificateurs de conformité PerryLink en une seule commande — une couche bundle insère d'un coup 53 lignes Cordis à versions exactes, ou installez à la carte selon 10 domaines métier.

![Carte installée de dsh-check-pack dans DSH Web UI](docs/assets/dsh-check-pack-plugins-card-2026-12-13.png)


### Premier essai après installation

> Utilisez dsh-check-pack pour effectuer un contrôle rapide de l'espace de travail courant et produire un résumé structuré.

## Présentation

`dsh-check-pack` est le point d'entrée de la suite DeepSeek Harness (DSH) dédiée aux vérifications documentaires en Chine (commerce extérieur, douanes, appels d'offres, HSE, médical, juridique, secteur public, industrie ; anciennement `@perrylink/dsh-checkers`). Le paquet lui-même ne contient pas de logique de vérification : il monte d'un coup via `cordis.patch.yml` les 53 plugins membres verrouillés dans `checkers.json`, chacun conservant son nom npm, son jeu de règles, sa version et ses limites de configuration.

> **Installation et désinstallation** : ce paquet enregistre **0 outil conversationnel** (point d'entrée pur) ; désinstaller `dsh-check-pack` ne supprime pas automatiquement vos configurations membres personnalisées ou installées séparément. Si vous ne visez qu'un domaine, utilisez plutôt les scripts par domaine ci-dessous afin de limiter la surface d'outils de la session. Avant publication, exécutez `node verify.mjs --check-registry` pour vérifier que les 53 paquets verrouillés sont accessibles sur le registre npm cible.

## Démarrage rapide

### 1. Installation complète (53 vérificateurs)

```bash
dsh plugin --profile <name> add dsh-check-pack
```

### 2. Installation par domaine métier (recommandée pour une équipe sectorielle)

Pour maîtriser la taille de la surface d'outils, utilisez l'installateur par domaine inclus (10 domaines définis dans `packs/packs.json`) :

```bash
./install-pack.sh --list
./install-pack.sh --pack legal --profile web
```

Windows PowerShell :

```powershell
.\install-pack.ps1 --list
.\install-pack.ps1 --pack tender
```

## Installation par domaine

| Domaine | Nom | Vérificateurs membres | Nombre |
|---|---|---|---|
| `legal` | Conformité juridique | `dsh-contract-stance`, `dsh-evidence-check`, `dsh-export-ctl-check`, `dsh-lawcite-adapter`, `dsh-pleading-draft` | 5 |
| `finance` | Finance & commerce | `dsh-customs-doc-check`, `dsh-demurrage-ledger`, `dsh-forecast-penalty`, `dsh-hs-classify`, `dsh-lc-doc-check`, `dsh-origin-rvc-check`, `dsh-railway-window`, `dsh-warranty-calc` | 8 |
| `tender` | Appels d'offres | `dsh-bid-ca-precheck`, `dsh-bid-qual-check`, `dsh-protest-deadline`, `dsh-tender-extract`, `dsh-tender-matrix` | 5 |
| `research` | Recherche & enseignement | `dsh-essay-rubric-check`, `dsh-learning-gap-check`, `dsh-nsfc-form-check`, `dsh-paper-doc-adapter`, `dsh-review-reply-check` | 5 |
| `gongwen` | Administration & actes | `dsh-archive-check`, `dsh-gongwen-flow-check`, `dsh-gongwen-word-check`, `dsh-permit-report-check`, `dsh-policy-brief-draft` | 5 |
| `hse` | Sécurité & urgence (HSE) | `dsh-aqua-input-check`, `dsh-drill-script-check`, `dsh-emergency-plan`, `dsh-hazchem-check`, `dsh-hidden-risk-map`, `dsh-power-loss-split`, `dsh-power-ticket-check`, `dsh-safety-brief-check` | 8 |
| `construction` | Ingénierie & BTP | `dsh-eia-guide-check`, `dsh-guard-plan-qc`, `dsh-hazplan-check`, `dsh-site-log-check`, `dsh-soilwater-check` | 5 |
| `quality` | Qualité & industrie | `dsh-fmea-table-check`, `dsh-ota-review-check`, `dsh-pipeline-check`, `dsh-ppap-check`, `dsh-repair-order-qc`, `dsh-spc-gbt-adapter` | 6 |
| `medical` | Dossiers médicaux | `dsh-icd-rule-check`, `dsh-medrec-qc`, `dsh-nurse-record-check` | 3 |
| `governance` | Gouvernance & procédures | `dsh-rulefile-check`, `dsh-soe-decision-check`, `dsh-sop-sync-check` | 3 |

### 3. Vérifier l'activation

```bash
# macOS / Linux
dsh --profile <name> --dump-config | grep -A1 'id: dsh-aqua-input-check'
# Windows PowerShell
dsh --profile <name> --dump-config | Select-String 'id: dsh-aqua-input-check' -Context 0,1
node verify.mjs
```


### Installer depuis le marché DSH Desktop

Tous les plugins PerryLink sont consultables dans le marché intégré de DSH Desktop : **Marché → Sources → Ajouter une source → Coller** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ Sélectionner**. L'installation reste soumise à la vérification d'identité npm du marché et à votre confirmation.

## Capacités clés

- **53 vérificateurs en une commande** : une seule couche `insert` dans `cordis.patch.yml` écrit les 53 lignes Cordis sans installation manuelle paquet par paquet.
- **Verrouillage exact sur trois sources** : dépendances de `package.json`, lignes de `cordis.patch.yml` et table `checkers.json` sont strictement synchronisées et contrôlées par `node verify.mjs`.
- **Installation sélective sur 10 domaines** : `install-pack.sh` / `install-pack.ps1` et `packs/packs.json` permettent d'installer indépendamment `legal`, `finance`, `tender`, `research`, `gongwen`, `hse`, `construction`, `quality`, `medical` ou `governance`.
- **Point d'entrée non intrusif** : ne modifie ni les règles ni le format de rapport d'aucun vérificateur membre.

## Fonctionnement

Lors de l'installation de `dsh-check-pack`, DSH résout les 53 dépendances exactes de `package.json` et applique `cordis.patch.yml` pour déployer les 53 lignes par défaut dans le profil cible ; avec les scripts par domaine, `dsh plugin add` est appelé membre par membre selon `packs/packs.json`.

![Schéma d'architecture et de vérification de dsh-check-pack](docs/assets/dsh-check-pack-flow-v5-light.svg)

## Commandes, outils et interfaces

Ce paquet n'enregistre pas lui-même d'outils conversationnels ou de sous-commandes CLI ; il fournit les scripts suivants :

| Script / Manifeste | Rôle |
|---|---|
| `install-pack.sh` / `install-pack.ps1` | Liste les 10 domaines ou installe un sous-ensemble via `--pack <domain>` |
| `verify.mjs` | Vérifie la stricte concordance des 53 entrées et versions entre `package.json`, `cordis.patch.yml` et `checkers.json` |
| `scripts/check-domain-packs.mjs` | Vérifie que les 10 domaines de `packs/packs.json` sont sans doublon (3 à 8 membres chacun) et inclus dans l'ensemble des 53 membres |

La correspondance complète des 10 domaines figure dans [docs/configuration.md](docs/configuration.md).

## Configuration

`dsh-check-pack` ne déclare aucun `Config` Schemastery propre ; les 53 lignes de `cordis.patch.yml` utilisent la configuration par défaut de chaque membre. Pour personnaliser `rulesFile`, `disabledRules`, `onlyRules` ou `timeoutMs` sur un vérificateur précis, surchargez sa section par `id` selon le `docs/configuration.md` de son dépôt. Voir [docs/configuration.md](docs/configuration.md) pour les champs du manifeste et les packs par domaine.

## Limites de sécurité, permissions et restrictions connues

- **Zéro code métier et zéro réseau** : ne contient que des manifestes statiques et scripts d'installation ; n'effectue aucune requête réseau ni lecture de documents métier à l'exécution.
- **Versions figées sans dérive automatique** : une nouvelle version amont d'un vérificateur n'est pas tirée automatiquement ; attendez une nouvelle publication verrouillée de la suite ou mettez à jour ce membre séparément.
- **Surface d'outils dans le contexte** : installer les 53 vérificateurs expose de nombreux outils ; privilégiez l'installation par domaine si vous travaillez sur un seul secteur.
- **Signalement littéral uniquement** : chaque vérificateur ne relève que des écarts textuels internes et ne rend aucun avis juridique, médical ou douanier.

## Compatibilité

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` · Node.js `>=24.9.0 <25 || >=26.13.1` · Inclut 53 dépendances de vérificateurs à version exactement verrouillée
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> Téléchargements npm cumulés : **3,049** (du 2026-11-02 au 2026-12-21, [vérification API officielle](https://api.npmjs.org/downloads/point/2026-11-02:2026-12-21/dsh-check-pack) ; comptage officiel npm incluant CI/miroirs/robots)
<!-- /automd:npm-downloads -->

## Aller plus loin

- Si vous maintenez un miroir local des vérificateurs dans votre espace de travail, exécutez `node build.mjs` pour régénérer dépendances, patch et `checkers.json` depuis `../../checkers`.
- Dans `perrylink-dsh-kit`, ce paquet est opt-in explicite (`--include-checkers` ou installation séparée) afin de garder un environnement par défaut léger.
- Pour désinstaller la suite : `dsh plugin --profile <name> remove dsh-check-pack` (les membres installés séparément auparavant doivent être retirés individuellement).

## FAQ

**Q : J'avais installé `@perrylink/dsh-checkers`, comment migrer ?**
R : `@perrylink/dsh-checkers` est obsolète et renommé en `dsh-check-pack` ; supprimez l'ancien paquet puis installez `dsh-check-pack`.

**Q : Si je n'ai besoin que des vérificateurs d'appels d'offres ou juridiques, dois-je installer les 53 ?**
R : Non. Lancez `./install-pack.sh --pack tender` (ou `legal`) pour n'installer que les 5 membres de ce domaine.

**Q : Comment désactiver une règle précise dans un vérificateur après installation ?**
R : Surchargez `disabledRules` ou `onlyRules` sous l'`id` de ce vérificateur dans votre profil actif, sans modifier `dsh-check-pack`.

## Écosystème et interopérabilité

- Regroupe les 53 vérificateurs sectoriels PerryLink couvrant 10 domaines de conformité et de revue documentaire en chinois.
- Parcourez l'ensemble des 99 plugins PerryLink (y compris gelés/retirés) dans [docs/family.md](docs/family.md).

## Développement et licence

```bash
node verify.mjs
node scripts/check-domain-packs.mjs
```

Publié sous licence [Apache-2.0](LICENSE).

<!-- automd:footer -->
