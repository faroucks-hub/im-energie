const assert = require('assert');
const fs = require('fs');

const data = fs.readFileSync('projects.js', 'utf8');
const page = fs.readFileSync('projects.html', 'utf8');
const search = fs.readFileSync('global-search.js', 'utf8');
const translations = fs.readFileSync('js/ime-translations.js', 'utf8');

[
  'Tableau de distribution 24 VDC – 1 000 A',
  'year: "2026"',
  '1 000 A · 24 VDC · Distribution DC',
  'deux armoires IP43 RAL 7035',
  'protections batterie et départ calibrés à 800 A',
  'deux arrivées redresseurs protégées à 630 A',
  'commande motorisée',
  'surveillance de tension DC haute et basse',
  '14 semaines'
].forEach((term) => assert(data.includes(term), `${term}: absent de la fiche projet`));

assert(page.includes('Tableau de distribution 24 VDC'));
assert(page.includes('1 000 A <i>·</i> 24 VDC'));
assert(search.includes('24 VDC – 1 000 A'));
assert(translations.includes('24 VDC – 1,000 A distribution board'));

for (const source of [data, page, search]) {
  assert(!source.includes('250 A · 220 VDC'), 'ancienne référence 250 A / 220 VDC encore présente');
  assert(!source.includes('Alimentation DC – Télécom'), 'ancien projet télécom encore présent');
}

console.log('Projet distribution 24 VDC 1 000 A V571 : contenu validé.');
