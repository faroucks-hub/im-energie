/* IME Company Links - V388
   Centralized links for website social/contact buttons.
   Update this file only if the official company links change.
*/
window.IME_CONFIG = {
  whatsapp: "https://wa.me/905428911255",
  linkedin: "https://www.linkedin.com/showcase/invest-mentor-energies/",
  facebook: "https://www.facebook.com/Investmentorenergie",
  instagram: "https://www.instagram.com/invest.mentor/",
  email: "mailto:contact@im-energie.com",
  phoneTR: "tel:+905428911255",
  phoneCI: "tel:+2250779922982"
};

(function applyImeCompanyLinks(){
  function apply(){
    var cfg = window.IME_CONFIG || {};
    document.querySelectorAll("[data-ime-link]").forEach(function(el){
      var key = el.getAttribute("data-ime-link");
      if (!cfg[key]) return;
      el.setAttribute("href", cfg[key]);
      if (key === "facebook" || key === "linkedin" || key === "instagram" || key === "whatsapp") {
        el.setAttribute("target", "_blank");
        el.setAttribute("rel", "noopener noreferrer");
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", apply);
  } else {
    apply();
  }
})();

/* IME WhatsApp flottant - V589
   Apparition après défilement, fermeture pour la session,
   WhatsApp reste secondaire par rapport à Lancinet.
*/
(function initImeFloatingWhatsapp(){
  function init(){
    if (document.getElementById("ime-floating-whatsapp")) return;

    var cfg = window.IME_CONFIG || {};
    if (!cfg.whatsapp) return;

    if (sessionStorage.getItem("imeWhatsappDismissed") === "1") return;

    var isEnglish = (document.documentElement.lang || "").toLowerCase().indexOf("en") === 0;

    var message = isEnglish
      ? "Hello IM-Energie, I would like to discuss a project with you."
      : "Bonjour IM-Énergie, je souhaite échanger avec vous concernant un projet.";

    var wrapper = document.createElement("div");
    wrapper.id = "ime-floating-whatsapp";
    wrapper.className = "ime-floating-whatsapp";
    wrapper.setAttribute("aria-hidden", "true");

    var link = document.createElement("a");
    link.className = "ime-floating-whatsapp__link";
    link.href = cfg.whatsapp + "?text=" + encodeURIComponent(message);
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.setAttribute(
      "aria-label",
      isEnglish ? "Contact us on WhatsApp" : "Nous contacter sur WhatsApp"
    );
    link.title = isEnglish ? "Contact us on WhatsApp" : "Nous contacter sur WhatsApp";

    link.innerHTML =
      '<svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">' +
      '<path fill="currentColor" d="M16.004 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.257.59 4.46 1.71 6.4L3.2 28.8l6.56-1.72A12.73 12.73 0 0 0 16.004 28.8c7.056 0 12.796-5.74 12.796-12.8S23.06 3.2 16.004 3.2zm0 23.2a10.36 10.36 0 0 1-5.28-1.444l-.38-.224-3.892 1.02 1.04-3.796-.248-.392A10.35 10.35 0 0 1 5.604 16c0-5.736 4.664-10.4 10.4-10.4 5.732 0 10.396 4.664 10.396 10.4s-4.664 10.4-10.396 10.4zm5.704-7.792c-.312-.156-1.848-.912-2.136-1.016-.284-.104-.492-.156-.7.156-.208.312-.804 1.016-.988 1.224-.18.208-.364.236-.676.08-.312-.156-1.316-.484-2.508-1.544-.928-.828-1.556-1.852-1.74-2.164-.18-.312-.02-.48.136-.636.14-.14.312-.364.468-.548.156-.18.208-.312.312-.52.104-.208.052-.392-.028-.548-.076-.156-.7-1.692-.96-2.316-.252-.608-.512-.524-.7-.532l-.596-.012c-.208 0-.548.076-.832.392-.288.312-1.092 1.068-1.092 2.604s1.12 3.02 1.276 3.228c.156.208 2.204 3.364 5.336 4.72.744.324 1.328.516 1.78.66.748.236 1.428.204 1.968.124.6-.088 1.848-.756 2.108-1.484.26-.728.26-1.352.184-1.484-.08-.132-.288-.208-.6-.364z"/>' +
      '</svg>';

    var close = document.createElement("button");
    close.type = "button";
    close.className = "ime-floating-whatsapp__close";
    close.innerHTML = "&times;";
    close.setAttribute(
      "aria-label",
      isEnglish ? "Hide WhatsApp button" : "Masquer le bouton WhatsApp"
    );

    close.addEventListener("click", function(){
      sessionStorage.setItem("imeWhatsappDismissed", "1");
      wrapper.classList.remove("is-visible");
      wrapper.setAttribute("aria-hidden", "true");

      window.setTimeout(function(){
        wrapper.remove();
      }, 250);
    });

    wrapper.appendChild(link);
    wrapper.appendChild(close);
    document.body.appendChild(wrapper);

    function updateVisibility(){
      if (window.scrollY > 100) {
        wrapper.classList.add("is-visible");
        wrapper.setAttribute("aria-hidden", "false");
      } else {
        wrapper.classList.remove("is-visible");
        wrapper.setAttribute("aria-hidden", "true");
      }
    }

    window.addEventListener("scroll", updateVisibility, { passive: true });
    updateVisibility();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
