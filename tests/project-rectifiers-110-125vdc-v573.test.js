const assert = require('assert');
const fs = require('fs');

const data = fs.readFileSync('projects.js', 'utf8');
const page = fs.readFileSync('projects.html', 'utf8');
const search = fs.readFileSync('global-search.js', 'utf8');
const translations = fs.readFileSync('js/ime-translations.js', 'utf8');

[
  'Lot de redresseurs industriels 110/125 VDC',
  'year: "2026"',
  '12 unités · 110/125 VDC · jusqu\'à 100 A',
  'dix redresseurs industriels de type SD3110-15',
  '110 VDC / 15 A',
  'deux redresseurs-chargeurs 125 VDC / 100 A',
  'thyristors 6 pulses',
  '3 200 m d\'altitude',
  'IEC 61850',
  'dispositif de chute de tension de 3,5 V'
].forEach((term) => assert(data.includes(term), `${term}: absent de la fiche projet`));

assert(page.includes('Redresseurs industriels 110/125 VDC'));
assert(page.includes('12 unités <i>·</i> 15 à 100 A'));
assert(search.includes('Redresseurs industriels 110/125 VDC'));
assert(translations.includes('110/125 VDC industrial rectifier package'));

for (const source of [data, page, search]) {
  assert(!/\bEPC\b/i.test(source), 'nom du producteur EPC encore présent dans les projets');
  assert(!source.includes('200 kWh · 110 VDC'), 'ancien projet de stockage encore présent');
  assert(!source.includes('Stockage batteries – Utilities'), 'ancienne recherche projet encore présente');
}

console.log('Projet redresseurs 110/125 VDC V573 : contenu validé.');
