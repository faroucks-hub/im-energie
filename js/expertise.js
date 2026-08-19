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
(function(){
  function ready(fn){ if(document.readyState !== 'loading') fn(); else document.addEventListener('DOMContentLoaded', fn); }
  ready(function(){
    var modal = document.querySelector('.imex-video-modal');
    if(!modal) return;
    var frame = modal.querySelector('[data-video-frame]');
    var title = modal.querySelector('[data-video-modal-title]');
    var desc = modal.querySelector('[data-video-modal-desc]');
    var placeholder = '<div class="imex-video-placeholder">Vidéo à intégrer</div>';
    function isValidYoutubeId(id){
      return !!(id && /^[A-Za-z0-9_-]{8,}$/.test(id) && id.indexOf('YOUTUBE_ID_') !== 0);
    }
    function youtubeEmbedUrl(id){
      var params = 'autoplay=1&rel=0&modestbranding=1';
      if(window.location.protocol === 'http:' || window.location.protocol === 'https:'){
        params += '&origin=' + encodeURIComponent(window.location.origin);
      }
      return 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) + '?' + params;
    }
    function youtubeThumbUrl(id){
      return 'https://img.youtube.com/vi/' + encodeURIComponent(id) + '/maxresdefault.jpg';
    }
    var youtubeConfig = window.IME_EXPERTISE_YOUTUBE || {};
    document.querySelectorAll('.imex-video-item[data-youtube-key]').forEach(function(card){
      var key = card.getAttribute('data-youtube-key');
      var configuredId = youtubeConfig[key];
      if(configuredId){
        card.setAttribute('data-youtube-id', configuredId);
      }
    });
    function activeLanguage(){
      var lang = 'fr';
      try { lang = (localStorage.getItem('ime_lang') || document.documentElement.lang || 'fr') === 'en' ? 'en' : 'fr'; } catch(e) {}
      return lang;
    }
    function youtubeIdFor(card, lang){
      return card.getAttribute('data-youtube-id-' + lang) || card.getAttribute('data-youtube-id') || '';
    }
    function refreshYoutubeThumbs(){
      var lang = activeLanguage();
      document.querySelectorAll('.imex-video-item').forEach(function(card){
        var yid = youtubeIdFor(card, lang);
        var thumb = card.querySelector('.imex-youtube-thumb');
        if(thumb && isValidYoutubeId(yid)) thumb.style.setProperty('--thumb', 'url("' + youtubeThumbUrl(yid) + '")');
      });
    }
    refreshYoutubeThumbs();
    document.querySelectorAll('.ime-lang-switch button').forEach(function(btn){
      btn.addEventListener('click', function(){ setTimeout(refreshYoutubeThumbs, 60); });
    });
    function openVideo(btn){
      var lang = activeLanguage();
      var src = btn.getAttribute('data-video-src-' + lang) || btn.getAttribute('data-video-src') || '';
      var poster = btn.getAttribute('data-video-poster') || '';
      var youtubeId = youtubeIdFor(btn, lang);
      var label = btn.getAttribute('data-video-title-' + lang) || btn.getAttribute('data-video-title') || 'Vidéo';
      var description = btn.getAttribute('data-video-desc-' + lang) || btn.getAttribute('data-video-desc') || '';
      if(title) title.textContent = label;
      if(desc) desc.textContent = description;
      if(frame){
        var safeLabel = label.replace(/"/g,'');
        if(isValidYoutubeId(youtubeId)){
          frame.innerHTML = '<iframe src="'+youtubeEmbedUrl(youtubeId)+'" title="'+safeLabel+'" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>';
        } else if(src && src.match(/\.mp4($|\?)/i)){
          frame.innerHTML = '<video controls playsinline preload="metadata" src="'+src+'" poster="'+poster+'" title="'+safeLabel+'"></video>';
        } else {
          frame.innerHTML = src ? '<iframe src="'+src+'" title="'+safeLabel+'" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>' : placeholder;
        }
      }
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden','false');
      document.body.style.overflow = 'hidden';
    }
    function closeVideo(){
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden','true');
      if(frame) frame.innerHTML = placeholder;
      if(desc) desc.textContent = '';
      document.body.style.overflow = '';
    }
    document.querySelectorAll('.imex-video-item').forEach(function(btn){
      btn.addEventListener('click', function(){ openVideo(btn); });
    });
    modal.querySelectorAll('[data-video-close]').forEach(function(el){ el.addEventListener('click', closeVideo); });
    document.addEventListener('keydown', function(e){ if(e.key === 'Escape' && modal.classList.contains('is-open')) closeVideo(); });
  });
})();
