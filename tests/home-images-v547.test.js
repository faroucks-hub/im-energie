const fs=require('fs');
const path=require('path');
const assert=require('assert');

const html=fs.readFileSync('index.html','utf8');
const js=fs.readFileSync('js/index.js','utf8');
const css=fs.readFileSync('css/pages/home-hero-carousel.css','utf8');

assert(html.includes('data-home-hero-carousel data-interval="4000"'));
assert.strictEqual((html.match(/<img class="ime-home-hero-slide/g)||[]).length,5);
assert(html.includes('hero-principal.webp?v=547'));
['hero-principal-2.webp','hero-principal-3.webp'].forEach(name=>{
  assert(html.includes(`${name}?v=547`),`${name}: référence absente`);
  assert(fs.existsSync(path.join('content/accueil/images',name)),`${name}: fichier absent`);
});
assert(html.includes('hero-principal-4.webp?v=555'),'hero-principal-4.webp: cache non actualisé');
assert(fs.existsSync(path.join('content/accueil/images','hero-principal-4.webp')));

assert(html.includes('hero-principal-5.webp?v=549'),'hero-principal-5.webp: cache non actualisé');
assert(fs.existsSync(path.join('content/accueil/images','hero-principal-5.webp')));
['solution-ups.webp','solution-batteries.webp','solution-accessoires-pieces.webp'].forEach(name=>{
  assert(html.includes(`${name}?v=547`),`${name}: cache non actualisé`);
});
assert(html.includes('content/accueil/images/solution-onduleurs.webp'));
assert(!html.includes('solution-onduleurs.webp?v=547'));
assert(js.includes("window.setInterval(function(){show(current+1);},interval)"));
assert(js.includes("document.addEventListener('visibilitychange'"));
assert(css.includes('.ime-home-hero-slide.is-active'));
assert(css.includes('@media(prefers-reduced-motion:reduce)'));
console.log('Accueil images et carrousel actuel: tests OK');
