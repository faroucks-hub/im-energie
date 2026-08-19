(function (root) {
  "use strict";

  root.LANCINET_CONFIG = Object.freeze({
    version: "v569-human-conversation",
    apiPath: "/functions/v1/lancinet-chat",
    localeKey: "ime_lang",
    sessionKey: "ime_lancinet_v516",
    sessionLifetimeMs: 60 * 60 * 1000,
    inactivityMs: 6 * 60 * 1000,
    maxMessageLength: 1500,
    typingDelayMs: 2200,
    researchDelayMs: 3000,
    contacts: Object.freeze({
      email: "contact@im-energie.com",
      whatsapp: "https://wa.me/905428911255",
      phoneTR: "+90 542 891 12 55",
      phoneCI: "+225 077 992 29 82"
    })
  });
})(window);
