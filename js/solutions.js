(function(){
  function initSideNav(){
    var items=document.querySelectorAll('.sol-sidenav-item');
    var cases=document.querySelectorAll('.sol-usecase[id]');
    if(!items.length||!cases.length) return;
    function updateActive(){
      var scrollY=window.scrollY+140;
      var active=cases[0].id;
      cases.forEach(function(c){ if(c.offsetTop<=scrollY) active=c.id; });
      items.forEach(function(item){ item.classList.toggle('active', item.getAttribute('href')==='#'+active); });
    }
    window.addEventListener('scroll',updateActive,{passive:true});
    updateActive();
  }
  var LANCINET_TEXTS={
    fr:{bubble:'Bonjour, avez-vous besoin d’assistance ?',placeholder:'Écrivez votre message...',catalogue:'Catalogue',projects:'Projets',quote:'Devis',info:'Informations'},
    en:{bubble:'Hello, do you need assistance?',placeholder:'Write your message...',catalogue:'Catalogue',projects:'Projects',quote:'Quote',info:'Information'}
  };
  function applyLancinetLang(lang){
    var t=LANCINET_TEXTS[lang]||LANCINET_TEXTS.fr;
    var bubble=document.querySelector('.lancinet-ai-message');
    if(bubble) bubble.textContent=t.bubble;
    document.querySelectorAll('.ime-ai-input').forEach(function(el){el.placeholder=t.placeholder;});
    document.querySelectorAll('.ime-ai-quick button').forEach(function(btn){
      var choice=btn.getAttribute('data-ai-choice');
      if(choice==='catalogue') btn.textContent=t.catalogue;
      if(choice==='projects') btn.textContent=t.projects;
      if(choice==='quote') btn.textContent=t.quote;
      if(choice==='info') btn.textContent=t.info;
    });
  }
  document.addEventListener('DOMContentLoaded',function(){
    initSideNav();
    applyLancinetLang(localStorage.getItem('ime_lang')||'fr');
    document.querySelectorAll('.ime-lang-switch button').forEach(function(btn){
      btn.addEventListener('click',function(){setTimeout(function(){applyLancinetLang(localStorage.getItem('ime_lang')||'fr');},50);});
    });
  });
})();
