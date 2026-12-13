
(() => {
  const VERSION = "2026.05.02-h05";
  const LANG_KEY = "drishvara_language";

  const BRAND_EN = "Drishvara";
  const BRAND_HI = "द्रिश्वारा";
  const BAD_BRANDS = ["दृशर", "द्रिश्वर", "द्रिष्वरा", "दुषर", "दृशारा"];

  const ALIAS_KEYS = [
    "drishvara-language",
    "drishvara.lang",
    "siteLanguage",
    "selectedLanguage",
    "language",
    "lang",
    "drishvaraLang",
    "drishvara_language_choice"
  ];

  const dictionary = {
    "Drishvara": "द्रिश्वारा",
    "Home": "घर",
    "About": "परिचय",
    "Insights": "इनसाइट्स",
    "Submissions": "सबमिशन",
    "Dashboard": "डैशबोर्ड",
    "Contact": "संपर्क",
    "Login": "लॉगिन",
    "Subscriber Dashboard": "सब्सक्राइबर डैशबोर्ड",
    "Your Dashboard": "आपका डैशबोर्ड",
    "Dashboard is being prepared": "डैशबोर्ड तैयार किया जा रहा है",
    "Lucky Number": "शुभ अंक",
    "Lucky number": "शुभ अंक",
    "Lucky Color": "शुभ रंग",
    "Lucky color": "शुभ रंग",
    "Mantra": "मंत्र",
    "Daily Mantra": "दैनिक मंत्र",
    "Profile": "प्रोफाइल",
    "Profile storage": "प्रोफाइल स्टोरेज",
    "No profile storage yet": "अभी प्रोफाइल स्टोरेज नहीं है",


    "Vision. Reflection. Insight.": "दृष्टि। चिंतन। अंतर्दृष्टि।",
    "Vision broad, reflection deep.": "दृष्टि व्यापक, चिंतन गहरा।",
    "dr̥ṣṭiḥ vistīrṇā, mananam gambhīram.": "दृष्टि व्यापक, चिंतन गहरा।",

    "From daily signals to deeper reading and reflection": "दैनिक संकेतों से गहरे पठन और चिंतन तक",
    "Drishvara now moves as one daily surface: first notice the signals, then enter the main reads, then close with reflection, observance, and personal meaning.": "द्रिश्वारा अब एक दैनिक सतह की तरह चलता है: पहले संकेत देखें, फिर मुख्य पठन में जाएँ, और अंत में चिंतन, अवलोकन और व्यक्तिगत अर्थ के साथ पूरा करें।",
    "First Light": "प्रथम संकेत",
    "A quick scan of national and regional signals.": "राष्ट्रीय और क्षेत्रीय संकेतों की त्वरित झलक।",
    "Reading Surface": "पठन सतह",
    "Featured reads and the daily guide create the main editorial path.": "चयनित पठन और दैनिक मार्गदर्शिका मुख्य संपादकीय पथ बनाते हैं।",
    "Reflection Layer": "चिंतन परत",
    "Founder notebook, observance, and psychometric modules create return value.": "संस्थापक नोटबुक, अवलोकन और मनोमितीय मॉड्यूल वापसी मूल्य बनाते हैं।",

    "Sports Desk": "खेल डेस्क",
    "Major world and Indian tournament highlights, live events, standings snapshots, and selected sports intelligence.": "विश्व और भारतीय टूर्नामेंटों की प्रमुख झलकियाँ, लाइव आयोजन, स्थिति-सार और चयनित खेल विश्लेषण।",
    "Live Events": "लाइव इवेंट",
    "Tournament Watch": "टूर्नामेंट वॉच",
    "Major Updates": "मुख्य अपडेट",
    "Loading": "लोड हो रहा है",
    "Fetching live events...": "लाइव इवेंट लाए जा रहे हैं...",
    "Fetching tournament cards...": "टूर्नामेंट कार्ड लाए जा रहे हैं...",
    "Fetching major updates...": "मुख्य अपडेट लाए जा रहे हैं...",
    "Please wait a moment.": "कृपया कुछ क्षण प्रतीक्षा करें।",

    "TODAY’S DRISHVARA ROUTE": "आज का द्रिश्वारा मार्ग",
    "One homepage, three movements": "एक होमपेज, तीन गतियाँ",
    "Discover": "खोजें",
    "Read": "पढ़ें",
    "Reflect": "चिंतन करें",

    "Word of the Day": "आज का शब्द",
    "English: Reflection": "अंग्रेज़ी: Reflection",
    "Hindi: मनन": "हिन्दी: मनन",
    "Sanskrit: मननम्": "संस्कृत: मननम्",
    "Meaning: sustained inward consideration": "अर्थ: स्थिर आंतरिक विचार",

    "Today’s Vedic Guidance": "आज का वैदिक संकेत",
    "Today's Vedic Guidance": "आज का वैदिक संकेत",
    "Day: Saturday": "वार: शनिवार",
    "Recommended colour: blue / dark": "अनुशंसित रंग: नीला / श्याम",
    "Food guidance: simple, steady, and moderate": "भोजन संकेत: सरल, स्थिर और मिताहार",
    "Today: A day for patience, steadiness, and responsible movement.": "आज: धैर्य, स्थिरता और जिम्मेदार गति का दिन।",

    "Panchang & Festival View": "पंचांग और पर्व दृश्य",
    "Location-based Panchang": "स्थान-आधारित पंचांग",
    "Sunrise": "सूर्योदय",
    "Sunset": "सूर्यास्त",
    "Moonrise": "चंद्रोदय",
    "Moonset": "चंद्रास्त",
    "Tithi": "तिथि",
    "Nakshatra": "नक्षत्र",
    "Seasonal Cycle": "ऋतु चक्र",

    "Star Reflection": "नक्षत्र चिंतन",
    "What the stars say about you": "आपके बारे में सितारे क्या संकेत देते हैं",
    "Enter your name and date of birth for a daily reflective reading.": "दैनिक चिंतनात्मक पठन के लिए अपना नाम और जन्मतिथि दर्ज करें।",
    "See Today’s Reflection": "आज का चिंतन देखें",

    "Browse by Date": "तारीख से देखें",
    "Open a Day in Drishvara": "द्रिश्वारा में कोई दिन खोलें",
    "Psychometric Assessment": "मनोमितीय आकलन",
    "Coming Soon": "शीघ्र आ रहा है",

    "Featured Reads": "चयनित पठन",
    "The main reading surface of Drishvara. These are the most important stories to read today.": "द्रिश्वारा की मुख्य पठन सतह। आज पढ़ने योग्य प्रमुख लेख यहाँ हैं।",
    "Read now →": "अभी पढ़ें →",
    "Today’s Reading Guide": "आज की पठन मार्गदर्शिका",
    "Start Here Today": "आज यहाँ से शुरू करें",
    "Step 1": "चरण 1",
    "Step 2": "चरण 2",
    "Step 3": "चरण 3",
    "Guide": "मार्गदर्शिका",
    "Indexed Reads": "अनुक्रमित पठन",
    "Latest from Drishvara": "द्रिश्वारा से नवीनतम",

    "About Drishvara": "द्रिश्वारा के बारे में",
    "A lens, not just a platform.": "यह केवल एक मंच नहीं, बल्कि देखने और समझने की एक दृष्टि है।",
    "What Drishvara stands for": "द्रिश्वारा किस विचार के साथ खड़ा है",
    "Core orientation": "मूल अभिमुखता",
    "Editorial domains": "संपादकीय क्षेत्र",
    "Current stage": "वर्तमान चरण",
    "Clarity over noise": "शोर से अधिक स्पष्टता",
    "Depth over speed": "गति से अधिक गहराई",
    "Reflection over reaction": "प्रतिक्रिया से अधिक चिंतन",
    "Discover → Read → Reflect": "खोजें → पढ़ें → चिंतन करें",
    "Prepared surface": "तैयार सतह",
    "Live-event cards will appear after editorial activation.": "संपादकीय सक्रियण के बाद लाइव इवेंट कार्ड दिखाई देंगे।",
    "Tournament cards are held for verified sports context.": "टूर्नामेंट कार्ड सत्यापित खेल संदर्भ के लिए रोके गए हैं।",
    "Major sports updates will appear after editorial review.": "संपादकीय समीक्षा के बाद प्रमुख खेल अपडेट दिखाई देंगे।",
    "Featured sports reading will appear after curation.": "चयन के बाद प्रमुख खेल लेख दिखाई देगा।",
    "First Light — 10 Daily Signals": "प्रथम संकेत — 10 दैनिक संकेत",

    "Reflective preview only; weekday, colour, mantra and food logic require verified source methodology before activation.": "केवल चिंतनात्मक पूर्वावलोकन; वार, रंग, मंत्र और भोजन संकेत को सक्रिय करने से पहले प्रमाणित स्रोत-पद्धति आवश्यक है।",
    "Active calculated Panchang pilot result is available for approved pilot locations and remains under verification.": "पूर्वावलोकन स्थिति: स्रोत, क्षेत्रीय पद्धति और स्थान-आधारित गणना सत्यापित होने तक सटीक पंचांग परिणाम रोके गए हैं।",
    "Curated linguistic preview; Sanskrit/Hindi meaning, usage and source methodology remain under editorial verification.": "संपादकीय भाषाई पूर्वावलोकन; संस्कृत/हिंदी अर्थ, प्रयोग और स्रोत-पद्धति अभी संपादकीय सत्यापन में हैं।",
    "Word selection is a reviewed preview only. Full public expansion requires a verified linguistic and classical-source methodology.": "शब्द चयन केवल समीक्षित पूर्वावलोकन है। पूर्ण सार्वजनिक विस्तार के लिए प्रमाणित भाषाई और शास्त्रीय-स्रोत पद्धति आवश्यक है।",
    "Personal input is active for this static reflective result. Inputs are used only in this browser session and are not stored.": "सहमति, गोपनीयता और चिंतन-पद्धति शासन पूर्ण होने तक व्यक्तिगत इनपुट निष्क्रिय है।",
    "Reflection Method Under Review": "चिंतन पद्धति समीक्षा में है",
    "Public values remain withheld until source and regional-method verification is complete.": "स्रोत और क्षेत्रीय-पद्धति सत्यापन पूर्ण होने तक सार्वजनिक मान रोके गए हैं।",
    "Withheld until verified": "सत्यापन तक रोका गया",
    "Under verification": "सत्यापनाधीन",
    "Not live yet": "अभी लाइव नहीं",
    "No assessment, data collection or scoring is active.": "कोई आकलन, डेटा संग्रह या स्कोरिंग सक्रिय नहीं है।",
    "Default daily selection: 10 signals — 6 India-focused and 4 international — reviewed before article movement.": "डिफ़ॉल्ट दैनिक चयन: 10 संकेत — 6 भारत-केंद्रित और 4 अंतरराष्ट्रीय — लेख प्रवाह से पहले समीक्षा किए गए।",
    "General reflective preview only; no deterministic prediction or live calculation is active.": "केवल सामान्य चिंतनात्मक पूर्वावलोकन; कोई निश्चित भविष्यवाणी या लाइव गणना सक्रिय नहीं है।",
    "Preview status: source and regional-method verification required before any live Panchang output.": "पूर्वावलोकन स्थिति: किसी भी लाइव पंचांग आउटपुट से पहले स्रोत और क्षेत्रीय पद्धति सत्यापन आवश्यक है।",
    "Curated language preview; meanings remain editorially reviewed before public expansion.": "चयनित भाषा पूर्वावलोकन; सार्वजनिक विस्तार से पहले अर्थ संपादकीय समीक्षा में रहेंगे।",
    "Reflective prompt only; not a personal prediction, assessment, or decision guide.": "केवल चिंतनात्मक संकेत; यह व्यक्तिगत भविष्यवाणी, आकलन या निर्णय मार्गदर्शिका नहीं है।",
    "Signal over spectacle": "प्रदर्शन से अधिक संकेत",
    "Meaning over information": "सूचना से अधिक अर्थ",

    "Submit to Drishvara": "द्रिश्वारा को भेजें",
    "Submission Form": "सबमिशन फॉर्म",
    "Prepared Review Packet": "तैयार समीक्षा पैकेट",
    "Submission Type": "सबमिशन प्रकार",
    "General Question": "सामान्य प्रश्न",
    "Optional": "वैकल्पिक",
    "Email": "ईमेल",
    "Preferred Language": "पसंदीदा भाषा",
    "Backend intake: disabled · Local preparation only": "बैकएंड इनटेक: बंद · अभी केवल स्थानीय तैयारी",
    "Write with purpose.": "उद्देश्य के साथ लिखें।",
    "Primary contact": "मुख्य संपर्क",
    "What to write about": "किस विषय पर लिखें",
    "Drishvara is being built carefully. Thoughtful mail is always welcome.": "द्रिश्वारा को सावधानीपूर्वक विकसित किया जा रहा है। विचारपूर्ण संदेशों का सदैव स्वागत है।",
    "All Themes": "सभी विषय",
    "Published": "प्रकाशित",
    "Pipeline": "पाइपलाइन",
    "Latest published reads": "नवीनतम प्रकाशित लेख",
    "Theme map": "विषय मानचित्र",
    "View theme": "विषय देखें",
    "Open read": "लेख खोलें",
    "Direct file": "सीधी फाइल",

    "Name": "नाम",
    "Date of Birth (DD/MM/YYYY)": "जन्मतिथि (DD/MM/YYYY)",
    "English": "अंग्रेज़ी",

    // H07 approved static-page bilingual copy
    "This is a controlled intake scaffold.": "यह नियंत्रित इनटेक स्कैफोल्ड है।",
    "Hindi article bodies are shown only when approved Hindi body content exists.": "हिन्दी लेख-शरीर केवल तभी दिखाया जाएगा जब स्वीकृत हिन्दी लेख-शरीर उपलब्ध हो।",
  };

  const reverseDictionary = {};
  for (const [en, hi] of Object.entries(dictionary)) reverseDictionary[hi] = en;
  for (const bad of BAD_BRANDS) reverseDictionary[bad] = BRAND_EN;

  function normalizeLanguage(value) {
    const v = String(value || "").toLowerCase();
    if (v === "hi" || v.startsWith("hi") || v.includes("hindi") || v.includes("हिन्दी") || v.includes("हिंदी")) return "hi";
    return "en";
  }

  function readCookieLanguage() {
    const match = document.cookie.match(/(?:^|;\s*)drishvara_language=([^;]+)/);
    return match ? normalizeLanguage(decodeURIComponent(match[1])) : null;
  }

  function getLanguage() {
    const canonical = localStorage.getItem(LANG_KEY);
    if (canonical) return normalizeLanguage(canonical);

    for (const key of ALIAS_KEYS) {
      const value = localStorage.getItem(key);
      if (value) return normalizeLanguage(value);
    }

    return readCookieLanguage() || normalizeLanguage(document.documentElement.dataset.drishvaraLanguage || document.documentElement.lang || "en");
  }

  function setLanguage(lang) {
    const safe = normalizeLanguage(lang);
    localStorage.setItem(LANG_KEY, safe);
    for (const key of ALIAS_KEYS) localStorage.setItem(key, safe);
    document.cookie = `${LANG_KEY}=${safe}; path=/; max-age=31536000; SameSite=Lax`;
    document.documentElement.lang = safe;
    document.documentElement.dataset.drishvaraLanguage = safe;
    if (document.body) {
      document.body.dataset.drishvaraLanguage = safe;
      document.body.dataset.i18nRuntime = VERSION;
    }
    return safe;
  }

  function preserve(original, replacement) {
    const pre = original.match(/^\s*/)?.[0] || "";
    const post = original.match(/\s*$/)?.[0] || "";
    return `${pre}${replacement}${post}`;
  }

  function replaceBadBrands(text, target) {
    let next = text;
    for (const bad of BAD_BRANDS) next = next.split(bad).join(target);
    return next;
  }

  function baseText(text) {
    const trimmed = text.trim();
    if (!trimmed) return trimmed;
    if (trimmed === BRAND_HI || BAD_BRANDS.includes(trimmed)) return BRAND_EN;
    return reverseDictionary[trimmed] || trimmed;
  }

  function translateText(text, lang) {
    let raw = text;

    if (lang === "hi") {
      raw = replaceBadBrands(raw, BRAND_HI);
      const base = baseText(raw);
      if (!base) return raw;
      if (base === BRAND_EN) return preserve(raw, BRAND_HI);
      return preserve(raw, dictionary[base] || raw.trim());
    }

    raw = replaceBadBrands(raw, BRAND_EN);
    const base = baseText(raw);
    if (!base) return raw;
    return preserve(raw, base);
  }

  function shouldSkipElement(el) {
    if (!el) return true;
    const tag = el.tagName;
    if (["SCRIPT", "STYLE", "NOSCRIPT", "CODE", "PRE", "TEXTAREA"].includes(tag)) return true;
    if (el.closest("[data-no-translate], [data-i18n-skip]")) return true;
    return false;
  }

  function applyTextNodes(lang) {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        if (shouldSkipElement(node.parentElement)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });

    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);

    for (const node of nodes) {
      const next = translateText(node.nodeValue, lang);
      if (node.nodeValue !== next) node.nodeValue = next;
    }
  }

  function applyAttributes(lang) {
    const attrs = {
      "Name": "नाम",
      "Date of Birth (DD/MM/YYYY)": "जन्मतिथि (DD/MM/YYYY)",
      "Optional": "वैकल्पिक",
      "Search titles, summaries, themes, date or path...": "शीर्षक, सार, विषय, तिथि या पथ खोजें..."
    };

    const reverseAttrs = {};
    for (const [en, hi] of Object.entries(attrs)) reverseAttrs[hi] = en;

    for (const el of document.querySelectorAll("input, textarea")) {
      for (const attr of ["placeholder", "aria-label", "title"]) {
        const value = el.getAttribute(attr);
        if (!value) continue;
        const base = reverseAttrs[value] || value;
        const next = lang === "hi" ? (attrs[base] || base) : base;
        if (value !== next) el.setAttribute(attr, next);
      }
    }

    for (const option of document.querySelectorAll("option")) {
      const next = translateText(option.textContent, lang);
      if (option.textContent !== next) option.textContent = next;
    }
  }

  function lockBrand(lang) {
    const expected = lang === "hi" ? BRAND_HI : BRAND_EN;
    const wrong = lang === "hi" ? [BRAND_EN, ...BAD_BRANDS] : [BRAND_HI, ...BAD_BRANDS];

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        if (shouldSkipElement(node.parentElement)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });

    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);

    for (const node of nodes) {
      let value = node.nodeValue;
      for (const item of wrong) value = value.split(item).join(expected);
      if (node.nodeValue !== value) node.nodeValue = value;
    }
  }

  let running = false;

  function applyLanguage(lang = getLanguage()) {
    if (!document.body || running) return;
    running = true;

    const safe = setLanguage(lang);
    applyTextNodes(safe);
    applyAttributes(safe);
    lockBrand(safe);

    setTimeout(() => {
      applyTextNodes(safe);
      applyAttributes(safe);
      lockBrand(safe);
      running = false;
    }, 120);
  }


  function findLanguageToggleTarget(start) {
    if (start?.closest?.("[data-drishvara-reader-preferences]")) return null;
    let el = start;
    let depth = 0;

    while (el && depth < 8 && el !== document.body) {
      if (
        el.matches?.(".lang-toggle, [data-drishvara-lang-toggle='true']")
      ) {
        return el;
      }

      const text = (el.textContent || "").trim();
      const hasEnglish = /\bEN\b|English/i.test(text);
      const hasHindi = /हिन्दी|हिंदी|Hindi/i.test(text);

      if (hasEnglish && hasHindi && text.length <= 40) {
        return el;
      }

      el = el.parentElement;
      depth += 1;
    }

    return null;
  }

  function markLanguageToggleCandidates() {
    for (const el of document.querySelectorAll("button, a, span, div, nav li")) {
      if (el.closest("[data-drishvara-reader-preferences]")) continue;
      const text = (el.textContent || "").trim();
      const hasEnglish = /\bEN\b|English/i.test(text);
      const hasHindi = /हिन्दी|हिंदी|Hindi/i.test(text);

      if (hasEnglish && hasHindi && text.length <= 40) {
        el.dataset.languageToggle = "true";
        el.setAttribute("role", "button");
        el.setAttribute("tabindex", "0");
        el.style.cursor = "pointer";
      }
    }
  }

  function desiredFromClick(target) {
    if (!target) return null;

    const dataLang = target.dataset?.lang || target.dataset?.language;
    if (dataLang) return normalizeLanguage(dataLang);

    const text = (target.textContent || "").trim();
    const current = getLanguage();

    if (text.includes("EN") && (text.includes("हिन्दी") || text.includes("हिंदी"))) {
      return current === "hi" ? "en" : "hi";
    }

    if (text === "EN" || text.toLowerCase() === "english") return "en";
    if (text.includes("हिन्दी") || text.includes("हिंदी") || text.toLowerCase().includes("hindi")) return "hi";

    return null;
  }

  document.addEventListener("click", (event) => {
    /* DRISHVARA_CLICK_SCOPE_GUARD */
    if (!event.target || !event.target.closest || !event.target.closest(".lang-toggle, [data-drishvara-lang-toggle='true']")) return;

    const target = findLanguageToggleTarget(event.target) || event.target.closest("[data-lang], [data-language], button, a, span, div");
    const desired = desiredFromClick(target);
    if (!desired) return;

    event.preventDefault();
    event.stopImmediatePropagation();

    setLanguage(desired);
    window.dispatchEvent(new CustomEvent("drishvara:language-change", {
      detail: { language: desired, source: "drishvara-language-runtime" }
    }));

    setTimeout(() => applyLanguage(desired), 20);
    setTimeout(() => applyLanguage(desired), 180);
    setTimeout(() => applyLanguage(desired), 420);
  }, true);


  // language-toggle-keyboard
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    const target = findLanguageToggleTarget(event.target);
    if (!target) return;

    event.preventDefault();
    target.click();
  }, true);

  window.addEventListener("storage", (event) => {
    if (event.key === LANG_KEY || ALIAS_KEYS.includes(event.key)) applyLanguage(event.newValue);
  });

  window.addEventListener("drishvara:language-change", (event) => {
    applyLanguage(event.detail?.language || getLanguage());
  });

  const observer = new MutationObserver(() => {
    clearTimeout(window.__drishvaraUnifiedI18nTimer);
    window.__drishvaraUnifiedI18nTimer = setTimeout(() => applyLanguage(getLanguage()), 90);
  });

  window.addEventListener("pageshow", () => {
    markLanguageToggleCandidates();
    applyLanguage(getLanguage());
  });
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) applyLanguage(getLanguage());
  });

  window.addEventListener("DOMContentLoaded", () => {
    markLanguageToggleCandidates();
    applyLanguage(getLanguage());
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
  });

  window.DrishvaraLanguageRuntime = {
    version: VERSION,
    setLanguage: applyLanguage,
    getLanguage,
    brand: { en: BRAND_EN, hi: BRAND_HI },
    badBrandForms: BAD_BRANDS
  };
})();


/* DRISHVARA_HERO_MEANING_FIX_JS_START */
(function () {
  const LANG_KEY = "drishvara_site_language";

  function currentLang() {
    try {
      return localStorage.getItem(LANG_KEY) === "hi" ? "hi" : "en";
    } catch (error) {
      return document.documentElement.lang === "hi" ? "hi" : "en";
    }
  }

  function fixHeroMeaning() {
    const meaning = document.querySelector(".hero .meaning");
    if (!meaning) return;

    meaning.textContent = currentLang() === "hi"
      ? "दृष्टि व्यापक, चिंतन गहरा।"
      : "Vision broad, reflection deep.";
  }

  document.addEventListener("DOMContentLoaded", function () {
    fixHeroMeaning();
    setTimeout(fixHeroMeaning, 100);
    setTimeout(fixHeroMeaning, 500);
  });

  window.addEventListener("load", function () {
    fixHeroMeaning();
    setTimeout(fixHeroMeaning, 500);
  });

  document.addEventListener("click", function () {
    setTimeout(fixHeroMeaning, 100);
    setTimeout(fixHeroMeaning, 500);
  }, true);
})();
/* DRISHVARA_HERO_MEANING_FIX_JS_END */

/* AG73E active Panchang runtime copy key: Select a pilot location to view the active calculated Panchang result. Values remain under verification. */

/* AG73E active Panchang runtime copy key: Coordinate input remains prepared for later scale-up. The active Panchang result currently uses approved pilot locations. */
