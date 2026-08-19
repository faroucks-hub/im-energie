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
