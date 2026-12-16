(function (root) {
  "use strict";

  var FLOW = Object.freeze({
    project: ["need", "specification", "company", "country", "name", "email", "phone"],
    partnership: ["partnershipType", "scope", "company", "country", "name", "email", "phone"],
    expert: ["need", "country", "company", "name", "email", "phone"],
    catalogue: ["productFamily"]
  });

  var COPY = {
    fr: {
      welcome: "Bonjour, je suis Lancinet, l’assistant IM Énergie. Je peux vous renseigner, orienter votre demande et préparer sa transmission à notre équipe.",
      choose: "Comment puis-je vous aider ?",
      buttons: { project: "Étudier un projet", catalogue: "Voir les solutions", partnership: "Proposer un partenariat", expert: "Parler à un expert" },
      prompts: {
        need: "Pouvez-vous me décrire brièvement votre demande, s’il vous plaît ?",
        application: "Dans quelle application ou installation cette solution sera-t-elle utilisée ?",
        specification: "Merci, j’ai bien compris votre besoin. Si vous disposez déjà d’informations techniques, d’une fiche ou d’un cahier des charges, vous pouvez les ajouter ici.",
        partnershipType: "Pouvez-vous m’indiquer le type de partenariat que vous envisagez ?",
        scope: "Pour mieux comprendre votre proposition, pouvez-vous présenter brièvement votre activité, votre marché et la collaboration envisagée ?",
        company: "Pour préparer votre demande, pouvez-vous m’indiquer le nom de votre société ou organisation ?",
        country: "Dans quel pays se situe votre projet ou votre société, s’il vous plaît ?",
        name: "Puis-je avoir votre nom, s’il vous plaît ?",
        email: "À quelle adresse e-mail notre équipe pourra-t-elle vous contacter ?",
        phone: "Souhaitez-vous également laisser un numéro de téléphone ? Vous pouvez répondre « non communiqué ».",
        attachment: "Vous pouvez joindre un document utile à votre demande : cahier des charges, fiche technique, schéma, photographie ou document de référence.",
        productFamily: "Quelle famille de solutions souhaitez-vous consulter ?"
      },
      invalidEmail: "Cette adresse e-mail ne semble pas valide. Merci de la vérifier.",
      invalidPhone: "Merci d’indiquer un numéro comportant entre 8 et 15 chiffres.",
      tooShort: "J’ai besoin d’un peu plus de précision pour transmettre une demande exploitable.",
      complete: "Merci, j’ai bien pris note de vos informations. Transmission de votre demande en cours…",
      transmitted: "Merci, j’ai bien pris note de vos informations. Votre demande a été transmise à l’équipe IM Énergie et sera prise en charge dans les meilleurs délais.",
      transmissionError: "Un incident temporaire empêche l’envoi de votre demande. Vos informations restent affichées ici : vous pouvez réessayer ou contacter directement notre équipe.",
      duplicate: "Cette information est déjà enregistrée. Poursuivons avec l’étape suivante.",
      ack: "C’est bien noté.",
      typing: "Lancinet est en train d’écrire…",
      researching: "Lancinet est en train d’écrire…",
      openings: { project: "Merci pour votre demande.", catalogue: "Vous pouvez consulter les familles de solutions présentées dans notre catalogue.", partnership: "Merci pour votre intérêt. Examinons cette proposition de partenariat.", expert: "Bien entendu, je vais préparer une mise en relation utile." },
      greeting: "Bonjour. Comment puis-je vous aider ?",
      transitions: { application: "J’ai bien pris note de votre demande.", specification: "Merci pour cette précision.", company: "J’ai bien enregistré les informations techniques communiquées.", country: "C’est noté.", name: "Merci.", email: "Merci.", phone: "Merci." },
      paused: "La conversation est mise en pause après six minutes d’inactivité. Vous pouvez la reprendre ici.",
      unavailable: "Je ne peux pas confirmer ce point avec les informations validées disponibles. Je peux toutefois préparer une mise en relation avec notre équipe.",
      identity: "Je suis Lancinet, le conseiller technico-commercial numérique d’IM Énergie. Mon rôle est de comprendre votre besoin, vous orienter vers nos solutions et préparer une demande exploitable pour notre équipe.",
      company: "IM Énergie accompagne les entreprises et institutions dans leurs projets de continuité, conversion, protection et stockage de l’énergie, de l’analyse du besoin jusqu’au support technique.",
      manufacturer: "IM Énergie est un facilitateur de solutions énergétiques industrielles. Nous structurons les besoins et mobilisons les solutions et partenaires de fabrication adaptés à chaque projet.",
      deliveryAfrica: "Bien sûr. IM Énergie accompagne des projets en Afrique et coordonne les solutions, la documentation et la livraison selon le pays et les exigences du projet.",
      profile: "Bien sûr. Le profil d’entreprise IM Énergie est disponible en téléchargement.",
      productAvailable: "Oui, tout à fait. Cette famille de solutions fait partie de l’offre IM Énergie. Souhaitez-vous consulter les solutions ou étudier un projet précis ?",
      productOfficial: "Cette famille de solutions est présentée dans notre catalogue. Vous pouvez consulter les produits et leurs fiches techniques, ou transmettre votre demande à un expert IM Énergie pour plus de détails.",
      capability: "Les capacités varient selon la gamme et la configuration. Je peux vous orienter vers le catalogue et les fiches techniques officielles ; pour un projet précis, notre équipe devra confirmer les caractéristiques applicables.",
      delivery: "Les possibilités de livraison sont étudiées selon le pays, les équipements et les conditions du projet. Un responsable IM Énergie pourra confirmer la faisabilité et les modalités pour votre destination.",
      presence: "IM Énergie accompagne des projets entre la Turquie, l’Afrique et d’autres marchés internationaux. La présence, la représentation ou la capacité d’intervention dans un pays précis doit être confirmée par un responsable IM Énergie.",
      technical: "Cette demande nécessite une analyse technique. Pour éviter toute indication approximative, je vous oriente vers un expert IM Énergie qui pourra étudier et confirmer la solution adaptée.",
      service: "Ce besoin doit être examiné par notre équipe. Vous pouvez la joindre directement par e-mail, WhatsApp ou téléphone afin qu’elle vérifie l’accompagnement possible.",
      compliance: "Les garanties, normes, certifications et documents disponibles dépendent de la gamme, du fabricant et de la configuration. Un expert IM Énergie doit vérifier les éléments applicables au produit concerné.",
      price: "Le prix et le délai dépendent notamment de la configuration, de la quantité et de la destination. Si vous le souhaitez, je peux recueillir votre demande afin que l’équipe IM Énergie prépare une réponse adaptée.",
      contact: "Vous pouvez contacter directement l’équipe IM Énergie avec les coordonnées officielles ci-dessous, ou décrire votre demande afin qu’elle soit transmise au responsable concerné.",
      locationFound: "J’ai bien identifié le pays indiqué : {country}.",
      locationAmbiguous: "Pour enregistrer le bon pays, parlez-vous de la République démocratique du Congo ou de la République du Congo ?",
      clarify: "Je ne suis pas certain d’avoir identifié votre demande. Pouvez-vous la reformuler en précisant le produit, le pays ou le type d’assistance recherché ?",
      escalateUnknown: "Je ne dispose pas d’assez d’éléments pour vous répondre correctement. Vous pouvez décrire votre demande afin qu’elle soit transmise à un responsable IM Énergie, ou contacter directement notre équipe.",
      catalogue: "Vous pouvez consulter les informations publiques disponibles dans notre catalogue. Toute demande de choix ou de dimensionnement doit être traitée par un expert IM Énergie.",
      catalogueSelected: "La famille sélectionnée est disponible dans le catalogue. Vous pouvez consulter les produits et documents associés, ou transmettre votre demande à un expert IM Énergie.",
      catalogueUnavailable: "La documentation publique de cette famille n’est pas encore disponible dans le catalogue. Vous pouvez transmettre votre demande afin qu’un responsable IM Énergie vous renseigne.",
      error: "Le service est momentanément indisponible. Votre conversation reste enregistrée sur cet appareil ; vous pouvez réessayer ou contacter notre équipe."
    },
    en: {
      welcome: "Hello, I’m Lancinet, IM Energie’s assistant. I can provide information, guide your request and prepare its handover to our team.",
      choose: "How may I help you?",
      buttons: { project: "Discuss a project", catalogue: "Explore solutions", partnership: "Propose a partnership", expert: "Talk to an expert" },
      prompts: {
        need: "Could you briefly describe your request, please?", application: "Where will this solution be used?",
        specification: "Thank you, I understand your requirement. If you already have technical information, a datasheet or project specification, you can add it here.", partnershipType: "Could you tell me what type of partnership you are considering?",
        scope: "To better understand your proposal, could you briefly present your activity, market and intended collaboration?", company: "To prepare your request, could you provide the name of your company or organisation?", country: "In which country is your project or company located, please?",
        name: "May I have your name, please?", email: "Which email address should our team use to contact you?", phone: "Would you also like to leave a phone number? You may reply ‘not provided’.", attachment: "You may attach a useful document: specifications, datasheet, drawing, photograph or reference document.", productFamily: "Which solution family would you like to explore?"
      },
      invalidEmail: "That email address does not look valid. Please check it.", invalidPhone: "Please enter a phone number containing 8 to 15 digits.",
      tooShort: "I need a little more detail before I can prepare a usable request.", complete: "Thank you, I have recorded your information. Your request is being sent…",
      transmitted: "Thank you, I have recorded your information. Your request has been sent to the IM Energie team and will be handled as soon as possible.",
      transmissionError: "A temporary issue prevented your request from being sent. Your information remains available here, so you can try again or contact our team directly.",
      duplicate: "This information is already recorded. Let’s continue with the next step.", paused: "The conversation was paused after six minutes of inactivity. You can continue here.",
      ack: "Noted.",
      typing: "Lancinet is typing…",
      researching: "Lancinet is typing…",
      openings: { project: "Thank you for your request.", catalogue: "You can review the solution families presented in our catalogue.", partnership: "Thank you for your interest. Let’s review your partnership proposal.", expert: "Certainly, I’ll help prepare a useful introduction." },
      greeting: "Hello. How may I help you?",
      transitions: { application: "I have recorded your request.", specification: "Thank you for that detail.", company: "I have recorded the technical information provided.", country: "Noted.", name: "Thank you.", email: "Thank you.", phone: "Thank you." },
      unavailable: "I cannot confirm that point from the validated information available. I can prepare an introduction to our team.", catalogue: "You can review the public information available in our catalogue. Any selection or sizing request must be handled by an IM Energie expert.",
      catalogueSelected: "The selected family is available in the catalogue. You can review the related products and documents, or forward your request to an IM Energie expert.",
      catalogueUnavailable: "Public documentation for this family is not yet available in the catalogue. You can forward your request to an IM Energie representative.",
      identity: "I’m Lancinet, IM Energie’s digital technical sales advisor. My role is to understand your need, guide you to our solutions and prepare a usable request for our team.",
      company: "IM Energie supports companies and institutions with power continuity, conversion, protection and energy-storage projects, from needs analysis through technical support.",
      manufacturer: "IM Energie is an industrial energy solutions facilitator. We structure each requirement and mobilize the appropriate solutions and manufacturing partners for the project.",
      deliveryAfrica: "Yes. IM Energie supports projects in Africa and coordinates solutions, documentation and delivery according to the country and project requirements.",
      profile: "Yes. The IM Energie company profile is available for download.",
      productAvailable: "Yes. This solution family is part of the IM Energie offering. Would you like to explore the solutions or discuss a specific project?",
      productOfficial: "This solution family is presented in our catalogue. You can review the products and official datasheets, or send your request to an IM Energie expert for further details.",
      capability: "Available capacities and specifications are stated in the official catalogue and datasheets. Any production margin, capacity or specific configuration must be confirmed by an IM Energie expert.",
      delivery: "Delivery options are assessed according to the country, equipment and project conditions. An IM Energie representative can confirm feasibility and arrangements for your destination.",
      presence: "IM Energie supports projects between Türkiye, Africa and other international markets. Local presence, representation or ability to intervene in a specific country must be confirmed by an IM Energie representative.",
      technical: "I can record the initial information concerning your request. Selection, sizing and any technical recommendation must be reviewed and confirmed by an IM Energie expert.",
      service: "IM Energie can assess installation, commissioning, maintenance or support requirements depending on the project. An expert must confirm the available assistance.",
      compliance: "Warranties, standards, certifications and available documents depend on the range, manufacturer and configuration. An IM Energie expert must verify the applicable details.",
      price: "Price, availability and lead time depend on configuration, quantity and destination. I can record the necessary information and forward your request to the IM Energie team.",
      contact: "You can contact the IM Energie team directly using the official details below, or describe your request so it can be forwarded to the appropriate representative.",
      locationFound: "I have recorded the country: {country}.",
      locationAmbiguous: "To record the correct country, do you mean the Democratic Republic of the Congo or the Republic of the Congo?",
      clarify: "I am not certain I identified your request. Could you rephrase it by specifying the product, country or type of assistance required?",
      escalateUnknown: "I do not have enough information to answer correctly. You can describe your request so it can be forwarded to an IM Energie representative, or contact our team directly.",
      error: "The service is temporarily unavailable. Your conversation remains saved on this device; you can retry or contact our team."
    }
  };

  function lang() { return (localStorage.getItem("ime_lang") || document.documentElement.lang || "fr") === "en" ? "en" : "fr"; }
  function clean(value) { return String(value || "").replace(/\s+/g, " ").trim(); }
  function normalized(value) { return clean(value).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim(); }
  function messageLanguage(value) {
    var input = normalized(value);
    if (/\b(bonjour|bonsoir|salut|je|cherche|besoin|onduleur|societe|merci)\b/.test(input)) return "fr";
    if (/\b(hello|hi|good morning|good evening|i|we|our|you|your|want|need|looking|company|thanks|how|what|where|when|do|does|can|price|deliver|delivery)\b/.test(input)) return "en";
    return null;
  }
  function email(value) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(clean(value)); }
  function phone(value) { var digits = clean(value).replace(/\D/g, ""); return digits.length >= 8 && digits.length <= 15; }
  function productMention(value) { return /\b(ups|onduleurs?|inverters?|redresseurs?|rectifiers?|chargeurs?|chargers?|batteries?|bess|solaire|solar|convertisseurs?|converters?|stabilisateurs?|stabilizers?|sts|bornes?|ev charging)\b/.test(normalized(value)) || fuzzyHas(value, ["onduleur", "redresseur", "chargeur", "batterie", "convertisseur", "stabilisateur"]); }
  function orderDetails(value) {
    var input = normalized(value), original = clean(value), product = null;
    if (/\b(ups|onduleurs?)\b/.test(input)) product = "UPS";
    else if (/\b(redresseurs?|rectifiers?)\b/.test(input)) product = lang() === "en" ? "rectifier" : "redresseur";
    else if (/\b(batteries?)\b/.test(input)) product = lang() === "en" ? "battery" : "batterie";
    var quantityMatch = input.match(/\b(\d{1,4})\s*(?:x\s*)?(ups|onduleurs?|redresseurs?|rectifiers?|batteries?)\b/);
    var powerMatch = original.match(/\b(\d+(?:[.,]\d+)?)\s*(kva|kw|mva|mw|va)\b/i);
    if (!product && !quantityMatch && !powerMatch) return null;
    return {
      product: product,
      quantity: quantityMatch ? Number(quantityMatch[1]) : null,
      power: powerMatch ? powerMatch[1].replace(",", ".") + " " + powerMatch[2].toUpperCase() : null
    };
  }
  function commercialQuestion(value) {
    var input = normalized(value);
    return /\b(prix|tarif|budget|price|cost|eur|usd)\b/.test(input) &&
      /\b(delai|livraison|livrer|delivery|lead time)\b/.test(input);
  }
  function projectFields(data, value) {
    var order = orderDetails(value);
    if (order && order.product) data.productFamily = order.product;
    if (order && order.quantity) data.quantity = order.quantity;
    if (order && order.power && (order.product || /\bpuissance\b/i.test(value))) data.power = order.power;
    var patterns = {
      voltage: /\b\d+(?:[.,]\d+)?\s*(?:kV|Vac|Vdc|V)\b(?:\s+(?:triphasé|monophasé|three.phase|single.phase))?/i,
      frequency: /\b\d+(?:[.,]\d+)?\s*Hz\b/i,
      redundancy: /\bN\s*\+\s*\d+\b/i,
      protection: /\bIP\s*\d{2}\b/i,
      application: /\b(?:pour|for)\s+((?:protéger|alimenter|une?\s+(?:usine|site)|a\s+(?:plant|factory)|protect|power)[^,.!?]*?)(?=\s+à\s+[A-Z]|[,!.?]|$)/i,
      communication: /\bModbus\s+(?:TCP(?:\/IP)?|RTU)|\bRS[- ]?485\b/i,
      autonomy: /\b\d+(?:[.,]\d+)?\s*(?:minutes?|min|heures?|hours?|h)\b(?:\s+(?:à|at)\s+\d+(?:[.,]\d+)?\s*kW\b)?/i,
      destination: /\b(?:destination|livraison\s+à|delivery\s+to)\s*[: ]\s*([^,.!?]+?)(?=\s+(?:sous|dans|under|within)\b|[,!.?]|$)/i,
      budget: /\b\d[\d ]*(?:[.,]\d+)?\s*(?:EUR|USD|XOF)\b/i,
      deadline: /\b(?:sous|dans|under|within|délai de|lead time of)\s+(\d+\s*(?:jours?|semaines?|days?|weeks?))\b/i
    };
    var found = false;
    Object.keys(patterns).forEach(function (key) {
      var match = value.match(patterns[key]);
      if (match) { data[key] = clean(match[1] || match[0]); found = true; }
    });
    var place = countryFrom(value);
    if (place && !place.ambiguous && place.name) {
      data.country = place.name;
      data.country_code = place.code || "";
      data.location_confidence = place.confidence;
    }
    return found || Boolean(order && order.product);
  }
  function groupedContact(data, value) {
    var address = value.match(/[^\s,;:<>@]+@[^\s,;:<>@]+\.[a-z]{2,}\b/i);
    if (!address || !email(address[0])) return;
    data.email = address[0];
    var company = value.match(/\b(?:société|company|organisation|organization)\s*[: ]\s*(?:fictive\s+)?([^,;.]+)(?=[,;.]|$)/i);
    var name = value.match(/\b(?:contact|nom|name)\s*[: ]\s*([^,;.@]+)(?=[,;.]|$)/i);
    if (company) data.company = clean(company[1]);
    if (name) data.name = clean(name[1]);
    if (/\b(non communiqué|not provided|no phone)\b/i.test(value)) data.phone = "Non communiqué";
  }
  function projectSummary(data, english) {
    return [
      [english ? "Equipment" : "Équipement", [data.quantity, data.productFamily, data.power, data.redundancy].filter(Boolean).join(" · ")],
      [english ? "Electrical specifications" : "Caractéristiques électriques", [data.voltage, data.frequency, data.protection, data.communication].filter(Boolean).join(" · ")],
      [english ? "Application" : "Application", data.application],
      [english ? "Runtime" : "Autonomie", data.autonomy],
      [english ? "Destination" : "Destination", data.destination],
      [english ? "Requested budget, to be confirmed" : "Budget demandé, à confirmer", data.budget],
      [english ? "Requested lead time, to be confirmed" : "Délai demandé, à confirmer", data.deadline]
    ].filter(function (row) { return row[1]; }).map(function (row) { return row.join(" : "); }).join("\n");
  }
  function distance(a, b) {
    var row = Array.from({ length: b.length + 1 }, function (_, i) { return i; });
    for (var i = 1; i <= a.length; i += 1) {
      var next = [i];
      for (var j = 1; j <= b.length; j += 1) next[j] = Math.min(next[j - 1] + 1, row[j] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      row = next;
    }
    return row[b.length];
  }
  function fuzzyHas(value, terms) {
    var words = normalized(value).split(" ").filter(Boolean);
    return terms.some(function (term) {
      var target = normalized(term), size = target.split(" ").length;
      for (var i = 0; i <= words.length - size; i += 1) {
        var candidate = words.slice(i, i + size).join(" "), limit = target.length >= 9 ? 2 : target.length >= 5 ? 1 : 0;
        if (distance(candidate, target) <= limit) return true;
      }
      return false;
    });
  }
  var COUNTRY_CODES = "AD AE AF AG AL AM AO AR AT AU AZ BA BB BD BE BF BG BH BI BJ BN BO BR BS BT BW BY BZ CA CD CF CG CH CI CL CM CN CO CR CU CV CY CZ DE DJ DK DM DO DZ EC EE EG ER ES ET FI FJ FM FR GA GB GD GE GH GM GN GQ GR GT GW GY HN HR HT HU ID IE IL IN IQ IR IS IT JM JO JP KE KG KH KM KN KP KR KW KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MG MH MK ML MM MN MR MT MU MV MW MX MY MZ NA NE NG NI NL NO NP NR NZ OM PA PE PG PH PK PL PT PW PY QA RO RS RU RW SA SB SC SD SE SG SI SK SL SM SN SO SR SS ST SV SY SZ TD TG TH TJ TL TM TN TO TR TT TV TZ UA UG US UY UZ VA VC VE VN VU WS YE ZA ZM ZW".split(" ");
  var COUNTRY_ALIASES = {
    "cote divoire": "Côte d’Ivoire", "cote ivoire": "Côte d’Ivoire", "cote divoir": "Côte d’Ivoire", "ivory coast": "Côte d’Ivoire", "ci": "Côte d’Ivoire", "abidjan": "Côte d’Ivoire",
    "turkiye": "Turquie", "turkey": "Turquie", "turqui": "Turquie", "istanbul": "Turquie", "ankara": "Turquie",
    "senegale": "Sénégal", "dakar": "Sénégal", "burkina fasso": "Burkina Faso", "ouagadougou": "Burkina Faso",
    "rdc": "République démocratique du Congo", "congo kinshasa": "République démocratique du Congo", "kinshasa": "République démocratique du Congo", "kinshassa": "République démocratique du Congo",
    "congo brazzaville": "République du Congo", "congo brazaville": "République du Congo", "brazzaville": "République du Congo",
    "guinee conakry": "Guinée", "conakry": "Guinée", "guinee bissau": "Guinée-Bissau", "guinee equatoriale": "Guinée équatoriale",
    "mali": "Mali", "bamako": "Mali", "ghana": "Ghana", "accra": "Ghana", "togo": "Togo", "lome": "Togo", "nigeria": "Nigeria", "lagos": "Nigeria", "abuja": "Nigeria",
    "uae": "Émirats arabes unis", "emirats": "Émirats arabes unis", "dubai": "Émirats arabes unis", "ksa": "Arabie saoudite", "arabie saoudit": "Arabie saoudite",
    "uk": "Royaume-Uni", "angleterre": "Royaume-Uni", "londres": "Royaume-Uni", "usa": "États-Unis", "etats unis": "États-Unis", "united states": "États-Unis"
  };
  function countryNames() {
    var locale = lang() === "en" ? "en" : "fr", display = typeof Intl !== "undefined" && Intl.DisplayNames ? new Intl.DisplayNames([locale], { type: "region" }) : null;
    return COUNTRY_CODES.map(function (code) { return { code: code, name: display ? display.of(code) : code }; });
  }
  function countryFrom(value) {
    var input = normalized(value), aliasKeys = Object.keys(COUNTRY_ALIASES).sort(function (a, b) { return b.length - a.length; });
    if (/\bcongo\b/.test(input) && !/\b(kinshasa|kinshassa|brazzaville|brazaville|rdc)\b/.test(input)) return { ambiguous: true, raw: clean(value) };
    var names = countryNames();
    for (var a = 0; a < aliasKeys.length; a += 1) if (new RegExp("(?:^| )" + aliasKeys[a] + "(?: |$)").test(input)) {
      var official = COUNTRY_ALIASES[aliasKeys[a]], resolved = names.find(function (item) { return normalized(item.name) === normalized(official); });
      return { name: official, code: resolved ? resolved.code : "", confidence: "certain", raw: clean(value) };
    }
    for (var n = 0; n < names.length; n += 1) if (new RegExp("(?:^| )" + normalized(names[n].name) + "(?: |$)").test(input)) return { name: names[n].name, code: names[n].code, confidence: "certain", raw: clean(value) };
    var words = input.split(" ").filter(Boolean), best = null;
    names.forEach(function (country) {
      var target = normalized(country.name), count = target.split(" ").length;
      for (var i = 0; i <= words.length - count; i += 1) {
        var candidate = words.slice(i, i + count).join(" "), score = distance(candidate, target), limit = target.length >= 10 ? 2 : target.length >= 6 ? 1 : 0;
        if (score <= limit && (!best || score < best.score)) best = { name: country.name, code: country.code, confidence: score ? "probable" : "certain", score: score, raw: clean(value) };
      }
    });
    return best;
  }
  function initial() { return { scenario: null, step: null, data: {}, messages: [], locale: lang(), updatedAt: Date.now(), paused: false, sent: false, misunderstandings: 0 }; }

  function Engine(saved) { this.state = saved && saved.updatedAt ? saved : initial(); if (!this.state.locale) this.state.locale = lang(); }
  Engine.prototype.copy = function () { return COPY[this.state.locale || lang()]; };
  Engine.prototype.options = function () {
    var c = this.copy();
    if (!this.state.scenario) return Object.keys(c.buttons).map(function (id) { return { id: id, label: c.buttons[id] }; });
    if (this.state.scenario === "catalogue" && this.state.step === "productFamily") {
      var english = this.state.locale === "en";
      return [
        { id: "ups", fr: "UPS industriels", en: "Industrial UPS" },
        { id: "dc", fr: "Systèmes DC", en: "DC systems" },
        { id: "inverter", fr: "Onduleurs industriels", en: "Industrial inverters" },
        { id: "quality", fr: "Qualité réseau", en: "Power quality" },
        { id: "storage", fr: "Solaire & stockage", en: "Solar & storage" },
        { id: "ev", fr: "Recharge EV", en: "EV charging" }
      ].map(function (family) { return { id: family.id, label: english ? family.en : family.fr }; });
    }
    if (this.state.step === "specification") return [{ id: "attach_file", label: this.state.locale === "en" ? "Attach the technical file" : "Joindre le dossier technique", action: "attachment" }];
    if (this.state.step === "addition") return [{ id: "attach_file", label: this.state.locale === "en" ? "Attach a document" : "Joindre un document", action: "attachment" }, { id: "back_to_review", label: this.state.locale === "en" ? "Back to summary" : "Retour au récapitulatif" }];
    if (this.state.step === "review") return [{ id: "confirm_lead", label: this.state.locale === "en" ? "Confirm and send" : "Valider et transmettre" }, { id: "add_precision", label: this.state.locale === "en" ? "Add information" : "Ajouter une précision" }];
    return [];
  };
  Engine.prototype.expertOptions = function () {
    var c = this.copy(), contacts = (root.LANCINET_CONFIG || {}).contacts || {};
    return [
      { id: "expert", label: this.state.locale === "en" ? "Describe my request" : "Décrire ma demande" },
      { id: "email", label: "E-mail", href: "mailto:" + (contacts.email || "contact@im-energie.com") },
      { id: "whatsapp", label: "WhatsApp", href: contacts.whatsapp || "https://wa.me/905428911255" },
      { id: "phone", label: this.state.locale === "en" ? "Call IM Energie" : "Appeler IM Énergie", href: "tel:" + String(contacts.phoneTR || "+905428911255").replace(/\s/g, "") }
    ];
  };
  Engine.prototype.contactOnlyOptions = function () {
    return this.expertOptions().filter(function (option) { return option.id !== "expert"; });
  };
  Engine.prototype.retryOptions = function () {
    return [{ id: "confirm_lead", label: this.state.locale === "en" ? "Try sending again" : "Réessayer l’envoi" }].concat(this.contactOnlyOptions());
  };
  Engine.prototype.catalogueExpertOptions = function () {
    var c = this.copy();
    return [{ id: "catalogue", label: c.buttons.catalogue, href: "catalogue.html" }, { id: "expert", label: c.buttons.expert }];
  };
  Engine.prototype.catalogueResultOptions = function (family) {
    var english = this.state.locale === "en";
    var slugs = { ups: "ups", dc: "rectifier", inverter: "inverter" };
    var familyNorm = normalized(family), slug = slugs[familyNorm] || "";
    if (!slug && /\b(ups|industrial ups)\b/.test(familyNorm)) slug = "ups";
    if (!slug && /\b(onduleurs? industriels?|industrial inverters?)\b/.test(familyNorm)) slug = "inverter";
    if (!slug && /\b(systeme dc|dc system|redresseur|rectifier)\b/.test(familyNorm)) slug = "rectifier";
    var storage = familyNorm === "storage" || /\b(solaire|solar|stockage|storage|bess)\b/.test(familyNorm);
    var ev = familyNorm === "ev" || /\b(recharge ev|ev charging)\b/.test(familyNorm);
    var href = slug ? "catalogue.html?category=" + slug : storage ? "catalogue.html?search=BESS" : "catalogue.html";
    if (ev) return [{ id: "expert", label: english ? "Forward my request" : "Transmettre ma demande" }].concat(this.expertOptions().filter(function (option) { return option.id !== "expert"; }));
    return [
      { id: "open_catalogue", label: english ? "Open the selected solutions" : "Ouvrir les solutions sélectionnées", href: href },
      { id: "expert", label: english ? "Talk to an expert" : "Parler à un expert" }
    ];
  };
  Engine.prototype.prompt = function () {
    if (!this.state.scenario) return this.copy().choose;
    return this.copy().prompts[this.state.step] || this.copy().choose;
  };
  Engine.prototype.reviewText = function () {
    var d = this.state.data || {}, english = this.state.locale === "en";
    var technical = [projectSummary(d, english) || d.specificationKnown, d.specification].filter(Boolean).join("\n");
    var rows = [
      [english ? "Request" : "Demande", d.projectContext || d.need || d.scope],
      [english ? "Technical information" : "Informations techniques", technical],
      [english ? "Company" : "Société", d.company],
      [english ? "Country" : "Pays", d.country],
      [english ? "Contact" : "Contact", d.name],
      ["E-mail", d.email],
      [english ? "Phone" : "Téléphone", d.phone],
      [english ? "Document" : "Document", d.technicalDocument ? (english ? "Attached" : "Joint") : null]
    ].filter(function (row) { return row[1]; });
    if (d.additionalInformation) rows.push([english ? "Additional information" : "Précision complémentaire", d.additionalInformation]);
    return (english ? "Here is the summary of your request. Please check the information before confirming:" : "Voici le récapitulatif de votre demande. Vérifiez les informations avant validation :") + "\n\n" + rows.map(function (row) { return row[0] + " : " + row[1]; }).join("\n");
  };
  Engine.prototype.enterReview = function () {
    this.state.step = "review"; this.touch();
    return { text: this.reviewText(), options: this.options(), review: true };
  };
  Engine.prototype.advance = function (after) {
    var flow = FLOW[this.state.scenario], data = this.state.data;
    this.state.step = flow.slice(flow.indexOf(after) + 1).find(function (step) { return !data[step]; });
    if (!this.state.step) return this.enterReview();
    this.touch();
    return { text: this.prompt(), options: this.options() };
  };
  Engine.prototype.start = function (scenario) {
    if (!FLOW[scenario]) return { text: this.copy().unavailable, options: this.options() };
    this.state.scenario = scenario; this.state.step = FLOW[scenario][0]; this.state.data = { scenario: scenario }; this.state.sent = false; this.state.misunderstandings = 0; this.touch();
    return { text: this.copy().openings[scenario] + " " + this.prompt(), options: this.options() };
  };
  Engine.prototype.general = function (value) {
    var valueNorm = normalized(value), c = this.copy(), country = countryFrom(value);
    var evMention = /\b(bornes?|recharge ev|ev charging)\b/.test(valueNorm);
    if (/^(bonjour|bonsoir|salut|hello|hi|good morning|good evening)$/.test(valueNorm)) return { text: c.greeting, options: this.options() };
    if (fuzzyHas(valueNorm, ["livrez", "livrer", "livraison", "expediez", "expedition", "deliver", "delivery", "shipping"])) {
      var deliveryPrefix = country && country.name ? c.locationFound.replace("{country}", country.name) : "";
      return { text: (deliveryPrefix ? deliveryPrefix + " " : "") + c.delivery, officialPrefix: deliveryPrefix, knowledgeKey: "delivery_presence", options: this.expertOptions() };
    }
    if (/\b(ou etes vous|situe|situes|localise|adresse|bureau|agence|present|intervenez|sommes a|basee|bases|where are you|office|based in)\b/.test(valueNorm) || fuzzyHas(valueNorm, ["localisation", "representation", "representant", "presence", "representative", "represented"])) {
      if (country && country.ambiguous) return { text: c.locationAmbiguous, options: [{ id: "République démocratique du Congo", label: "RDC" }, { id: "République du Congo", label: "République du Congo" }] };
      var presencePrefix = country && country.name ? c.locationFound.replace("{country}", country.name) : "";
      return { text: (presencePrefix ? presencePrefix + " " : "") + c.presence, officialPrefix: presencePrefix, knowledgeKey: "delivery_presence", options: this.expertOptions() };
    }
    if (/\b(profile? (entreprise|societe|company)|company profile|brochure entreprise|presentation entreprise)\b/.test(valueNorm)) {
      var profileEnglish = this.state.locale === "en";
      return { text: c.profile, options: [{
        id: "profile",
        label: profileEnglish ? "Download profile" : "Télécharger le profil",
        href: profileEnglish ? "content/accueil/documents/profil-entreprise-en.pdf" : "content/accueil/documents/profil-entreprise-fr.pdf"
      }] };
    }
    if (productMention(valueNorm) && /\b(fiche technique|fiches techniques|datasheet|datasheets|documentation|document technique|informations sur|information sur|information about|catalogue)\b/.test(valueNorm)) return evMention ? { text: c.catalogueUnavailable, options: this.expertOptions() } : { text: c.productOfficial, knowledgeKey: "products", options: this.catalogueExpertOptions() };
    if (/\b(puissance|maximale|maximum|minimum|plage|marge|production|rendement|autonomie|surcharge|tolerance|temperature|ip[0-9]+|redondance|evolutivite|dimensions|poids|performance|output|efficiency|runtime|overload)\b/.test(valueNorm) || fuzzyHas(valueNorm, ["capacite", "capacity", "production margin"])) return { text: c.capability, knowledgeKey: "capabilities", options: this.catalogueExpertOptions() };
    if (productMention(valueNorm) && (/\b(avez vous|proposez vous|vendez vous|faites vous|do you have|do you offer|sell)\b/.test(valueNorm) || fuzzyHas(valueNorm, ["avez vous", "proposez vous", "vendez vous"]))) return evMention ? { text: c.catalogueUnavailable, options: this.expertOptions() } : { text: c.productOfficial, knowledgeKey: "products", options: this.catalogueExpertOptions() };
    if (/\b(prix|cout|tarif|devis|stock|disponible|disponibilite|delai|combien|price|cost|quote|stock|availability|lead time|how much)\b/.test(valueNorm)) return { text: c.price, knowledgeKey: "pricing", options: this.expertOptions() };
    if (/\b(installation|installer|mise en service|maintenance|depannage|reparation|reparer|panne|support|formation|pieces detachees|service apres vente|sav|reclamation|suivi de commande|commande en cours|commissioning|repair|breakdown|training|spare parts|after sales|complaint|existing order|order status)\b/.test(valueNorm)) return { text: c.service, options: this.contactOnlyOptions() };
    if (/\b(dimensionner|dimensionnement|calculer|calcul|quel ups|quelle puissance|quelle batterie|recommander|choisir|diagnostic|sizing|calculate|recommend|which ups|which battery|diagnose)\b/.test(valueNorm)) return { text: c.technical, options: this.contactOnlyOptions() };
    if (/\b(garantie|garanties|norme|normes|certification|certifications|certifie|atex|fat|rapport de test|certificat origine|warranty|warranties|standard|standards|certified|test report)\b/.test(valueNorm)) return { text: c.compliance, knowledgeKey: "compliance", options: this.expertOptions() };
    if (/\b(qui etes vous|qui es tu|who are you|ton role|votre role)\b/.test(valueNorm)) return { text: c.identity, knowledgeKey: "role", options: this.options() };
    if (/\b(fabricants?|fabriquants?|fabrican|fabrication|fabriquer|fabrique|manufacturer|manufacture)\b/.test(valueNorm) || fuzzyHas(valueNorm, ["fabricant", "fabriquant"])) return { text: c.manufacturer, knowledgeKey: "activity", options: this.expertOptions() };
    if (/\b(que faites vous|vos activites|votre activite|what do you do|im energie)\b/.test(valueNorm)) return { text: c.company, knowledgeKey: "activity", options: this.options() };
    if (/\b(contact|coordonnees|telephone|numero|email|e mail|whatsapp|joindre|appeler|responsable|commercial|expert|contact details|phone|call)\b/.test(valueNorm)) return { text: c.contact, options: this.expertOptions() };
    return null;
  };
  Engine.prototype.route = function (value) {
    var raw = clean(value), valueNorm = normalized(raw), c = this.copy();
    if (valueNorm === "expert" && this.state.data.pendingNeed) {
      var pending = this.state.data;
      this.start("expert");
      this.state.data = Object.assign({}, pending, { scenario: "expert", need: pending.pendingNeed });
      delete this.state.data.pendingNeed;
      return this.advance("need");
    }
    if (this.state.data.pendingNeed && /\b(correction|corriger|instead|rather|inchang[eé])\b/i.test(raw)) {
      projectFields(this.state.data, raw);
      groupedContact(this.state.data, raw);
      return { text: this.state.locale === "en" ? "I have updated the request. Would you like to speak with an expert?" : "J’ai mis à jour les éléments de votre demande. Souhaitez-vous parler à un expert ?", options: this.expertOptions() };
    }
    if (productMention(raw) && commercialQuestion(raw)) {
      this.state.data.pendingNeed = raw;
      this.state.data.projectContext = this.state.locale === "en" ? "Industrial equipment quotation" : "Demande de devis pour un équipement industriel";
      projectFields(this.state.data, raw);
      return { text: this.state.locale === "en" ? "The requested price and delivery date require confirmation by our team. I can forward the requirements you provided." : "L’équipe doit confirmer le prix et le délai de livraison demandés. Je peux lui transmettre les exigences déjà communiquées.", options: this.expertOptions() };
    }
    if (FLOW[valueNorm]) return this.start(valueNorm);
    var explicitQuote = /\b(je veux|je souhaite|nous souhaitons|je voudrais|nous voudrions|obtenir|recevoir|faire|etablir|demande de|request a|get a|need a|want a|would like a)\b.*\b(devis|offre commerciale|quotation|quote)\b/.test(valueNorm);
    var nonProjectIntent = /\b(prix|cout|tarif|combien|price|cost|how much|norme|normes|standard|standards|certification|certifications|garantie|garanties|warranty|warranties|maintenance|depannage|reparation|reparer|panne|repair|breakdown|support|installation|commissioning|mise en service|formation|training|pieces detachees|spare parts|dimensionner|dimensionnement|calculer|calcul|diagnostic|sizing|calculate|diagnose|livraison|livrer|delivery|deliver|shipping|fiche technique|datasheet|documentation|document technique|informations sur|information sur|information about|catalogue)\b/.test(valueNorm);
    // Une recherche formulée pour un produit est un projet à qualifier, même si
    // le message contient une puissance ou le mot « capacité ». Cette intention
    // doit être prioritaire sur les réponses documentaires générales.
    if (explicitQuote || (productMention(valueNorm) && !nonProjectIntent && /\b(cherche|cherchons|recherche|recherchons|besoin|avons besoin|voudrais|voudrions|souhaite|souhaitons|souhaiterais|souhaiterions|want|need|looking for|would like)\b/.test(valueNorm))) {
      this.start("project");
      this.state.data.need = raw;
      projectFields(this.state.data, raw);
      groupedContact(this.state.data, raw);
      this.state.step = "specification";
      this.touch();
      return { text: this.prompt(), options: this.options() };
    }
    var general = this.general(raw);
    if (general) {
      var canEscalate = (general.options || []).some(function (option) { return option.id === "expert"; });
      if (canEscalate && !/\b(qui etes vous|qui es tu|who are you|fabricants?|fabriquants?|manufacturer|contact|coordonnees|telephone|email|whatsapp)\b/.test(valueNorm)) this.state.data.pendingNeed = raw;
      this.state.misunderstandings = 0; this.touch(); return general;
    }
    if (/\b(partenaire|partenariat|distributeur|distribution|integrateur|partnership|partner|reseller)\b/.test(valueNorm)) {
      var partnershipReply = this.start("partnership");
      if (/\b(distributeur|distribution|integrateur|reseller|distributor)\b/.test(valueNorm)) {
        this.state.data.partnershipType = raw;
        this.state.step = "scope";
        this.touch();
        partnershipReply.text = c.openings.partnership + " " + this.prompt();
      }
      return partnershipReply;
    }
    if (/\b(expert|commercial|contact|whatsapp|appeler|call|sales)\b/.test(valueNorm)) return this.start("expert");
    if (/\b(catalogue|solution|produit|product|datasheet|fiche technique)\b/.test(valueNorm) && !/\b(cherche|besoin|projet|devis|prix|quantite|quantity)\b/.test(valueNorm)) return this.start("catalogue");
    if (productMention(valueNorm) || /\b(projet|devis|quote|besoin|cherche|need|looking)\b/.test(valueNorm)) {
      this.start("project");
      this.state.data.need = raw;
      projectFields(this.state.data, raw);
      groupedContact(this.state.data, raw);
      this.state.step = "specification";
      this.touch();
      return { text: this.prompt(), options: this.options() };
    }
    this.state.data.pendingNeed = this.state.data.pendingNeed ? this.state.data.pendingNeed + " / " + raw : raw;
    this.state.misunderstandings = Number(this.state.misunderstandings || 0) + 1; this.touch();
    if (this.state.misunderstandings >= 2) return { text: c.escalateUnknown, options: this.contactOnlyOptions() };
    return { text: c.clarify, options: [
      { id: "catalogue", label: c.buttons.catalogue },
      { id: "project", label: c.buttons.project },
      { id: "partnership", label: c.buttons.partnership },
      { id: "expert", label: c.buttons.expert }
    ] };
  };
  Engine.prototype.touch = function () { this.state.updatedAt = Date.now(); this.state.paused = false; };
  Engine.prototype.resume = function () { this.touch(); return { text: this.prompt(), options: this.options() }; };
  Engine.prototype.reset = function () { this.state = initial(); return { text: this.copy().welcome + " " + this.copy().choose, options: this.options() }; };
  Engine.prototype.switchScenario = function (value) {
    var valueNorm = normalized(value), current = this.state.scenario, target = null;
    if (FLOW[valueNorm]) target = valueNorm;
    else if (/\b(devenir|etre|souhaite etre|representer|distribution|distributeur|partenaire|partenariat|partner|partnership|reseller)\b/.test(valueNorm)) target = "partnership";
    else if (/\b(parler a|contacter|joindre|expert|commercial|call|contact|sales)\b/.test(valueNorm)) target = "expert";
    else if (/\b(voir|consulter|ouvrir)\b/.test(valueNorm) && /\b(catalogue|solutions?|produits?)\b/.test(valueNorm)) target = "catalogue";
    else if (/\b(devis|quotation|quote|projet precis|specific project)\b/.test(valueNorm)) target = "project";
    if (target && target !== current) {
      if (target === "expert" && this.state.data.need) {
        this.state.scenario = "expert";
        this.state.data.scenario = "expert";
        return this.advance("need");
      }
      return this.start(target);
    }
    return null;
  };
  Engine.prototype.accept = function (value) {
    value = clean(value); var detectedLocale = messageLanguage(value); if (detectedLocale) this.state.locale = detectedLocale; var c = this.copy();
    if (!this.state.scenario) return this.route(value);
    if (this.state.step === "review") {
      if (normalized(value).replace(/ /g, "_") === "confirm_lead") { this.state.step = "complete"; this.touch(); return { text: c.complete, options: [], complete: true }; }
      if (normalized(value).replace(/ /g, "_") === "add_precision") { this.state.step = "addition"; this.touch(); return { text: this.state.locale === "en" ? "Add your information or attach a document." : "Ajoutez votre précision ou joignez un document.", options: this.options() }; }
      return { text: this.reviewText(), options: this.options(), review: true };
    }
    if (this.state.step === "addition") {
      var additionValue = normalized(value).replace(/ /g, "_");
      if (additionValue === "back_to_review") return this.enterReview();
      if (additionValue === "attachment_added") {
        this.state.data.technicalDocument = true;
        this.state.data.additionalInformation = this.state.locale === "en" ? "Additional document attached" : "Document complémentaire joint";
      } else {
        if (!projectFields(this.state.data, value)) {
          this.state.data.additionalInformation = [this.state.data.additionalInformation, value].filter(Boolean).join(" · ");
        }
      }
      return this.enterReview();
    }
    if (this.state.step === "complete") return { text: this.state.sent ? c.complete : this.reviewText(), options: [] };
    var contactStep = ["country", "company", "name", "email", "phone"].indexOf(this.state.step) >= 0;
    if (contactStep && /@/.test(value) && !email(value)) {
      var field = this.state.step;
      groupedContact(this.state.data, value);
      if (this.state.data[field]) return this.advance(field);
    }
    var switched = this.switchScenario(value);
    if (switched) return switched;
    if (this.state.scenario === "catalogue" && this.state.step === "productFamily" && /\b(je ne sais pas|ne sais pas|aucune idee|pas certain|pas sure|pas sur|i do not know|i don't know|not sure|unsure)\b/.test(normalized(value))) {
      this.state.scenario = "expert";
      this.state.data = { scenario: "expert", need: value };
      this.state.step = "country";
      this.state.misunderstandings = 0;
      this.touch();
      return { text: (this.state.locale === "en" ? "An IM Energie expert will need to review this request." : "Un expert IM Énergie devra examiner cette demande.") + " " + this.prompt(), options: this.options() };
    }
    var pendingCountry = this.state.step === "country" ? countryFrom(value) : null;
    var questionLike = /\?$/.test(value) || /^(qui|que|quel|quelle|quels|quelles|ou|comment|combien|pourquoi|etes|avez|faites|livrez|proposez|vendez|pouvez|do|does|are|is|where|what|how|can)\b/.test(normalized(value));
    var general = pendingCountry && !pendingCountry.ambiguous ? null : (questionLike ? this.general(value) : null);
    if (general) {
      this.state.misunderstandings = 0;
      general.text += " " + this.prompt();
      return general;
    }
    if (this.state.paused) return this.resume();
    var step = this.state.step;
    var noSpecification = false;
    if (step === "specification" && normalized(value).replace(/ /g, "_") === "attachment_added") {
      this.state.data.technicalDocument = true;
      value = this.state.locale === "en" ? "Technical document attached" : "Document technique joint";
    }
    if (step === "specification" && /^(je ne sais pas|je ne connais pas|je n ai pas d autres informations|je n ai pas plus d informations|pas d autres informations|aucune autre information|i do not know|i don t know|i have no other information|no other information)$/i.test(normalized(value))) {
      noSpecification = true;
      value = this.state.locale === "en" ? "Not provided" : "Non communiqué";
    }
    if (step === "country") {
      var place = pendingCountry || countryFrom(value);
      if (place && place.ambiguous) return { text: c.locationAmbiguous, options: [{ id: "République démocratique du Congo", label: "RDC" }, { id: "République du Congo", label: "République du Congo" }] };
      if (place && place.name) {
        this.state.data.country_raw = value;
        this.state.data.country_code = place.code || "";
        this.state.data.location_confidence = place.confidence;
        value = place.name;
      }
    }
    if (step === "email" && !email(value)) return { text: c.invalidEmail, options: [] };
    if (step === "phone") {
      var declinedPhone = /^(je ne souhaite pas communiquer mon numero|je ne souhaite pas donner mon numero|pas de telephone|sans telephone|non communique|i do not wish to provide my number|i prefer not to provide my number|no phone)$/i.test(normalized(value));
      if (declinedPhone) value = this.state.locale === "en" ? "Not provided" : "Non communiqué";
      else if (!phone(value)) return { text: c.invalidPhone, options: [] };
    }
    if (["need", "application", "specification", "scope"].indexOf(step) >= 0 && value.length < 8) return { text: c.tooShort, options: [] };
    if (this.state.data[step] && this.state.data[step] === value) return { text: c.duplicate, options: [] };
    this.state.data[step] = value; this.touch();
    if (["need", "specification"].indexOf(step) >= 0) {
      projectFields(this.state.data, value);
      groupedContact(this.state.data, value);
    }
    var flow = FLOW[this.state.scenario], index = flow.indexOf(step);
    if (index === flow.length - 1) {
      if (this.state.scenario === "catalogue") {
        var selectedFamily = value;
        var selectedFamilyNorm = normalized(selectedFamily);
        var selectedUnavailable = selectedFamilyNorm === "ev" || /\b(recharge ev|ev charging)\b/.test(selectedFamilyNorm);
        this.state.scenario = null;
        this.state.step = null;
        this.touch();
        return { text: selectedUnavailable ? c.catalogueUnavailable : c.catalogueSelected, options: this.catalogueResultOptions(selectedFamily), complete: false };
      }
      return this.enterReview();
    }
    this.state.step = flow.slice(index + 1).find(function (next) { return !this.state.data[next]; }, this);
    if (!this.state.step) return this.enterReview();
    var transitionText = noSpecification ? (this.state.locale === "en" ? "Understood. The IM Energie representative can review the missing information with you." : "D’accord. Le responsable IM Énergie pourra vérifier avec vous les informations manquantes.") : (c.transitions[this.state.step] || c.ack);
    return { text: transitionText + " " + this.prompt(), options: this.options() };
  };
  Engine.prototype.snapshot = function () {
    var d = this.state.data || {};
    return {
      source: "Lancinet", score: this.state.step === "complete" ? 100 : 0,
      lead_type: d.scenario === "partnership" ? "Partnership" : d.scenario === "expert" ? "Expert request" : "Project",
      project_type: d.scenario || "Lancinet", besoin: d.projectContext || d.need || d.scope || "", famille: d.productFamily || "",
      precision: [projectSummary(d, this.state.locale === "en"), d.application, d.specification, d.partnershipType].filter(Boolean).join(" — "), company: d.company || "", country: d.country || "",
      name: d.name || "", email: d.email || "", phone: d.phone || "",
      message: this.reviewText()
    };
  };
  Engine.prototype.pauseIfNeeded = function () {
    if (this.state.scenario && this.state.step !== "complete" && Date.now() - this.state.updatedAt >= (root.LANCINET_CONFIG || {}).inactivityMs) this.state.paused = true;
    return this.state.paused;
  };

  root.LancinetEngine = Engine;
})(window);
