(function(){
  function initHomeHeroCarousel(){
    var root=document.querySelector('[data-home-hero-carousel]');
    if(!root) return;
    var slides=Array.prototype.slice.call(root.querySelectorAll('.ime-home-hero-slide'));
    var dots=Array.prototype.slice.call(root.querySelectorAll('.ime-home-hero-dots button'));
    if(slides.length<2) return;
    var current=0;
    var timer=null;
    var interval=parseInt(root.getAttribute('data-interval'),10)||4000;
    function show(index){
      current=(index+slides.length)%slides.length;
      slides.forEach(function(slide,i){slide.classList.toggle('is-active',i===current);});
      dots.forEach(function(dot,i){
        dot.classList.toggle('is-active',i===current);
        if(i===current) dot.setAttribute('aria-current','true');
        else dot.removeAttribute('aria-current');
      });
    }
    function stop(){if(timer){window.clearInterval(timer);timer=null;}}
    function start(){
      stop();
      if(document.hidden) return;
      timer=window.setInterval(function(){show(current+1);},interval);
    }
    dots.forEach(function(dot,index){dot.addEventListener('click',function(){show(index);start();});});
    root.addEventListener('mouseenter',stop);
    root.addEventListener('mouseleave',start);
    root.addEventListener('focusin',stop);
    root.addEventListener('focusout',start);
    document.addEventListener('visibilitychange',function(){if(document.hidden) stop();else start();});
    show(0);
    start();
  }
  function bindSolutionsDropdown(){
    document.querySelectorAll('.ime-nav-dropdown > a').forEach(function(trigger){
      trigger.classList.add('ime-solutions-trigger');
      trigger.addEventListener('click', function(e){
        var wrapper = trigger.closest('.ime-nav-dropdown');
        if(wrapper && !wrapper.classList.contains('ime-open')){
          e.preventDefault();
          document.querySelectorAll('.ime-nav-dropdown.ime-open').forEach(function(el){
            if(el !== wrapper) el.classList.remove('ime-open');
          });
          wrapper.classList.add('ime-open');
        }
      });
    });
    document.addEventListener('click', function(e){
      if(!e.target.closest('.ime-nav-dropdown')){
        document.querySelectorAll('.ime-nav-dropdown.ime-open').forEach(function(el){
          el.classList.remove('ime-open');
        });
      }
    });
  }
  var TEXTS = {
    fr: { bubble: 'Bonjour, avez-vous besoin d’assistance ?', placeholder: 'Écrivez votre message...', catalogue: 'Catalogue', projects: 'Projets', quote: 'Devis', info: 'Informations' },
    en: { bubble: 'Hello, do you need assistance?', placeholder: 'Write your message...', catalogue: 'Catalogue', projects: 'Projects', quote: 'Quote', info: 'Information' }
  };
  function applyLancinetLabels(lang){
    var t = TEXTS[lang === 'en' ? 'en' : 'fr'];
    var bubble = document.querySelector('.lancinet-ai-message');
    if(bubble) bubble.textContent = t.bubble;
    document.querySelectorAll('.ime-ai-input').forEach(function(input){
      input.placeholder = t.placeholder;
    });
    document.querySelectorAll('.ime-ai-quick button').forEach(function(btn){
      var choice = btn.getAttribute('data-ai-choice');
      if(choice==='catalogue') btn.textContent=t.catalogue;
      if(choice==='projects') btn.textContent=t.projects;
      if(choice==='quote') btn.textContent=t.quote;
      if(choice==='info') btn.textContent=t.info;
    });
  }
  function showDocumentUnavailable(lang){
    var existing = document.querySelector('.ime-document-toast');
    if(existing) existing.remove();
    var toast = document.createElement('div');
    toast.className = 'ime-document-toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    toast.textContent = lang === 'en'
      ? 'This document is not available in English. Please contact IM Energie.'
      : 'Ce document n’est pas disponible dans cette langue. Veuillez contacter IM Énergie.';
    document.body.appendChild(toast);
    requestAnimationFrame(function(){ toast.classList.add('is-visible'); });
    setTimeout(function(){
      toast.classList.remove('is-visible');
      setTimeout(function(){ toast.remove(); }, 220);
    }, 3600);
  }
  function applyHomeDocuments(lang){
    var english = lang === 'en';
    document.querySelectorAll('[data-ime-document]').forEach(function(link){
      var url = english ? link.dataset.imeEn : link.dataset.imeFr;
      var filename = english ? link.dataset.imeEnName : link.dataset.imeFrName;
      if(url){
        link.href = url;
        if(filename) link.setAttribute('download', filename);
        link.classList.remove('is-unavailable');
        link.setAttribute('aria-disabled', 'false');
        link.textContent = english ? 'Download PDF' : 'Télécharger PDF';
      }else{
        link.removeAttribute('href');
        link.removeAttribute('download');
        link.classList.add('is-unavailable');
        link.setAttribute('aria-disabled', 'true');
        link.textContent = english ? 'Document unavailable' : 'Document indisponible';
      }
      if(!link.dataset.imeAvailabilityBound){
        link.addEventListener('click', function(event){
          if(link.classList.contains('is-unavailable')){
            event.preventDefault();
            showDocumentUnavailable(localStorage.getItem('ime_lang') || 'fr');
          }
        });
        link.dataset.imeAvailabilityBound = 'true';
      }
    });
  }
  document.addEventListener('DOMContentLoaded', function(){
    initHomeHeroCarousel();
    bindSolutionsDropdown();
    var initialLang = localStorage.getItem('ime_lang') || 'fr';
    applyLancinetLabels(initialLang);
    applyHomeDocuments(initialLang);
    document.querySelectorAll('.ime-lang-switch button').forEach(function(btn){
      btn.addEventListener('click', function(){
        setTimeout(function(){
          applyLancinetLabels(localStorage.getItem('ime_lang') || btn.dataset.lang || 'fr');
          applyHomeDocuments(localStorage.getItem('ime_lang') || btn.dataset.lang || 'fr');
        }, 80);
      });
    });
  });
})();
