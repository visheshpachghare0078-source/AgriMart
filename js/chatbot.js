window.AgriMartChatbot = (() => {
  const historyStorageKeyBase = "agrimart-chatbot-history";
  const MAX_HISTORY = 24;

  const copy = {
    en: {
      fabLabel: "Chat with AgriMart Assistant",
      fabText: "Ask AgriMart",
      title: "AgriMart Assistant",
      subtitle: "General questions go to Google Gemini; marketplace lookups stay local",
      close: "Close chat",
      clear: "Clear",
      placeholder: "Ask about seeds, crops, suppliers, offers...",
      send: "Send",
      welcome: "Hi! I can help with AgriMart products and general agriculture questions. General questions and recent AI-chat context go to Google Gemini. On its free tier, Google may use them to improve its products; marketplace lookups stay local.",
      thinking: "Thinking...",
      aiUnavailable: "I couldn't connect to the AI service. Start the AgriMart server and check that GEMINI_API_KEY is configured, then try again.",
      aiFailed: "The AI service couldn't answer right now. Please try again in a moment.",
      chips: [
        "Best offers",
        "Products for tomato",
        "Suppliers",
        "Wheat crop calendar",
        "Government schemes",
        "My cart",
        "Is checkout real?"
      ],
      noMatch: "I couldn't find an exact match in the local catalog. Try asking for a crop (like tomato, wheat, cotton), a category (seeds, fertilizers, irrigation), a supplier, \"offers\", \"cart\", or \"help\".",
      offersLead: "Here are some current discounted listings from marketplace suppliers:",
      suppliersLead: "AgriMart connects you with these independent supplier companies:",
      cartEmpty: "Your cart is currently empty. Ask me for seeds, fertilizers, or offers to find something to add!",
      cartSummary: "You have {count} item(s) in your cart with a subtotal of {total}.",
      openCart: "Open cart",
      ordersCount: "You have {count} local demo order(s) saved in this browser.",
      ordersEmpty: "You have no local demo orders yet. Add products to your cart and try demo checkout!",
      openOrders: "View orders",
      profileSaved: "Your saved farm profile: {details}.",
      profileEmpty: "You haven't saved a farm profile yet. Open Account to add your location, farm size, and crops for tailored suggestions.",
      openProfile: "Open farm profile",
      demoNote: "This is a front-end marketplace demo. Accounts, payments, shipping, and stock alerts are local-only. General chat and recent AI-chat context are sent to Google Gemini; free-tier data may be used to improve Google's products.",
      calendarLead: "Sample growing stages for {crop} (demo calendar data — verify with local experts):",
      openCalendar: "Open full crop calendar",
      matchingLead: "Here is what I found in the catalog:",
      awaitingNote: "{name} is in our taxonomy, but it is currently awaiting supplier listings.",
      schemesLead: "Here are verified government scheme listings. AgriMart provides information only and does not approve applications:",
      openSchemes: "Browse subsidies & schemes",
      by: "By",
      cleared: "Chat cleared. How can I help you browse AgriMart?"
    },
    hi: {
      fabLabel: "AgriMart सहायक से चैट करें",
      fabText: "मदद / चैट",
      title: "AgriMart सहायक",
      subtitle: "सामान्य प्रश्न Google Gemini को; AgriMart खोज स्थानीय",
      close: "चैट बंद करें",
      clear: "साफ़ करें",
      placeholder: "बीज, फसल, कंपनी या ऑफ़र के बारे में पूछें...",
      send: "भेजें",
      welcome: "नमस्ते! मैं AgriMart उत्पादों और खेती से जुड़े सामान्य सवालों में मदद कर सकता हूँ। सामान्य सवाल और हाल की AI चैट Google Gemini को भेजी जाती है। इसके मुफ़्त टियर में Google इनका उपयोग अपने उत्पादों को बेहतर बनाने के लिए कर सकता है; AgriMart खोज स्थानीय रहती है।",
      thinking: "सोच रहा हूँ...",
      aiUnavailable: "AI सेवा से कनेक्ट नहीं हो पाया। AgriMart सर्वर शुरू करें और GEMINI_API_KEY सेट होने की जाँच करें, फिर दोबारा प्रयास करें।",
      aiFailed: "अभी AI सेवा जवाब नहीं दे पाई। कृपया थोड़ी देर बाद फिर प्रयास करें।",
      chips: [
        "सर्वश्रेष्ठ ऑफ़र",
        "टमाटर के लिए उत्पाद",
        "आपूर्तिकर्ता",
        "गेहूँ फसल कैलेंडर",
        "सरकारी योजनाएँ",
        "मेरी कार्ट",
        "क्या चेकआउट असली है?"
      ],
      noMatch: "स्थानीय कैटलॉग में सटीक परिणाम नहीं मिला। किसी फसल (टमाटर, गेहूँ, कपास), श्रेणी (बीज, उर्वरक, सिंचाई), कंपनी, \"ऑफ़र\" या \"कार्ट\" के बारे में पूछें।",
      offersLead: "मार्केटप्लेस आपूर्तिकर्ताओं के कुछ वर्तमान छूट वाले उत्पाद:",
      suppliersLead: "AgriMart आपको इन स्वतंत्र कृषि कंपनियों से जोड़ता है:",
      cartEmpty: "आपकी कार्ट अभी खाली है। बीज, उर्वरक या ऑफ़र खोजने के लिए मुझसे पूछें!",
      cartSummary: "आपकी कार्ट में {count} आइटम हैं और कुल राशि {total} है।",
      openCart: "कार्ट खोलें",
      ordersCount: "इस ब्राउज़र में आपके {count} स्थानीय डेमो ऑर्डर सहेजे गए हैं।",
      ordersEmpty: "अभी कोई स्थानीय डेमो ऑर्डर नहीं है। कार्ट में उत्पाद जोड़कर डेमो चेकआउट आज़माएँ!",
      openOrders: "ऑर्डर देखें",
      profileSaved: "आपकी सहेजी गई फ़ार्म प्रोफ़ाइल: {details}।",
      profileEmpty: "आपने अभी फ़ार्म प्रोफ़ाइल नहीं सहेजी है। सुझावों के लिए खाता पेज पर स्थान, क्षेत्रफल और फसलें जोड़ें।",
      openProfile: "फ़ार्म प्रोफ़ाइल खोलें",
      demoNote: "यह फ्रंट-एंड मार्केटप्लेस डेमो है। खाते, भुगतान, शिपिंग और स्टॉक अलर्ट केवल स्थानीय हैं। सामान्य चैट और हाल की AI चैट Google Gemini को भेजी जाती है; मुफ़्त टियर का डेटा Google अपने उत्पादों को बेहतर बनाने के लिए उपयोग कर सकता है।",
      calendarLead: "{crop} के नमूना मौसम चरण (डेमो डेटा — स्थानीय विशेषज्ञ से पुष्टि करें):",
      openCalendar: "पूरा फसल कैलेंडर खोलें",
      matchingLead: "कैटलॉग में मुझे ये परिणाम मिले:",
      awaitingNote: "{name} हमारी सूची में है, लेकिन अभी आपूर्तिकर्ता लिस्टिंग की प्रतीक्षा है।",
      schemesLead: "यहाँ सरकारी योजनाओं की सत्यापित जानकारी है। AgriMart केवल जानकारी देता है और आवेदन स्वीकार नहीं करता:",
      openSchemes: "सब्सिडी और योजनाएँ देखें",
      by: "द्वारा",
      cleared: "चैट साफ़ कर दी गई। मैं आपकी क्या मदद कर सकता हूँ?"
    },
    mr: {
      fabLabel: "AgriMart सहाय्यकाशी चॅट करा",
      fabText: "मदत / चॅट",
      title: "AgriMart सहाय्यक",
      subtitle: "सामान्य प्रश्न Google Gemini कडे; AgriMart शोध स्थानिक",
      close: "चॅट बंद करा",
      clear: "साफ करा",
      placeholder: "बियाणे, पीक, कंपनी किंवा ऑफरबद्दल विचारा...",
      send: "पाठवा",
      welcome: "नमस्कार! मी AgriMart उत्पादने आणि शेतीविषयक सामान्य प्रश्नांमध्ये मदत करू शकतो. सामान्य प्रश्न आणि अलीकडील AI संभाषण Google Gemini कडे पाठवले जाते. त्याच्या मोफत टियरमधील माहिती Google आपल्या उत्पादनांमध्ये सुधारणा करण्यासाठी वापरू शकते; AgriMart शोध स्थानिक राहतो.",
      thinking: "विचार करत आहे...",
      aiUnavailable: "AI सेवेशी जोडता आले नाही. AgriMart सर्व्हर सुरू करा आणि GEMINI_API_KEY सेट आहे का ते तपासा, नंतर पुन्हा प्रयत्न करा.",
      aiFailed: "सध्या AI सेवा उत्तर देऊ शकत नाही. कृपया थोड्या वेळाने पुन्हा प्रयत्न करा.",
      chips: [
        "सर्वोत्तम ऑफर",
        "टोमॅटोसाठी उत्पादने",
        "पुरवठादार",
        "गहू पीक दिनदर्शिका",
        "सरकारी योजना",
        "माझी कार्ट",
        "चेकआउट खरे आहे का?"
      ],
      noMatch: "स्थानिक कॅटलॉगमध्ये नेमके उत्पादन सापडले नाही. कृपया पीक (टोमॅटो, गहू, कापूस), श्रेणी (बियाणे, खते, सिंचन), पुरवठादार, \"ऑफर\" किंवा \"कार्ट\" बद्दल विचारा.",
      offersLead: "मार्केटप्लेस पुरवठादारांची सध्याची सूट असलेली काही उत्पादने:",
      suppliersLead: "AgriMart तुम्हाला या स्वतंत्र कृषी कंपन्यांशी जोडते:",
      cartEmpty: "तुमची कार्ट सध्या रिकामी आहे. बियाणे, खते किंवा ऑफर शोधण्यासाठी मला विचारा!",
      cartSummary: "तुमच्या कार्टमध्ये {count} वस्तू आहेत आणि एकूण रक्कम {total} आहे.",
      openCart: "कार्ट उघडा",
      ordersCount: "या ब्राउझरमध्ये तुमचे {count} स्थानिक डेमो ऑर्डर जतन आहेत.",
      ordersEmpty: "अजून कोणतेही स्थानिक डेमो ऑर्डर नाहीत. कार्टमध्ये उत्पादने जोडून डेमो चेकआउट करून पहा!",
      openOrders: "ऑर्डर पहा",
      profileSaved: "तुमची जतन केलेली फार्म प्रोफाईल: {details}.",
      profileEmpty: "तुम्ही अजून फार्म प्रोफाईल जतन केलेली नाही. शिफारसींसाठी खाते पेजवर ठिकाण, क्षेत्र व पिके जोडा.",
      openProfile: "फार्म प्रोफाईल उघडा",
      demoNote: "हा फ्रंट-एंड मार्केटप्लेस डेमो आहे. खाते, पेमेंट, शिपिंग आणि स्टॉक अलर्ट स्थानिक आहेत. सामान्य चॅट आणि अलीकडील AI संभाषण Google Gemini कडे पाठवले जाते; मोफत टियरमधील माहिती Google उत्पादनांमध्ये सुधारणा करण्यासाठी वापरू शकते.",
      calendarLead: "{crop} साठी नमुना हंगामी टप्पे (डेमो डेटा — स्थानिक तज्ञांकडून खात्री करा):",
      openCalendar: "पूर्ण पीक दिनदर्शिका उघडा",
      matchingLead: "कॅटलॉगमध्ये मला हे सापडले:",
      awaitingNote: "{name} आमच्या यादीत आहे, पण सध्या पुरवठादार लिस्टिंगची प्रतीक्षा आहे.",
      schemesLead: "येथे सरकारी योजनांची सत्यापित माहिती आहे. AgriMart फक्त माहिती देते आणि अर्ज मंजूर करत नाही:",
      openSchemes: "सबसिडी आणि योजना पहा",
      by: "द्वारे",
      cleared: "चॅट साफ झाली. मी तुम्हाला कशी मदत करू?"
    }
  };

  function getLang() {
    return window.AgriMartI18n ? window.AgriMartI18n.getLang() : "en";
  }

  function c(key, vars = null) {
    const lang = getLang();
    let val = copy[lang]?.[key] ?? copy.en[key];
    if (typeof val === "string" && vars) {
      Object.entries(vars).forEach(([k, v]) => {
        val = val.replace(`{${k}}`, String(v));
      });
    }
    return val;
  }

  function esc(val) {
    return window.AgriMart ? window.AgriMart.escapeHtml(val) : String(val ?? "");
  }

  function getPaths() {
    const isPage = window.location.pathname.includes("/pages/");
    return {
      products: isPage ? "products.html" : "pages/products.html",
      detail: isPage ? "product-details.html" : "pages/product-details.html",
      supplier: isPage ? "supplier.html" : "pages/supplier.html",
      cart: isPage ? "cart.html" : "pages/cart.html",
      orders: isPage ? "orders.html" : "pages/orders.html",
      account: isPage ? "account.html" : "pages/account.html",
      calendar: isPage ? "crop-calendar.html" : "pages/crop-calendar.html",
      compare: isPage ? "compare.html" : "pages/compare.html",
      schemes: isPage ? "schemes.html" : "pages/schemes.html"
    };
  }

  function loadHistory() {
    try {
      const lang = getLang();
      const raw = localStorage.getItem(`${historyStorageKeyBase}-${lang}`);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveHistory(messages) {
    try {
      const lang = getLang();
      localStorage.setItem(`${historyStorageKeyBase}-${lang}`, JSON.stringify(messages.slice(-MAX_HISTORY)));
    } catch {
      // Ignore storage errors
    }
  }

  function formatProductLinks(products) {
    const paths = getPaths();
    return products.slice(0, 4).map((p) => {
      const company = window.AgriMart.getCompany(p.companyId);
      const price = window.AgriMart.formatPrice(p.price);
      const stock = window.AgriMart.getEffectiveStock(p);
      return `<a class="chat-result-card" href="${paths.detail}?id=${encodeURIComponent(p.id)}">
        <strong>${esc(p.name)}</strong>
        <span>${price} · ${c("by")} ${esc(company?.name || "Supplier")} · ${stock > 0 ? `${stock} in stock` : "Out of stock"}</span>
      </a>`;
    }).join("");
  }

  function buildReply(userText) {
    const text = userText.trim().toLowerCase();
    const paths = getPaths();

    // Greetings
    if (/^(hi|hello|hey|namaste|नमस्ते|नमस्कार|help|मदद)\b/i.test(text)) {
      return { text: c("welcome"), linksHtml: "" };
    }

    // Demo / Checkout / Payment / Shipping / Privacy
    if (/(demo|real|payment|pay|checkout|shipping|delivery|account|login|password|alert|sms|email|असली|डेमो|पेमेंट|खरे|चेकआउट|शिपिंग)/.test(text)) {
      return {
        text: c("demoNote"),
        linksHtml: `<a class="chat-inline-link" href="${paths.account}#demo-notice">${c("openProfile")} →</a>`
      };
    }

    // Cart
    if (/(cart|basket|bag|कार्ट)/.test(text)) {
      const cart = window.AgriMart.getCart();
      const items = cart.map((item) => ({ ...item, product: window.AgriMart.getProduct(item.productId) })).filter((i) => i.product);
      if (!items.length) return { text: c("cartEmpty"), linksHtml: "" };
      const count = items.reduce((sum, i) => sum + i.quantity, 0);
      const total = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
      return {
        text: c("cartSummary", { count, total: window.AgriMart.formatPrice(total) }),
        linksHtml: `<a class="chat-inline-link" href="${paths.cart}">${c("openCart")} →</a>`
      };
    }

    // Orders
    if (/(order|track|ऑर्डर|ट्रैक|ट्रॅक)/.test(text)) {
      const orders = window.AgriMart.getOrders();
      return {
        text: orders.length ? c("ordersCount", { count: orders.length }) : c("ordersEmpty"),
        linksHtml: `<a class="chat-inline-link" href="${paths.orders}">${c("openOrders")} →</a>`
      };
    }

    // Farm profile
    if (/(profile|my farm|प्रोफ़ाइल|प्रोफाईल|खेत|शेत)/.test(text)) {
      const profile = window.AgriMart.getFarmProfile();
      if (!profile || (!profile.location && !profile.farmSize && !profile.crops.length)) {
        return {
          text: c("profileEmpty"),
          linksHtml: `<a class="chat-inline-link" href="${paths.account}#farm-profile">${c("openProfile")} →</a>`
        };
      }
      const bits = [];
      if (profile.location) bits.push(profile.location);
      if (profile.farmSize) bits.push(`${profile.farmSize} ${profile.sizeUnit}`);
      if (profile.crops.length) bits.push(profile.crops.join(", "));
      return {
        text: c("profileSaved", { details: bits.join(" · ") }),
        linksHtml: `<a class="chat-inline-link" href="${paths.account}#farm-profile">${c("openProfile")} →</a>`
      };
    }

    // Offers / Discounts
    if (/(offer|discount|sale|deal|cheap|ऑफ़र|ऑफर|छूट|सूट)/.test(text)) {
      const discounted = [...window.AGRIMART_PRODUCTS]
        .filter((p) => window.AgriMart.productDiscount(p) > 0)
        .sort((a, b) => window.AgriMart.productDiscount(b) - window.AgriMart.productDiscount(a));
      return {
        text: c("offersLead"),
        linksHtml: `${formatProductLinks(discounted)}<a class="chat-inline-link" href="${paths.products}?offers=1">${c("offersLead").slice(0, 18)}... →</a>`
      };
    }

    // Government schemes / subsidies
    if (/(scheme|subsidy|government support|yojana|योजना|सब्सिडी|सबसिडी)/.test(text)) {
      const schemes = window.AGRIMART_SCHEMES || [];
      const links = schemes.slice(0, 5).map((scheme) => (
        `<a class="chat-result-card" href="${esc(scheme.applicationUrl)}" target="_blank" rel="noopener noreferrer"><strong>${esc(scheme.name)}</strong><span>${esc(scheme.categoryName)} · ${esc(scheme.country)} · ${esc(scheme.location || "Unavailable")}</span></a>`
      )).join("");
      return {
        text: c("schemesLead"),
        linksHtml: `${links}<a class="chat-inline-link" href="${paths.schemes}">${c("openSchemes")} →</a>`
      };
    }

    // Suppliers / Companies
    if (/(supplier|company|companies|brand|seller|आपूर्तिकर्ता|कंपनी|पुरवठादार)/.test(text)) {
      const links = window.AGRIMART_COMPANIES.slice(0, 6)
        .map((comp) => `<a class="chat-result-card" href="${paths.supplier}?id=${encodeURIComponent(comp.id)}"><strong>${esc(comp.name)}</strong><span>${esc(comp.specialty || comp.region || "Supplier")}</span></a>`)
        .join("");
      return {
        text: c("suppliersLead"),
        linksHtml: `${links}<a class="chat-inline-link" href="${paths.supplier}">All suppliers →</a>`
      };
    }

    // Crop Calendar detection
    const cropAliases = {
      wheat: ["wheat", "गेहूँ", "गेहूं", "गहू"],
      rice: ["rice", "paddy", "धान", "चावल", "भात", "तांदूळ"],
      cotton: ["cotton", "कपास", "कापूस"],
      tomato: ["tomato", "टमाटर", "टोमॅटो"],
      maize: ["maize", "corn", "मक्का", "मका"],
      soybean: ["soybean", "सोयाबीन"],
      sugarcane: ["sugarcane", "गन्ना", "ऊस"],
      vegetables: ["vegetable", "veggies", "सब्ज", "भाजीपाला"]
    };

    const matchedCropId = Object.keys(cropAliases).find((id) => cropAliases[id].some((alias) => text.includes(alias)));
    if (/(calendar|season|when to sow|stage|कैलेंडर|दिनदर्शिका|बुवाई|पेरणी)/.test(text) && matchedCropId) {
      const cal = window.AGRIMART_SAMPLE_CROP_CALENDAR?.[matchedCropId];
      const crop = window.AGRIMART_CROPS.find((cr) => cr.id === matchedCropId);
      const cropLabel = window.AgriMartI18n ? window.AgriMartI18n.translateCrop(matchedCropId, crop?.name || matchedCropId) : (crop?.name || matchedCropId);
      if (cal) {
        const stageList = cal.stages.map((s) => `<div class="chat-stage-row"><strong>${esc(s.months)}</strong> — ${esc(s.stage)}</div>`).join("");
        return {
          text: c("calendarLead", { crop: cropLabel }),
          linksHtml: `${stageList}<a class="chat-inline-link" href="${paths.calendar}?crop=${encodeURIComponent(matchedCropId)}">${c("openCalendar")} →</a>`
        };
      }
    }

    const asksForListing = /(products?|catalog|listing|buy|price|stock|supplier|shop|available|खरीद|कीमत|उत्पाद|उपलब्ध|खरेदी|किंमत|पुरवठादार|साठा)/.test(text);
    const asksForGrowingAdvice = /(why|how\b|what causes|what is|explain|advice|symptom|disease|pest control|prevent|manage|improve|yellowing|wilting|fertilizer dose|क्यों|कैसे|क्या कारण|लक्षण|रोग|कीट नियंत्रण|बचाव|सलाह|कितना पानी|कितना खाद|काय कारण|कसे|कशी|कसा|उपाय|सल्ला|लक्षण|रोग|कीड नियंत्रण|पाणी किती|खत किती)/.test(text);
    if (asksForGrowingAdvice && !asksForListing) {
      return { text: c("noMatch"), linksHtml: "" };
    }

    // Exotic / awaiting listings category check
    if (/(exotic|hydroponic|mushroom|microgreen|dragon fruit|avocado|विदेशी|विशेष)/.test(text)) {
      const exotic = window.AgriMart.getCategory("exotic-specialty-farming");
      const name = window.AgriMartI18n ? window.AgriMartI18n.translateCategory(exotic.id, exotic.name) : exotic.name;
      return {
        text: c("awaitingNote", { name }),
        linksHtml: `<a class="chat-inline-link" href="${paths.products}?category=exotic-specialty-farming">${esc(name)} →</a>`
      };
    }

    // Category alias match
    const catAliases = {
      seeds: ["seed", "बीज", "बियाणे"],
      fertilizers: ["fertilizer", "compost", "npk", "urea", "उर्वरक", "खाद", "खते", "खत"],
      "crop-protection": ["neem", "pest", "fungicide", "protection", "कीट", "सुरक्षा", "संरक्षण"],
      machinery: ["machine", "sprayer", "drill", "tractor", "मशीन", "स्प्रेयर", "यंत्र"],
      irrigation: ["drip", "sprinkler", "water", "irrigation", "nozzle", "सिंचाई", "सिंचन"],
      tools: ["tool", "shear", "prun", "औज़ार", "अवजारे"],
      "farm-supplies": ["mulch", "tray", "nursery", "supply", "साहित्य"],
      "animal-husbandry": ["livestock", "cattle", "barn", "mineral", "पशु"],
      "soil-testing": ["soil", "ph meter", "मिट्टी", "माती"],
      "smart-farming": ["sensor", "smart", "स्मार्ट"]
    };

    const matchedCategoryId = Object.keys(catAliases).find((id) => catAliases[id].some((alias) => text.includes(alias)));

    // Search products by text, crop, or category
    const productMatches = window.AGRIMART_PRODUCTS.filter((p) => {
      const comp = window.AgriMart.getCompany(p.companyId);
      const hay = `${p.name} ${p.description} ${p.category} ${p.subcategory || ""} ${comp?.name || ""} ${(p.cropIds || []).join(" ")}`.toLowerCase();
      if (matchedCropId && (p.cropIds || []).includes(matchedCropId)) return true;
      if (matchedCategoryId && p.category === matchedCategoryId) return true;
      return text.split(/\s+/).some((word) => word.length >= 3 && hay.includes(word));
    });

    if (productMatches.length) {
      return {
        text: c("matchingLead"),
        linksHtml: formatProductLinks(productMatches)
      };
    }

    // Crop fallback without products
    if (matchedCropId) {
      return {
        text: c("calendarLead", { crop: matchedCropId }),
        linksHtml: `<a class="chat-inline-link" href="${paths.calendar}?crop=${encodeURIComponent(matchedCropId)}">${c("openCalendar")} →</a>`
      };
    }

    return { text: c("noMatch"), linksHtml: "" };
  }

  function mountChatbot() {
    if (document.querySelector("#agrimart-chatbot-root")) return;

    const root = document.createElement("div");
    root.id = "agrimart-chatbot-root";
    root.className = "chatbot-root";
    document.body.appendChild(root);

    let isOpen = false;
    let history = loadHistory();
    let isSending = false;
    let requestId = 0;

    function renderUI() {
      const chips = c("chips") || [];
      const msgs = history.length
        ? history
        : [{ role: "bot", text: c("welcome"), linksHtml: "" }];

      root.innerHTML = `
        <section class="chatbot-panel" id="chatbot-panel" role="dialog" aria-label="${esc(c("title"))}" ${isOpen ? "" : "hidden"}>
          <header class="chatbot-header">
            <div>
              <h2>${esc(c("title"))}</h2>
              <p>${esc(c("subtitle"))}</p>
            </div>
            <div class="chatbot-header-actions">
              <button type="button" class="chatbot-clear-btn" data-chat-clear>${esc(c("clear"))}</button>
              <button type="button" class="chatbot-close-btn" data-chat-close aria-label="${esc(c("close"))}">×</button>
            </div>
          </header>
          <div class="chatbot-messages" id="chatbot-messages" role="log" aria-live="polite">
            ${msgs.map((m) => `
              <div class="chat-msg chat-msg-${m.role}">
                <p>${esc(m.text)}</p>
                ${m.linksHtml || ""}
              </div>
            `).join("")}
          </div>
          <div class="chatbot-chips" aria-label="Quick prompts">
            ${chips.map((label) => `<button type="button" class="chat-chip" data-chat-chip="${esc(label)}">${esc(label)}</button>`).join("")}
          </div>
          <form class="chatbot-form" id="chatbot-form">
            <label class="sr-only" for="chatbot-input">${esc(c("placeholder"))}</label>
            <input id="chatbot-input" type="text" placeholder="${esc(c("placeholder"))}" autocomplete="off" maxlength="200" ${isSending ? "disabled" : ""}>
            <button type="submit" class="button button-primary button-small" ${isSending ? "disabled" : ""}>${esc(c("send"))}</button>
          </form>
        </section>
        <button type="button" class="chatbot-fab" id="chatbot-fab" aria-expanded="${isOpen}" aria-controls="chatbot-panel" aria-label="${esc(c("fabLabel"))}">
          <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H9l-5 4V6a1 1 0 0 1 1-1Z"></path></svg>
          <span>${esc(c("fabText"))}</span>
        </button>
      `;

      const log = root.querySelector("#chatbot-messages");
      if (log) log.scrollTop = log.scrollHeight;
      if (isOpen) root.querySelector("#chatbot-input")?.focus();
    }

    async function sendMessage(rawText) {
      const cleaned = String(rawText || "").trim();
      if (!cleaned || isSending) return;
      if (!history.length) {
        history.push({ role: "bot", text: c("welcome"), linksHtml: "" });
      }
      history.push({ role: "user", text: cleaned, linksHtml: "", sentToAI: false });
      const reply = buildReply(cleaned);
      if (reply.text !== c("noMatch")) {
        history.push({ role: "bot", text: reply.text, linksHtml: reply.linksHtml });
        saveHistory(history);
        renderUI();
        return;
      }

      const currentRequestId = ++requestId;
      isSending = true;
      history[history.length - 1].sentToAI = true;
      history.push({ role: "bot", text: c("thinking"), linksHtml: "" });
      saveHistory(history);
      renderUI();

      try {
        const messages = history.slice(0, -1)
          .filter((message) => (
            (message.role === "user" && message.sentToAI)
            || (message.role === "bot" && message.source === "ai")
          ))
          .slice(-12)
          .map((message) => ({
            role: message.role === "bot" ? "assistant" : "user",
            content: message.text
          }));
        const response = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ language: getLang(), messages })
        });
        const result = await response.json();
        if (currentRequestId !== requestId) return;
        history[history.length - 1] = {
          role: "bot",
          text: response.status === 503 ? c("aiUnavailable") : (response.ok ? result.answer : c("aiFailed")),
          linksHtml: "",
          source: response.ok ? "ai" : undefined
        };
      } catch {
        if (currentRequestId !== requestId) return;
        history[history.length - 1] = { role: "bot", text: c("aiUnavailable"), linksHtml: "" };
      } finally {
        if (currentRequestId === requestId) {
          isSending = false;
          saveHistory(history);
          renderUI();
        }
      }
    }

    root.addEventListener("click", (event) => {
      if (event.target.closest("#chatbot-fab")) {
        isOpen = !isOpen;
        renderUI();
        return;
      }
      if (event.target.closest("[data-chat-close]")) {
        isOpen = false;
        renderUI();
        root.querySelector("#chatbot-fab")?.focus();
        return;
      }
      if (event.target.closest("[data-chat-clear]")) {
        requestId += 1;
        isSending = false;
        history = [{ role: "bot", text: c("cleared"), linksHtml: "" }];
        saveHistory(history);
        renderUI();
        return;
      }
      const chip = event.target.closest("[data-chat-chip]");
      if (chip) {
        sendMessage(chip.dataset.chatChip);
      }
    });

    root.addEventListener("submit", (event) => {
      if (event.target.id === "chatbot-form") {
        event.preventDefault();
        const input = root.querySelector("#chatbot-input");
        sendMessage(input?.value || "");
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && isOpen) {
        isOpen = false;
        renderUI();
        root.querySelector("#chatbot-fab")?.focus();
      }
    });

    document.addEventListener("agrimart:language-changed", () => {
      requestId += 1;
      isSending = false;
      history = [{ role: "bot", text: c("welcome"), linksHtml: "" }];
      saveHistory(history);
      renderUI();
    });

    renderUI();
  }

  document.addEventListener("DOMContentLoaded", () => {
    window.AgriMartBackend.ready.then(mountChatbot);
  });
  return { mountChatbot };
})();
