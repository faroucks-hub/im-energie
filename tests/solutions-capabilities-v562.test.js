const assert = require('assert');
const fs = require('fs');

const html = fs.readFileSync('solutions.html', 'utf8');
const translations = fs.readFileSync('js/ime-translations.js', 'utf8');

['1 000', '6 000', '600', '&gt; 400'].forEach(value => {
  assert(html.includes(value), `Capacité absente : ${value}`);
});
assert(!html.includes('10 000'), 'L’ancienne valeur de courant 10 000 A subsiste.');
assert(/<strong>1 000<\/strong><span>kVA<\/span>/.test(html), 'La puissance doit être de 1 000 kVA.');
assert(/<strong>6 000<\/strong><span>A<\/span>/.test(html), 'Le courant continu doit être de 6 000 A.');
assert(html.includes('Capacités indicatives selon la famille d’équipements'), 'Réserve technique absente.');
assert(html.includes('Les performances finales sont confirmées après étude technique.'), 'Confirmation après étude absente.');
assert(!/THDi/i.test(html), 'Le THDi ne doit pas être mentionné sur la page Solutions.');
assert(!/THDi/i.test(translations), 'Le THDi ne doit pas subsister dans les traductions de la page Solutions.');
[
  'Dans les installations Oil &amp; Gas et les réseaux de service public',
  'Pour les data centers et les infrastructures télécom',
  'Dans l’industrie et les infrastructures, la conversion électrique doit suivre le procédé',
  'Ces niveaux couvrent notamment les systèmes UPS de forte puissance'
].forEach(text => assert(html.includes(text), `Développement technique absent : ${text}`));
assert((html.match(/class="sol-usecase-top"/g) || []).length === 3, 'Les trois familles doivent être conservées.');
assert((html.match(/class="sol-usecase-top"[\s\S]*?<p>/g) || []).length === 3, 'Chaque famille doit conserver son contenu éditorial.');
['Capacités du réseau de fabricants', 'Puissance jusqu’à', 'Courant continu jusqu’à', 'Fréquences spéciales'].forEach(text => {
  assert(translations.includes(JSON.stringify(text)), `Traduction absente : ${text}`);
});
console.log('Solutions V562: capacités, réserve technique, traductions et retrait du THDi validés.');
