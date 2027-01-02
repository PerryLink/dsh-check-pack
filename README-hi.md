# dsh-check-pack

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

53-चेकर PerryLink अनुपालन सूट के लिए एक-कमांड इंस्टॉलर — एक बंडल लेयर में सभी 53 सटीक-पिन की गई Cordis पंक्तियाँ सम्मिलित करता है, या 10 व्यवसाय डोमेन में चुनिंदा रूप से इंस्टॉल करता है।

![dsh-check-pack installed card in DSH Web UI](docs/assets/dsh-check-pack-plugins-card-2026-12-13.png)

## अवलोकन

`dsh-check-pack` (पूर्व में पदावनत `@perrylink/dsh-checkers`) एक DeepSeek Harness (DSH) बंडल प्रवेश बिंदु है जो विदेशी व्यापार, सीमा शुल्क, निविदा, HSE, स्वास्थ्य सेवा, कानूनी, आधिकारिक दस्तावेज़ और विनिर्माण में 53 चीनी-डोमेन दस्तावेज़ चेकर को कवर करता है। इसमें स्वयं कोई रनटाइम जांच कोड नहीं है — केवल एक `cordis.patch.yml` बंडल लेयर और सटीक-पिन की गई निर्भरताएँ हैं ताकि प्रत्येक चेकर अपना पैकेज नाम, नियम पैक और संस्करण बनाए रखे।

## त्वरित शुरुआत

### 1. पूरा 53-चेकर सूट इंस्टॉल करें

```bash
dsh plugin --profile <name> add dsh-check-pack
```

### 2. या एकल डोमेन पैक इंस्टॉल करें (केंद्रित टीमों के लिए अनुशंसित)

```bash
./install-pack.sh --list
./install-pack.sh --pack legal --profile web
```

Windows PowerShell:

```powershell
.\install-pack.ps1 --list
.\install-pack.ps1 --pack tender
```

## डोमेन के अनुसार इंस्टॉलेशन

| डोमेन | नाम | सदस्य चेकर | संख्या |
|---|---|---|---|
| `legal` | कानूनी अनुपालन | `dsh-contract-stance`, `dsh-evidence-check`, `dsh-export-ctl-check`, `dsh-lawcite-adapter`, `dsh-pleading-draft` | 5 |
| `finance` | वित्त और व्यापार | `dsh-customs-doc-check`, `dsh-demurrage-ledger`, `dsh-forecast-penalty`, `dsh-hs-classify`, `dsh-lc-doc-check`, `dsh-origin-rvc-check`, `dsh-railway-window`, `dsh-warranty-calc` | 8 |
| `tender` | निविदा और खरीद | `dsh-bid-ca-precheck`, `dsh-bid-qual-check`, `dsh-protest-deadline`, `dsh-tender-extract`, `dsh-tender-matrix` | 5 |
| `research` | अनुसंधान और शिक्षा | `dsh-essay-rubric-check`, `dsh-learning-gap-check`, `dsh-nsfc-form-check`, `dsh-paper-doc-adapter`, `dsh-review-reply-check` | 5 |
| `gongwen` | आधिकारिक दस्तावेज़ | `dsh-archive-check`, `dsh-gongwen-flow-check`, `dsh-gongwen-word-check`, `dsh-permit-report-check`, `dsh-policy-brief-draft` | 5 |
| `hse` | सुरक्षा और आपातकाल (HSE) | `dsh-aqua-input-check`, `dsh-drill-script-check`, `dsh-emergency-plan`, `dsh-hazchem-check`, `dsh-hidden-risk-map`, `dsh-power-loss-split`, `dsh-power-ticket-check`, `dsh-safety-brief-check` | 8 |
| `construction` | निर्माण | `dsh-eia-guide-check`, `dsh-guard-plan-qc`, `dsh-hazplan-check`, `dsh-site-log-check`, `dsh-soilwater-check` | 5 |
| `quality` | गुणवत्ता और विनिर्माण | `dsh-fmea-table-check`, `dsh-ota-review-check`, `dsh-pipeline-check`, `dsh-ppap-check`, `dsh-repair-order-qc`, `dsh-spc-gbt-adapter` | 6 |
| `medical` | चिकित्सा रिकॉर्ड | `dsh-icd-rule-check`, `dsh-medrec-qc`, `dsh-nurse-record-check` | 3 |
| `governance` | शासन और नियम | `dsh-rulefile-check`, `dsh-soe-decision-check`, `dsh-sop-sync-check` | 3 |

### 3. इंस्टॉलेशन सत्यापित करें

```bash
dsh --profile <name> --dump-config | grep -A1 'id: dsh-aqua-input-check'
# Windows PowerShell
dsh --profile <name> --dump-config | Select-String 'id: dsh-aqua-input-check'
node verify.mjs
```

## मुख्य क्षमताएँ

- **एक-कमांड 53-चेकर बंडल**: प्लगइन को एक-एक करके इंस्टॉल करने के बजाय एकल `cordis.patch.yml` पैच के माध्यम से सभी 53 Cordis पंक्तियाँ सम्मिलित करता है।
- **सटीक त्रि-पक्षीय संस्करण लॉक**: `package.json`, `cordis.patch.yml` और `checkers.json` समान सटीक संस्करण पिन करते हैं और `node verify.mjs` द्वारा जांचे जाते हैं।
- **10 डोमेन पैक**: `install-pack.sh` / `install-pack.ps1` और `packs/packs.json` (`legal`, `finance`, `tender`, `research`, `gongwen`, `hse`, `construction`, `quality`, `medical`, `governance`) के माध्यम से चुनिंदा इंस्टॉलेशन।
- **शून्य रनटाइम फ़ुटप्रिंट**: `dsh.capabilities: []` घोषित करता है, कोई टूल, कमांड या HTTP रूट पंजीकृत नहीं करता और सदस्य चेकर के व्यवहार को अपरिवर्तित रखता है।

## यह कैसे काम करता है

इंस्टॉल होने पर, DSH सभी 53 पिन किए गए चेकर पैकेज को हल करता है और सक्रिय प्रोफ़ाइल में डिफ़ॉल्ट Cordis पंक्तियाँ पंजीकृत करने के लिए `cordis.patch.yml` लागू करता है। डोमेन स्क्रिप्ट `packs/packs.json` पर पुनरावृत्ति करती हैं और केवल चयनित डोमेन के लिए `dsh plugin add` चलाती हैं।

![dsh-check-pack architecture and verification flow](docs/assets/dsh-check-pack-flow-v5-light.svg)

## कमांड, टूल और UI

यह बंडल स्वयं कोई चैट टूल या CLI उपकमांड पंजीकृत नहीं करता और निम्नलिखित सहायक स्क्रिप्ट प्रदान करता है:

| स्क्रिप्ट | उद्देश्य |
|---|---|
| `install-pack.sh` / `install-pack.ps1` | सभी 10 डोमेन सूचीबद्ध करता है या एकल `--pack <domain>` सबसेट इंस्टॉल करता है |
| `verify.mjs` | `package.json`, `cordis.patch.yml` और `checkers.json` के बीच 53-सदस्य समानता सुनिश्चित करता है |
| `scripts/check-domain-packs.mjs` | सत्यापित करता है कि `packs/packs.json` बिना डुप्लिकेट के सदस्यों को विभाजित करता है |

पूर्ण 10-डोमेन सूची और मैनिफ़ेस्ट विवरण के लिए [docs/configuration.md](docs/configuration.md) देखें।

## कॉन्फ़िगरेशन

`dsh-check-pack` स्वयं कोई Schemastery `Config` कुंजी नहीं खोलता; प्रत्येक सम्मिलित पंक्ति सदस्य चेकर के डिफ़ॉल्ट का उपयोग करती है। `rulesFile`, `disabledRules`, `onlyRules` या `timeoutMs` को समायोजित करने के लिए, उस चेकर के `docs/configuration.md` के अनुसार उसके `id` द्वारा व्यक्तिगत चेकर पंक्ति को ओवरराइड करें।

## सुरक्षा सीमाएँ, अनुमतियाँ और ज्ञात सीमाएँ

- **कोई रनटाइम कोड नहीं और ऑफ़लाइन**: इसमें केवल स्थैतिक मैनिफ़ेस्ट और इंस्टॉलर स्क्रिप्ट होती हैं; शून्य रनटाइम नेटवर्क कॉल करता है और कोई व्यावसायिक दस्तावेज़ नहीं पढ़ता।
- **पिन की गई रिलीज़**: अपस्ट्रीम चेकर रिलीज़ पहले से प्रकाशित `dsh-check-pack` में तब तक स्वचालित रूप से प्रसारित नहीं होतीं जब तक सूट को पुनर्निर्मित और पुनः प्रकाशित न किया जाए।
- **टूल-सतह ओवरहेड**: सभी 53 चेकर लोड करने से सत्र में कई टूल जुड़ जाते हैं; एकल वर्टिकल में काम करते समय `--pack <domain>` का उपयोग करें।
- **समीक्षा-सहायता दायरा**: सदस्य चेकर केवल पाठ और संरचनात्मक विसंगतियों को चिह्नित करते हैं और कानूनी, चिकित्सा या सीमा शुल्क निर्णय जारी नहीं करते।

## संगतता

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` · Node.js `>=24.9.0 <25 || >=26.13.1` · Pins 53 exact checker dependencies
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm कुल डाउनलोड: **3,049** (2026-11-02 से 2026-12-21, [आधिकारिक API](https://api.npmjs.org/downloads/point/2026-11-02:2026-12-21/dsh-check-pack); npm आधिकारिक गणना, CI/मिरर/बॉट सहित)
<!-- /automd:npm-downloads -->

## विस्तार और उन्नत उपयोग

- `node build.mjs` का उपयोग करके स्थानीय `../../checkers` वर्कस्पेस से मैनिफ़ेस्ट पुनर्निर्मित करें।
- डिफ़ॉल्ट प्रोफ़ाइल को हल्का रखने के लिए `perrylink-dsh-kit` के भीतर वैकल्पिक रूप से चुनें (`--include-checkers`)।
- `dsh plugin --profile <name> remove dsh-check-pack` के माध्यम से अनइंस्टॉल करें (स्वतंत्र रूप से इंस्टॉल किए गए चेकर को अलग से हटाना होगा)।

## सामान्य प्रश्न

**प्र: मैं `@perrylink/dsh-checkers` से कैसे माइग्रेट करूँ?**
उ: `@perrylink/dsh-checkers` पदावनत हो गया है और इसका नाम बदलकर `dsh-check-pack` कर दिया गया है। पुराना पैकेज हटाएँ और `dsh-check-pack` जोड़ें।

**प्र: यदि मैं केवल निविदाएँ या कानूनी फ़ाइलें समीक्षा करता हूँ, तो क्या मुझे सभी 53 चेकर चाहिए?**
उ: नहीं। उस डोमेन के केवल 5 चेकर इंस्टॉल करने के लिए `./install-pack.sh --pack tender` (या `legal`) चलाएँ।

**प्र: मैं किसी सदस्य चेकर के भीतर किसी विशिष्ट नियम को कैसे अक्षम करूँ?**
उ: अपनी प्रोफ़ाइल कॉन्फ़िगरेशन में उस चेकर के `id` द्वारा उसकी Cordis पंक्ति पर `disabledRules` या `onlyRules` को ओवरराइड करें।

## पारिस्थितिकी तंत्र और अंतर-संचालनीयता

- 10 चीनी-डोमेन दस्तावेज़ सत्यापन वर्टिकल में सभी 53 PerryLink अनुपालन चेकर को एकत्रित करता है।
- [docs/family.md](docs/family.md) में सभी 99 PerryLink DSH प्लगइन ब्राउज़ करें।

## विकास और लाइसेंस

```bash
node verify.mjs
node scripts/check-domain-packs.mjs
```

[Apache-2.0](LICENSE) के तहत लाइसेंस प्राप्त।

<!-- automd:footer -->
