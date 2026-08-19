(function(){
  function closeAll(except){
    document.querySelectorAll('.ime-nav-dropdown.ime-open').forEach(function(el){
      if(el!==except){ el.classList.remove('ime-open'); }
    });
  }
  function init(){
    document.querySelectorAll('.mobile-toggle').forEach(function(toggle){
      if(toggle.dataset.mobileMenuReady === '1') return;
      toggle.dataset.mobileMenuReady = '1';
      toggle.setAttribute('aria-label','Ouvrir le menu');
      toggle.setAttribute('aria-expanded','false');
      toggle.addEventListener('click', function(){
        var open = document.body.classList.toggle('menu-open');
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        toggle.textContent = open ? '×' : '☰';
        if(!open) closeAll();
      });
    });
    document.querySelectorAll('.ime-nav-dropdown > a').forEach(function(trigger){
      if(trigger.dataset.dropdownReady === '1') return;
      trigger.dataset.dropdownReady = '1';
      trigger.classList.add('ime-solutions-trigger');
      trigger.setAttribute('aria-haspopup','true');
      trigger.setAttribute('aria-expanded','false');
      trigger.addEventListener('click', function(e){
        var wrapper = trigger.closest('.ime-nav-dropdown');
        if(!wrapper) return;
        if(!wrapper.classList.contains('ime-open')){
          e.preventDefault();
          closeAll(wrapper);
          wrapper.classList.add('ime-open');
          trigger.setAttribute('aria-expanded','true');
        }
      });
    });
    document.addEventListener('click', function(e){
      if(!e.target.closest('.ime-nav-dropdown')){
        closeAll();
        document.querySelectorAll('.ime-nav-dropdown > a').forEach(function(a){a.setAttribute('aria-expanded','false');});
      }
    });
    document.addEventListener('keydown', function(e){
      if(e.key === 'Escape'){
        closeAll();
        document.querySelectorAll('.ime-nav-dropdown > a').forEach(function(a){a.setAttribute('aria-expanded','false');});
      }
    });
    document.querySelectorAll('.ime-dropdown-menu a').forEach(function(link){
      link.addEventListener('click', function(){
        closeAll();
        document.body.classList.remove('menu-open');
        document.querySelectorAll('.mobile-toggle').forEach(function(toggle){
          toggle.setAttribute('aria-expanded','false');
          toggle.textContent='☰';
        });
      });
    });
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
