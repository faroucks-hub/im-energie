const assert = require('assert');
const fs = require('fs');

const data = fs.readFileSync('projects.js', 'utf8');
const page = fs.readFileSync('projects.html', 'utf8');
const search = fs.readFileSync('global-search.js', 'utf8');
const translations = fs.readFileSync('js/ime-translations.js', 'utf8');

[
  'Système redresseur modulaire 110 VDC',
  'year: "2026"',
  '320 A installés · 280 A en N+1 · 110 VDC',
  'huit modules redresseurs Alpha de 40 A en configuration 7+1',
  'Sept modules garantissent 280 A en régime N+1',
  'chute de tension 250 A à deux niveaux',
  'armoire IP54',
  '55 cellules Sunlight 2 V de type 12 OPzV 1500',
  'boîte à fusibles batterie'
].forEach((term) => assert(data.includes(term), `${term}: absent de la fiche projet`));

assert(page.includes('Système redresseur modulaire 110 VDC'));
assert(page.includes('320 A installés <i>·</i> 280 A en N+1'));
assert(search.includes('Redresseur modulaire 110 VDC'));
assert(translations.includes('110 VDC modular rectifier system'));

for (const source of [data, page, search]) {
  assert(!source.includes('400 kVA · 400 VAC · Data center'), 'ancien projet UPS modulaire encore présent');
  assert(!source.includes('UPS modulaire – Data Center'), 'ancienne recherche projet encore présente');
}

console.log('Projet redresseur modulaire 110 VDC V572 : contenu validé.');
