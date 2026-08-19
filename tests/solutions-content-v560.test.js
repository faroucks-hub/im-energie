const assert = require('assert');
const fs = require('fs');

const html = fs.readFileSync('solutions.html', 'utf8');
const translations = fs.readFileSync('js/ime-translations.js', 'utf8');

[
  'Sécuriser les charges critiques malgré un réseau instable.',
  'Construire une alimentation sans point unique de défaillance.',
  'Adapter la conversion électrique au procédé industriel.',
  'Qualification des données d’entrée',
  'Architecture adaptée au projet',
  'Conformité et documentation',
  'Coordination avec le fabricant'
].forEach(text => {
  assert(html.includes(text), `Texte technique absent : ${text}`);
  assert(translations.includes(JSON.stringify(text)), `Traduction absente : ${text}`);
});

assert(!/[—–]/.test(html), 'Un tiret rédactionnel artificiel subsiste dans la page Solutions.');
assert(!html.includes('Réponse technique garantie'), 'La garantie de réponse non justifiée subsiste.');
assert(!html.includes('Relations directes avec Siemens'), 'L’affirmation fabricant non justifiée subsiste.');
assert(!html.includes('projets Oil &amp; Gas livrés'), 'Le chiffre sectoriel non documenté subsiste.');

const validCategories = new Set(['ups', 'rectifier', 'inverter', 'fc', 'transfer', 'avr', 'dcdc', 'ev', 'hfups', 'bess', 'solar']);
for (const [, category] of html.matchAll(/catalogue\.html\?category=([a-z0-9-]+)/g)) {
  assert(validCategories.has(category), `Filtre catalogue invalide : ${category}`);
}

console.log('Solutions V560: contenu technique, traductions et liens catalogue validés.');
