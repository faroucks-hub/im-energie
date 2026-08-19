const assert = require('assert');
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const pages = ['index.html','about.html','solutions.html','expertise.html','projects.html','contact.html','catalogue.html'];
const responsive = fs.readFileSync(path.join(root,'css/core/responsive.css'),'utf8');
const navigation = fs.readFileSync(path.join(root,'js/nav-dropdown.js'),'utf8');

assert(responsive.includes('body.menu-open .menu{display:flex!important}'));
assert(responsive.includes('.ime-nav-dropdown.ime-open .ime-dropdown-menu{display:block!important'));
assert(navigation.includes("document.body.classList.toggle('menu-open')"));
assert(navigation.includes("toggle.setAttribute('aria-expanded', open ? 'true' : 'false')"));

for(const page of pages){
  const html = fs.readFileSync(path.join(root,page),'utf8');
  assert(html.includes('<button class="mobile-toggle" type="button">☰</button>'), `${page}: bouton mobile absent`);
  assert(!html.includes("onclick=\"document.body.classList.toggle('menu-open')\""), `${page}: ancien gestionnaire présent`);
  assert(html.includes('js/nav-dropdown.js?v=5441'), `${page}: cache du script non actualisé`);
  assert(html.includes('css/core/responsive.css?v=5441'), `${page}: correctif CSS mobile absent`);
}

console.log('Mobile navigation tests passed.');
