const assert = require('assert');
const fs = require('fs');

const data = fs.readFileSync('projects.js', 'utf8');
const page = fs.readFileSync('projects.html', 'utf8');
const search = fs.readFileSync('global-search.js', 'utf8');
const translations = fs.readFileSync('js/ime-translations.js', 'utf8');

['500 kVA', '3 × 400 VAC', '12 pulses', '480 V DC', '40 blocs VRLA de 12 V',
 '60 A', '16 semaines', 'français et en anglais', 'arrêt d\'urgence EPO'].forEach((term) => {
  assert(data.includes(term), `${term}: absent de la fiche projet`);
});

assert(page.includes('<strong>500 kVA</strong>'));
assert(page.includes('<strong>400 VAC</strong>'));
assert(page.includes('<strong>16 semaines</strong>'));
assert(data.includes('year: "2025"'));
assert(search.includes('500 kVA'));
assert(search.includes('12-pulse'));
assert(translations.includes('The industrial partner completed the UPS in 16 weeks.'));

for (const source of [data, page, search, translations]) {
  assert(!/120\s*kVA/i.test(source), 'ancienne référence 120 kVA encore présente');
}

console.log('Projet UPS 500 kVA V570 : contenu et traductions validés.');
