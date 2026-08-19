(function(){
  "use strict";
  function initGallery(){
    var shell = document.querySelector("[data-sol-gallery]");
    if(!shell) return;
    var track = shell.querySelector(".sol-gallery-track");
    var prev = shell.querySelector("[data-sol-gallery-prev]");
    var next = shell.querySelector("[data-sol-gallery-next]");
    if(!track || !prev || !next) return;
    function pause(){
      shell.classList.add("is-paused");
    }
    function resume(){
      shell.classList.remove("is-paused");
    }
    function step(direction){
      pause();
      var card = track.querySelector(".sol-gallery-card");
      var gap = 18;
      var amount = card ? card.getBoundingClientRect().width + gap : 330;
      track.animate(
        [
          { transform: "translateX(0)" },
          { transform: "translateX(" + (-direction * amount) + "px)" }
        ],
        {
          duration: 360,
          easing: "cubic-bezier(.22,1,.36,1)"
        }
      );
      if(direction > 0){
        var first = track.querySelector(".sol-gallery-card");
        if(first) track.appendChild(first);
      }else{
        var cards = track.querySelectorAll(".sol-gallery-card");
        var last = cards[cards.length - 1];
        if(last) track.insertBefore(last, track.firstChild);
      }
      window.clearTimeout(shell.__resumeTimer);
      shell.__resumeTimer = window.setTimeout(resume, 1800);
    }
    shell.addEventListener("mouseenter", pause);
    shell.addEventListener("mouseleave", resume);
    shell.addEventListener("focusin", pause);
    shell.addEventListener("focusout", resume);
    prev.addEventListener("click", function(){
      step(-1);
    });
    next.addEventListener("click", function(){
      step(1);
    });
  }
  document.addEventListener("DOMContentLoaded", initGallery);
})();
