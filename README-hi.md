<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-check-pack/main/docs/assets/dsh-check-pack-hero-en-dark.webp">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-check-pack/main/docs/assets/dsh-check-pack-hero-en-light.webp" width="100%" alt="dsh-check-pack बैनर: बाईं ओर प्लगइन का नाम, मूल्य की दो पंक्तियाँ और पाद; दाईं ओर एक-पंक्ति का इंस्टॉल कमांड, सटीक वर्शन वाले तीन असली सदस्य, और एक ही bundle कार्ड में तब्दील होती सदस्य-कार्डों की गड्डी — उसमें package.json, cordis.patch.yml और checkers.json तीनों में 53-53 प्रविष्टियाँ, capabilities खाली और कोई रनटाइम कोड नहीं; दाईं ओर verify सील और नीचे आठ कवर किए गए क्षेत्र">
</picture>

# dsh-check-pack

**एक ही कमांड से PerryLink के 53 अनुपालन जाँचकर्ता इंस्टॉल करें — एक bundle परत एक साथ 53 Cordis पंक्तियाँ जोड़ती है।**

चीनी दस्तावेज़ जाँच (व्यापार, सीमा शुल्क, निविदा, HSE, चिकित्सा, कानून, सरकार, विनिर्माण) के लिए सूट प्रवेश बिंदु: हर जाँचकर्ता अपना npm नाम, नियम पैक और संस्करण रखता है; यह पैकेज केवल उन्हें साथ लाता है।

अंतिम सत्यापन: DeepSeek Harness `dsh-v0.3.0-rc.4` (2026-12-19).

[इंस्टॉल](#तीन-चरणों-में-शुरुआत) · [कॉन्फ़िगरेशन](#कॉन्फ़िगरेशन) · [FAQ](#faq) · [3–5 मिनट का डेमो](https://github.com/PerryLink/dsh-check-pack/blob/main/docs/DEMO.md) · [简体中文](README.md) · [English](README-en.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

[![License](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE)
[![DSH](https://img.shields.io/badge/DSH-%E2%89%A50.2.1%20%3C0.4.0-4B67B4?style=flat-square&labelColor=2B3245)](#संगतता)
[![npm](https://img.shields.io/npm/v/dsh-check-pack?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-check-pack)
[![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-check-pack/ci.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-check-pack/actions/workflows/ci.yml)
[![Node](https://img.shields.io/badge/node-%5E22.19%20%7C%7C%20%3E%3D24-339933?style=flat-square&labelColor=2B3245)](#संगतता)

[![Stars](https://img.shields.io/github/stars/PerryLink/dsh-check-pack?style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-check-pack/stargazers)
[![npm downloads](https://img.shields.io/npm/dm/dsh-check-pack?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-check-pack)
[![dshfind](https://dshfind.com/api/badge/PerryLink/dsh-check-pack?metric=downloads)](https://dshfind.com/plugins/PerryLink/dsh-check-pack?ref=badge)
[![Gitee](https://img.shields.io/badge/Gitee-mirror-C71D23?style=flat-square&labelColor=2B3245&logo=gitee)](https://gitee.com/perrylink/dsh-check-pack)

```sh
dsh plugin --profile <name> add dsh-check-pack
```

</div>

<sub>समुदाय प्लगइन, DeepSeek से संबद्ध नहीं। आधिकारिक रेपो: <https://github.com/PerryLink/dsh-check-pack> (Gitee प्रतिबिंब है)।</sub>

## यह क्या है

`dsh-check-pack` वह सूट प्रवेश बिंदु है जो **PerryLink के 53 अनुपालन जाँचकर्ताओं** को एक ही कमांड से इंस्टॉल करता है। इसमें अपनी कोई जाँच लॉजिक नहीं है: साथ भेजा गया `cordis.patch.yml` एक bundle परत है जो इंस्टॉल के समय 53 Cordis पंक्तियाँ `insert` करता है और हर जाँचकर्ता को `checkers.json` में तय संस्करण पर सक्रिय प्रोफ़ाइल से जोड़ता है।

निर्भरताओं की सूची ही सदस्य-सूची है — 53 `dsh-*` पैकेज, सटीक संस्करणों पर। हर जाँचकर्ता अपना npm नाम, नियम पैक, README और संस्करण रखता है; अपडेट और कॉन्फ़िगरेशन उसी की ओर होते हैं। यह पैकेज पहले अप्रचलित [`@perrylink/dsh-checkers`](https://www.npmjs.com/package/@perrylink/dsh-checkers) था; अब इसका नाम `dsh-check-pack` है, इसे नए नाम से इंस्टॉल करें।

दायरा चीनी दस्तावेज़ हैं: व्यापार, सीमा शुल्क, निविदा, HSE, चिकित्सा, कानून, सरकार, विनिर्माण। हर जाँचकर्ता केवल सामग्री के भीतर के अंतर बताता है और **कानूनी, चिकित्सीय या सीमा शुल्क निर्णय कभी नहीं देता**; निष्कर्ष समीक्षक के पास रहता है।

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-check-pack/main/docs/assets/dsh-check-pack-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-check-pack/main/docs/assets/dsh-check-pack-flow-v5-light.svg" width="100%" alt="dsh-check-pack संरचना: बाईं ओर सटीक वर्शन वाले आठ सदस्य-पैकेज मध्य के एक bundle कार्ड में सिकुड़ते हैं — package.json की निर्भरताएँ, cordis.patch.yml की 53 insert पंक्तियाँ और checkers.json की 53 id/name/version प्रविष्टियाँ — नीचे node verify.mjs द्वार जाँचता है कि तीनों गिनतियाँ एक हैं, मेल न खाने पर throw; दाईं ओर वही bundle patch Cordis profile की 53 insert पंक्तियों में फैलता है; नीचे की बिंदुदार वापसी बताती है कि प्रकाशित पैकेज अपने आप upstream से नहीं बदलता — दोबारा build और publish करना होता है; पाद में आठ कवर किए गए क्षेत्र हैं">
</picture>

![dsh-check-pack का इलस्ट्रेटिव टर्मिनल-आउटपुट रेंडर](https://raw.githubusercontent.com/PerryLink/dsh-check-pack/main/docs/assets/dsh-check-pack-demo.gif)

*इस रिपॉज़िटरी के इलस्ट्रेटिव मॉकअप का एनिमेटेड रीप्ले (2026-11-21)।*

**DSH वेब UI का वास्तविक स्क्रीनशॉट** (2026-12-13 को अलग `DSH_HOME` में `dsh plugin --profile web add` से इस पैकेज को इंस्टॉल करके `dsh web` से कैप्चर किया गया: Plugins → Installed प्लगइन विवरण पृष्ठ, जिसमें नाम, संस्करण और कंपोनेंट स्थिति `53 total · 53 running` दिखती है):

![dsh-check-pack का वास्तविक DSH वेब UI स्क्रीनशॉट: Plugins → Installed प्लगइन विवरण पृष्ठ, जिसमें नाम Check Pack, संस्करण v0.2.12 और कंपोनेंट स्थिति 53 total · 53 running दिखती है](https://raw.githubusercontent.com/PerryLink/dsh-check-pack/main/docs/assets/dsh-check-pack-plugins-card-2026-12-13.png)

*यह छवि DSH वेब UI का वास्तविक स्क्रीनशॉट है, रेंडर नहीं; ऊपर की पुरानी छवियाँ इलस्ट्रेटिव मॉकअप ही हैं।*

## तीन चरणों में शुरुआत

1. **इंस्टॉल करें** (एक चैनल चुनें):

   ```sh
   # npm चैनल (प्रकाशित संस्करण)
   dsh plugin --profile web add dsh-check-pack
   # git चैनल (नवीनतम main; git+https://github.com/PerryLink/dsh-check-pack.git के बराबर)
   dsh plugin --profile web add github:PerryLink/dsh-check-pack
   # tarball चैनल: इस रेपो में npm pack के बाद
   dsh plugin --profile web add ./dsh-check-pack-<version>.tgz
   ```

   > इस रेपो के रिकॉर्ड के अनुसार: npm नई संस्करणों को 2FA स्वीकृति के लिए रोकता है; यदि `npm view dsh-check-pack version` नवीनतम संस्करण न दिखाए, तो पहले git चैनल इस्तेमाल करें।

2. **न्यूनतम कॉन्फ़िगरेशन**: कोई नहीं। bundle परत सभी 53 पंक्तियाँ हर जाँचकर्ता के डिफ़ॉल्ट के साथ जोड़ती है; किसी एक को बदलना हो तो उसके अपने README में उसकी कुंजियाँ बदलें — इस पैकेज में कॉन्फ़िगर करने को कुछ नहीं है।

3. **प्रभावी हुआ सत्यापित करें**:

   ```sh
   dsh --profile web --dump-config | grep -A1 'id: dsh-aqua-input-check'
   ```

   सूट की कोई भी जाँचकर्ता पंक्ति दिखना मतलब bundle परत फैल गई। इस रेपो में consistency गेट भी चला सकते हैं:

   ```sh
   node verify.mjs
   # => suite OK: 53 rows, 53 dependencies
   ```

**अनइंस्टॉल**: `dsh plugin --profile web remove dsh-check-pack` सूट पंक्ति हटाता है; अलग से इंस्टॉल किए जाँचकर्ताओं के लिए अलग `remove` चाहिए।

## डोमेन के अनुसार इंस्टॉल

पूरी सूट इंस्टॉल एक वैकल्पिक सर्व-समावेशी प्रवेश है (पिछला खंड देखें): एक कमांड से सभी 53 चेकर इंस्टॉल हो जाते हैं। अगर आपको केवल एक क्षेत्र में दिलचस्पी है, तो प्रति-डोमेन इंस्टॉलर इस्तेमाल करें — यह `packs/packs.json` की सदस्य तालिका और `checkers.json` के सटीक संस्करणों के अनुसार हर सदस्य के लिए वास्तविक bundle इंस्टॉल (`dsh plugin add`, जो profile का bundle चयन लिखता है और Cordis patch लागू करता है) चलाता है:

```sh
./install-pack.sh --list                        # दस डोमेन और उनके सदस्य सूचीबद्ध करें
./install-pack.sh --pack legal                  # केवल कानूनी-अनुपालन के 5 सदस्य इंस्टॉल करें
./install-pack.sh --pack finance --profile web  # profile चुनें (डिफ़ॉल्ट $DSH_PROFILE या web)
./install-pack.sh                               # --pack के बिना: फिर भी सभी 53 इंस्टॉल
```

Windows PowerShell:

```powershell
.\install-pack.ps1 --list
.\install-pack.ps1 --pack tender
```

| डोमेन | विवरण | सदस्य | संख्या |
|---|---|---|---|
| `legal` कानूनी और अनुपालन | अनुबंध, मुकदमे, साक्ष्य, कानूनी उद्धरण और निर्यात अनुपालन | `dsh-contract-stance`, `dsh-evidence-check`, `dsh-export-ctl-check`, `dsh-lawcite-adapter`, `dsh-pleading-draft` | 5 |
| `finance` वित्त और व्यापार | सीमा शुल्क, वर्गीकरण, मूल, साख-पत्र, लागत मूल्यांकन और रेल माल ढुलाई बही | `dsh-customs-doc-check`, `dsh-demurrage-ledger`, `dsh-forecast-penalty`, `dsh-hs-classify`, `dsh-lc-doc-check`, `dsh-origin-rvc-check`, `dsh-railway-window`, `dsh-warranty-calc` | 8 |
| `tender` निविदा और बोली | बोली अनुपालन, योग्यता, खंड उद्धरण, स्कोरिंग मैट्रिक्स और चुनौती समय-सीमा | `dsh-bid-ca-precheck`, `dsh-bid-qual-check`, `dsh-protest-deadline`, `dsh-tender-extract`, `dsh-tender-matrix` | 5 |
| `research` अनुसंधान और शिक्षण | अनुदान आवेदन, समीक्षा उत्तर, शिक्षण मूल्यांकन और क्षमता विकास | `dsh-essay-rubric-check`, `dsh-learning-gap-check`, `dsh-nsfc-form-check`, `dsh-paper-doc-adapter`, `dsh-review-reply-check` | 5 |
| `gongwen` सरकारी दस्तावेज़ और प्रशासन | सरकारी दस्तावेज़ प्रारूप, परिचालन समय-सीमा, अभिलेखन, नीति ब्रीफ़ और अनुमतियाँ | `dsh-archive-check`, `dsh-gongwen-flow-check`, `dsh-gongwen-word-check`, `dsh-permit-report-check`, `dsh-policy-brief-draft` | 5 |
| `hse` सुरक्षा और आपातकाल | खतरनाक रसायन, छिपे जोखिम, आपातकालीन योजनाएँ, अभ्यास, कार्य परमिट और सुरक्षा उपकरण | `dsh-aqua-input-check`, `dsh-drill-script-check`, `dsh-emergency-plan`, `dsh-hazchem-check`, `dsh-hidden-risk-map`, `dsh-power-loss-split`, `dsh-power-ticket-check`, `dsh-safety-brief-check` | 8 |
| `construction` निर्माण | EIA दिशानिर्देश, HAZOP, पर्यवेक्षण लॉग, मिट्टी/भूजल और श्रम-सुरक्षा योजनाएँ | `dsh-eia-guide-check`, `dsh-guard-plan-qc`, `dsh-hazplan-check`, `dsh-site-log-check`, `dsh-soilwater-check` | 5 |
| `quality` गुणवत्ता और विनिर्माण | FMEA, PPAP, SPC, लाइव समीक्षा, परियोजना दस्तावेज़ श्रृंखला और मरम्मत निपटान | `dsh-fmea-table-check`, `dsh-ota-review-check`, `dsh-pipeline-check`, `dsh-ppap-check`, `dsh-repair-order-qc`, `dsh-spc-gbt-adapter` | 6 |
| `medical` चिकित्सा रिकॉर्ड | चिकित्सा रिकॉर्ड मुखपृष्ठ, नर्सिंग रिकॉर्ड और ICD कोडिंग जोड़े | `dsh-icd-rule-check`, `dsh-medrec-qc`, `dsh-nurse-record-check` | 3 |
| `governance` शासन और प्रक्रियाएँ | प्रमुख निर्णय, प्रक्रिया समन्वय और नियम-पैक स्व-जाँच | `dsh-rulefile-check`, `dsh-soe-decision-check`, `dsh-sop-sync-check` | 3 |

`packs/packs.json` प्रति-डोमेन सदस्य तालिका का एकमात्र स्रोत है; `node scripts/check-domain-packs.mjs` जाँचता है कि हर सदस्य मौजूदा 53 चेकर में से है, कोई सदस्य दो डोमेन में नहीं है, हर डोमेन में 3–8 सदस्य हैं, और दोनों इंस्टॉलर तथा यह खंड उस तालिका से अभी भी मेल खाते हैं। यह पैकेज `dsh-kit` के डिफ़ॉल्ट roster में opt-in के रूप में चिह्नित है: डिफ़ॉल्ट इंस्टॉल 53 चेकर नहीं लाता; केवल स्पष्ट `--include-checkers` या यह पैकेज इंस्टॉल करने से पूरी सूट आती है।

## मुख्य क्षमताएँ

- **एक कमांड, 53 जाँचकर्ता** — एक-एक `add` नहीं: `cordis.patch.yml` में एक `insert` सभी 53 पंक्तियाँ लाता है, इसलिए एक पैकेज इंस्टॉल करने से पूरा सूट आ जाता है।
- **सटीक संस्करण पिन** — `package.json` की 53 निर्भरताएँ सटीक संस्करण हैं; `checkers.json` वही `id` / `name` / `version` दर्ज करता है, और `verify.mjs` तीनों को मिलाता है।
- **केवल प्रवेश बिंदु, कोई निर्णय नहीं** — इस पैकेज में जाँच कोड नहीं है और यह व्यावसायिक दस्तावेज़ न पढ़ता है न लिखता है; नियम, गंभीरता और रिपोर्ट की भाषा हर जाँचकर्ता की अपनी हैं और यहाँ नहीं बदलतीं।
- **शून्य क्षमताएँ, शून्य पंजीकरण** — `dsh.capabilities` खाली सरणी है: कोई टूल, कमांड, सेवा, ईवेंट या HTTP रूट नहीं; केवल bundle पंक्तियाँ।
- **पुनर्जनन योग्य मैनिफ़ेस्ट** — `node build.mjs` वर्कस्पेस में `../../checkers` से निर्भरताएँ, `cordis.patch.yml` और `checkers.json` फिर बना सकता है; स्वतंत्र रेपो में वह डायरेक्टरी नहीं होती, इसलिए पुनर्जनन वैकल्पिक है।
- **रात्रि upstream जाँच** — `checkers-nightly.yml` रोज़ 18:00 UTC पर सभी 53 जाँचकर्ता रेपो क्लोन कर `pnpm run typecheck` और `pnpm test` चलाता है; `ci.yml` Node 22 पर `node verify.mjs` और `npm pack --dry-run` चलाता है।

## कॉन्फ़िगरेशन

यह पैकेज अपनी कोई कॉन्फ़िगरेशन कुंजी पंजीकृत नहीं करता और इसका Schemastery `Config` नहीं है: यह केवल 53 पंक्तियाँ जोड़ता है जिनके `id` / `name` संबंधित जाँचकर्ता के पैकेज नाम हैं, और `config` खाली रहता है ताकि हर जाँचकर्ता अपने डिफ़ॉल्ट इस्तेमाल करे। पैरामीटर बदलने के लिए संबंधित जाँचकर्ता का README देखें (जैसे [`dsh-aqua-input-check`](https://github.com/PerryLink/dsh-aqua-input-check) में `rulesFile`, `disabledRules`, `onlyRules`, `timeoutMs`) — वे कुंजियाँ जाँचकर्ताओं की हैं, इस पैकेज की नहीं।

इस पैकेज के manifest फ़ील्ड:

| फ़ील्ड | मान | अर्थ |
|---|---|---|
| `dsh.manifestVersion` | `1` | bundle manifest संस्करण |
| `dsh.bundle.patch` | `./cordis.patch.yml` | इंस्टॉल पर लागू bundle पैच |
| `dsh.capabilities` | `[]` | होस्ट से कोई क्षमता नहीं माँगता |
| `engines.dsh` | `>=0.2.1-0 <0.4.0-0 || >=0.2.3-0 <0.4.0-0` | रनटाइम सीमा |
| `engines.node` | `^22.19.0 \|\| >=24.0.0` | Node सीमा |
| `dependencies` | 53 सटीक संस्करण | सूट सदस्य और पिन किए संस्करण |

<details>
<summary>पूरा सूट मैनिफ़ेस्ट (53 सदस्य, checkers.json से शब्दशः)</summary>

| पैकेज | संस्करण |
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
<summary>क्या मुझे 53 जाँचकर्ता एक-एक करके इंस्टॉल करने होंगे?</summary>

नहीं। सभी 53 पैकेज `dsh-check-pack` की निर्भरताएँ हैं, इंस्टॉल पर हल होते हैं, और bundle परत एक साथ 53 Cordis पंक्तियाँ जोड़ती है। आप एक जाँचकर्ता अलग से भी इंस्टॉल कर सकते हैं: वह अपना npm नाम और संस्करण रखता है, और अलग से इंस्टॉल किए गए को इस पैकेज को हटाते समय अलग `remove` चाहिए।

</details>

<details>
<summary>npm मुझे नवीनतम संस्करण क्यों नहीं देता?</summary>

इस रेपो के रिकॉर्ड के अनुसार, npm नई संस्करणों को 2FA स्वीकृति के लिए रोकता है। वह स्वीकृति आने तक git चैनल इस्तेमाल करें: `dsh plugin --profile web add github:PerryLink/dsh-check-pack`। अभी npm पर संस्करण `0.2.19` है; `npm view dsh-check-pack version` से जाँचें।

</details>

<details>
<summary>क्या अनइंस्टॉल सभी 53 जाँचकर्ता हटा देता है?</summary>

`remove dsh-check-pack` सूट पंक्ति हटाता है; यह पैकेज और 53 जाँचकर्ता स्वतंत्र npm पैकेज हैं। यदि आपने कोई जाँचकर्ता अलग से इंस्टॉल किया था, उसे अलग से हटाएँ; सूट हटने के बाद भी कोई जाँचकर्ता पंक्ति दिखे तो पहले जाँचें कि वह आपके द्वारा अलग से इंस्टॉल किया गया वाला है या नहीं।

</details>

<details>
<summary>क्या ये जाँचकर्ता «अनुपालन / अनुपालन नहीं» का निर्णय देते हैं?</summary>

नहीं। हर जाँचकर्ता केवल सामग्री के भीतर बताई जा सकने वाली असमानताएँ सूचीबद्ध करता है (कौन-सी पंक्ति, कौन-सा कॉलम, क्या कम है, कैसे पूरा करें), कोई कानूनी, चिकित्सीय या सीमा शुल्क निर्णय नहीं देता और कोई दायित्व नहीं ठहराता; निष्कर्ष समीक्षक के पास रहता है। यह पैकेज केवल जाँचकर्ता इंस्टॉल करता है और उनकी रिपोर्ट की भाषा नहीं बदलता।

</details>

<details>
<summary>क्या 53 संस्करण अपने आप बदल सकते हैं?</summary>

upstream से अपने आप कोई बदलाव नहीं आता। प्रकाशित `dsh-check-pack` 53 संस्करणों को `package.json` में पिन करता है; `checkers.json` और `cordis.patch.yml` वही समूह दर्ज करते हैं, और `verify.mjs` जाँचता है कि तीनों मेल खाते हैं (53 पंक्तियाँ / 53 निर्भरताएँ)। upstream की नई रिलीज़ के बाद `node build.mjs` से पुनर्जनन कर यह पैकेज प्रकाशित करना पड़ता है; `checkers-nightly.yml` हर रात जाँचता है कि upstream रेपो अब भी typecheck और test पास करते हैं।

</details>

## सुरक्षा सीमाएँ

- **कोई निर्णय नहीं।** यह पैकेज और इसके द्वारा इंस्टॉल जाँचकर्ता केवल अंतर बताते हैं: कोई कानूनी, चिकित्सीय या सीमा शुल्क निर्णय नहीं, और रिपोर्ट अनुपालन का प्रमाण नहीं है।
- **सीमित दायरा।** केवल चीनी दस्तावेज़ (व्यापार, सीमा शुल्क, निविदा, HSE, चिकित्सा, कानून, सरकार, विनिर्माण); इस दायरे से बाहर के दस्तावेज़ वादे में नहीं हैं।
- **यह पैकेज डेटा को नहीं छूता।** इसमें केवल manifest, bundle पैच और manifest फ़ाइलें हैं, कोई रनटाइम कोड नहीं: यह दस्तावेज़ नहीं पढ़ता, नेटवर्क अनुरोध नहीं करता, फ़ाइल नहीं लिखता और कोई टूल या कमांड पंजीकृत नहीं करता; `dsh.capabilities` खाली है।
- **प्रवेश बिंदु सदस्यों का व्यवहार नहीं बदलता।** हर जाँचकर्ता अपने नियम पैक, गंभीरता और अस्वीकरण स्वयं तय करता है; यह पैकेज इंस्टॉल करने से कोई नियम न ढीला होता है न कड़ा।

## ज्ञात सीमाएँ

- **सूट संस्करण रिलीज़ का स्नैपशॉट है।** 53 निर्भरताएँ रिलीज़ के समय पिन होती हैं; upstream सुधार पहले से प्रकाशित पैकेज में नहीं आते — उन्हें पाने के लिए पुनर्जनन और इस पैकेज का पुनः प्रकाशन चाहिए।
- **npm रिलीज़ 2FA स्वीकृति से गुज़रती हैं।** इस रेपो के रिकॉर्ड के अनुसार नई संस्करण npm की 2FA स्वीकृति में रुक सकती है; सबसे नया main केवल git चैनल देता है।
- **DSH में प्रकाशन-आयु खिड़की है।** DSH की pnpm आपूर्ति-श्रृंखला नीति (`minimumReleaseAge`) बहुत हाल में प्रकाशित संस्करण को अपने आप इंस्टॉल नहीं करती, इसलिए `dsh plugin add dsh-check-pack` पिछला संस्करण चुन सकता है। सटीक संस्करण पिन करें (`dsh plugin --profile <name> add dsh-check-pack@<version>`) या खिड़की बीतने की प्रतीक्षा करें।
- **इसकी अपनी कोई कॉन्फ़िगरेशन नहीं।** यहाँ से आप किसी जाँचकर्ता को चालू/बंद या उसकी गंभीरता नहीं बदल सकते; उस जाँचकर्ता के README में कॉन्फ़िगर करें, या केवल ज़रूरी जाँचकर्ता इंस्टॉल करें।
- **पुनर्जनन के लिए वर्कस्पेस चाहिए।** `build.mjs` `../../checkers` पढ़ता है; स्वतंत्र GitHub क्लोन में वह डायरेक्टरी नहीं होती, इसलिए `verify.mjs` डिफ़ॉल्ट रूप से कमिट किए मैनिफ़ेस्ट जाँचता है और स्वचालित पुनर्जनन केवल वर्कस्पेस में होता है (`CHECK_BUILD=1` और डायरेक्टरी मौजूद हो)।
- **upstream जाँच अतुल्यकालिक है।** `checkers-nightly.yml` रात में एक बार चलता है और उस दिन upstream रेपो की स्थिति बताता है; यह नहीं बदलता कि प्रकाशित पैकेज में क्या है।
- **पुराना नाम अप्रचलित है।** `@perrylink/dsh-checkers` पुराना नाम है; इसे इंस्टॉल न करें — npm पर `dsh-check-pack` इस्तेमाल करें।

## अन्य DSH प्लगइनों के साथ इंटरऑपरेबिलिटी

- **केवल insert, कभी अधिलेखन नहीं।** `cordis.patch.yml` की हर पंक्ति `insert` है; यह किसी अंतर्निहित पंक्ति या अन्य प्लगइन के `config` को कभी नहीं लिखती। सभी 53 id `dsh-*` पैकेज नाम हैं।
- **कोई सतह पंजीकृत नहीं।** इस पैकेज में रनटाइम कोड नहीं है: यह service key नहीं देता, कोई टूल / कमांड / क्लाइंट slot / `webServer` उपसर्ग पंजीकृत नहीं करता और कोई ग्लोबल ऑब्जेक्ट नहीं बदलता।
- **सदस्य स्वतंत्र रहते हैं।** 53 जाँचकर्ता स्वतंत्र npm पैकेज हैं जो अपनी निर्भरताएँ और क्षमताएँ स्वयं घोषित करते हैं; यह पैकेज उनके टूल का प्रॉक्सी नहीं है और उनके पंजीकरण का तरीका नहीं बदलता।
- **अनइंस्टॉल स्थानीय है।** `remove dsh-check-pack` केवल सूट पंक्ति और पैकेज हटाता है; यह अन्य प्लगइन की पंक्तियाँ नहीं छूता और किसी की कॉन्फ़िगरेशन नहीं मिटाता।

## संगतता

| आयाम | स्थिति |
|---|---|
| Harness | DSH `>=0.2.1-0 <0.4.0-0 || >=0.2.3-0 <0.4.0-0` (`engines.dsh`); bundle manifest संस्करण `1` |
| Node | `^22.19.0 \|\| >=24.0.0` |
| प्लेटफ़ॉर्म | जहाँ DSH चलता है (कोई नेटिव कोड नहीं, कोई नेटवर्क अनुरोध नहीं) |
| पैकेज नाम | npm पर `dsh-check-pack`; पुराना `@perrylink/dsh-checkers` अप्रचलित है |
| npm संस्करण | `0.2.19` |

## इकोसिस्टम और गुणवत्ता

- [Gitee प्रतिबिंब](https://gitee.com/perrylink/dsh-check-pack) (समन्वित प्रतिबिंब; GitHub आधिकारिक है)
- [dshfind प्लगइन पृष्ठ](https://dshfind.com/plugins/PerryLink/dsh-check-pack) (इंस्टॉल और रैंकिंग)
- [npm पैकेज पृष्ठ](https://www.npmjs.com/package/dsh-check-pack) (संस्करण और निर्भरता वृक्ष)
- [CI वर्कफ़्लो](https://github.com/PerryLink/dsh-check-pack/actions/workflows/ci.yml) (`node verify.mjs` + `npm pack --dry-run`)
- [checkers-nightly](https://github.com/PerryLink/dsh-check-pack/actions/workflows/checkers-nightly.yml) (हर रात प्रत्येक upstream का typecheck + test)
- [इकोसिस्टम ज्ञानकोश](https://perrylink.github.io/dsh-plugin-guide/): प्लगइन विकास मार्गदर्शिका · चयन डेटा · रखरखाव के मानदंड

## डेवलपमेंट

```sh
node verify.mjs              # 53 पंक्तियाँ / 53 निर्भरताएँ / संस्करण मेल; CI जैसा
node scripts/check-domain-packs.mjs   # दस डोमेन पैक: सदस्य मौजूद, कोई डुप्लिकेट नहीं, प्रत्येक 3–8, इंस्टॉलर/README मेल
node build.mjs               # तीनों मैनिफ़ेस्ट फिर बनाता है (केवल वर्कस्पेस: ../../checkers)
npm pack --dry-run           # प्रकाशित सामग्री जाँचें (CI भी चलाता है)
python scripts/gen-readme-assets.py   # चित्र फिर बनाएँ (Python + Pillow)
```

कोई build चरण नहीं, कोई रनटाइम निर्भरता नहीं: पैकेज में केवल manifest, पैच और manifest फ़ाइलें हैं, और `verify.mjs` / `build.mjs` केवल Node के अंतर्निहित मॉड्यूल इस्तेमाल करते हैं। `build.mjs` `../../checkers` से 53 जाँचकर्ताओं का `package.json` और `cordis.patch.yml` पढ़कर `package.json` की निर्भरताएँ, `cordis.patch.yml` और `checkers.json` फिर लिखता है; स्वतंत्र क्लोन में वह डायरेक्टरी नहीं होती, इसलिए पुनर्जनन वैकल्पिक है।

लेआउट:

| पथ | कार्य |
|---|---|
| `package.json` | npm मेटाडेटा + 53 सटीक निर्भरताएँ + bundle manifest |
| `cordis.patch.yml` | इंस्टॉल पर जोड़ी जाने वाली 53 पंक्तियाँ (जनित) |
| `checkers.json` | 53 जाँचकर्ताओं की `id` / `name` / `version` सूची (जनित) |
| `packs/packs.json` | दस डोमेन पैक की सदस्य तालिका: legal / finance / tender / research / gongwen / hse / construction / quality / medical / governance |
| `install-pack.sh` / `install-pack.ps1` | प्रति-डोमेन इंस्टॉलर: `--pack` एक डोमेन इंस्टॉल करता है, `--list` सूची देता है, डिफ़ॉल्ट सब कुछ |
| `scripts/check-domain-packs.mjs` | प्रति-डोमेन सदस्य तालिका का consistency गेट |
| `build.mjs` | ऊपर की तीनों फ़ाइलें `../../checkers` से फिर बनाता है |
| `verify.mjs` | consistency गेट: 53 / 53 / 53 + संस्करण मेल |
| `.github/workflows/ci.yml` | Node 22 पर verify + pack dry-run |
| `.github/workflows/checkers-nightly.yml` | हर रात प्रत्येक upstream का typecheck + test |
| `scripts/gen-readme-assets.py` | `docs/assets/` में हल्का/गहरा फ़्लो डायग्राम बनाता है |
| `docs/assets/` | README चित्र |

Topics: `dsh-plugin`, `dsh-bundle`

## परिवार और आभार

यह परियोजना [PerryLink](https://github.com/PerryLink) द्वारा अनुरक्षित DeepSeek Harness प्लगइन परिवार का हिस्सा है (सभी Apache-2.0)। यदि यह सूट उपयोगी लगे, तो **एक star अगले व्यक्ति को इसे ढूँढने में मदद करता है**; इससे कोई सुविधा खुलती नहीं।

- [@PerryLink](https://github.com/PerryLink) — निर्माता और अनुरक्षक: 53 जाँचकर्ताओं का सूट मैनिफ़ेस्ट, bundle परत, `build.mjs` / `verify.mjs` गेट, रात्रि upstream जाँच और पाँच भाषाओं का दस्तावेज़।

<details>
<summary>सभी प्लगइन खोलें</summary>

| प्लगइन | स्थिति |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 सेवानिवृत्त — रिपॉज़िटरी README देखें |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 फ़्रोज़न — रेपो README देखें |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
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
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 फ़्रोज़न — रेपो README देखें |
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
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 फ़्रोज़न — रेपो README देखें |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 सेवानिवृत्त — रिपॉज़िटरी README देखें |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 सेवानिवृत्त — रिपॉज़िटरी README देखें |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>

## लाइसेंस

[LICENSE](LICENSE) (Apache License 2.0) © 2026 dsh-check-pack contributors

<p align="center"><sub>Apache-2.0 · समुदाय प्लगइन, DeepSeek से संबद्ध नहीं।</sub></p>
