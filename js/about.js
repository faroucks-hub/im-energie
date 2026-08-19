(function(){
  var TEXTS = {
    fr: {
      bubble: "Bonjour, avez-vous besoin d’assistance ?",
      subtitle: "En ligne",
      company: "Invest Mentor Energie",
      placeholder: "Écrivez votre message...",
      btn_catalogue: "Catalogue",
      btn_projects: "Projets",
      btn_quote: "Devis",
      btn_info: "Informations"
    },
    en: {
      bubble: "Hello, do you need assistance?",
      subtitle: "Online",
      company: "Invest Mentor Energie",
      placeholder: "Write your message...",
      btn_catalogue: "Catalogue",
      btn_projects: "Projects",
      btn_quote: "Quote",
      btn_info: "Information"
    }
  };
  function applyLancinetLang(lang){
    var t = TEXTS[lang] || TEXTS.fr;
    var bubble = document.querySelector(".lancinet-ai-message");
    if(bubble) bubble.textContent = t.bubble;
    document.querySelectorAll(".ime-ai-panel-header span").forEach(function(el){
      if(el.textContent.trim() === "En ligne" || el.textContent.trim() === "Online"){
        el.textContent = t.subtitle;
      }
    });
    document.querySelectorAll(".ime-ai-input").forEach(function(el){
      el.placeholder = t.placeholder;
    });
    document.querySelectorAll(".ime-ai-quick button").forEach(function(btn){
      var choice = btn.getAttribute("data-ai-choice");
      if(choice === "catalogue") btn.textContent = t.btn_catalogue;
      if(choice === "projects") btn.textContent = t.btn_projects;
      if(choice === "quote") btn.textContent = t.btn_quote;
      if(choice === "info") btn.textContent = t.btn_info;
    });
  }
  document.addEventListener("DOMContentLoaded", function(){
    applyLancinetLang(localStorage.getItem("ime_lang") || "fr");
    document.querySelectorAll(".ime-lang-switch button").forEach(function(btn){
      btn.addEventListener("click", function(){
        setTimeout(function(){
          applyLancinetLang(localStorage.getItem("ime_lang") || "fr");
        }, 50);
      });
    });
  });
})();
