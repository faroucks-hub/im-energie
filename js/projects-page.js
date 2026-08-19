(function(){
  function animateCounter(el){
    var target=parseInt(el.getAttribute('data-target')||'0',10);
    var suffix=el.getAttribute('data-suffix')||'';
    var duration=1800,start=null;
    function step(ts){
      if(!start) start=ts;
      var progress=Math.min((ts-start)/duration,1);
      var ease=1-Math.pow(1-progress,3);
      el.textContent=Math.round(ease*target)+suffix;
      if(progress<1) requestAnimationFrame(step); else el.textContent=target+suffix;
    }
    requestAnimationFrame(step);
  }
  function initCounters(){
    var counters=document.querySelectorAll('.v44-count');
    if(!counters.length) return;
    if(!('IntersectionObserver' in window)){
      counters.forEach(animateCounter); return;
    }
    var observer=new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(entry.isIntersecting){ animateCounter(entry.target); observer.unobserve(entry.target); }
      });
    },{threshold:.5});
    counters.forEach(function(el){observer.observe(el);});
  }
  function initProjectDots(){
    var allowHoverPlayback=window.matchMedia&&window.matchMedia('(hover:hover) and (pointer:fine)').matches;
    var reduceMotion=window.matchMedia&&window.matchMedia('(prefers-reduced-motion:reduce)').matches;
    document.querySelectorAll('.v44-proj-dots').forEach(function(dotsWrap){
      var wrap=dotsWrap.closest('.v44-proj-img-wrap, .v44-featured-image');
      if(!wrap) return;
      var img=wrap.querySelector('img');
      var dots=Array.prototype.slice.call(dotsWrap.querySelectorAll('.v44-proj-dot'));
      var hoverDelay=null;
      var playback=null;
      function selectDot(dot){
        var src=dot.getAttribute('data-img');
        if(src&&img) img.src=src;
        dots.forEach(function(d){d.classList.remove('active');});
        dot.classList.add('active');
      }
      function advance(){
        var current=dots.findIndex(function(dot){return dot.classList.contains('active');});
        selectDot(dots[(current+1+dots.length)%dots.length]);
      }
      function stopPlayback(){
        if(hoverDelay){window.clearTimeout(hoverDelay);hoverDelay=null;}
        if(playback){window.clearInterval(playback);playback=null;}
      }
      dots.forEach(function(dot){
        dot.addEventListener('click',function(e){
          e.stopPropagation();
          selectDot(dot);
        });
      });
      if(allowHoverPlayback&&!reduceMotion&&dots.length>1){
        wrap.addEventListener('mouseenter',function(){
          stopPlayback();
          hoverDelay=window.setTimeout(function(){
            advance();
            playback=window.setInterval(advance,3000);
          },900);
        });
        wrap.addEventListener('mouseleave',stopPlayback);
        document.addEventListener('visibilitychange',function(){if(document.hidden) stopPlayback();});
      }
    });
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
    initCounters();
    initProjectDots();
    applyLancinetLang(localStorage.getItem('ime_lang')||'fr');
    document.querySelectorAll('.ime-lang-switch button').forEach(function(btn){
      btn.addEventListener('click',function(){setTimeout(function(){applyLancinetLang(localStorage.getItem('ime_lang')||'fr');},50);});
    });
  });
})();
