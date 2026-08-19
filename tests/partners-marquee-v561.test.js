const assert = require('assert');
const fs = require('fs');

const html = fs.readFileSync('index.html', 'utf8');
const css = fs.readFileSync('css/pages/index.css', 'utf8');
const section = html.match(/<section class="ime-v172-partners-marquee"[\s\S]*?<\/section>/)?.[0] || '';
const images = [...section.matchAll(/<img src="([^"]+)" alt="([^"]*)"/g)];

assert(section.includes('ime-v172-marquee-wrap'), 'Le bandeau défilant initial est absent.');
assert(section.includes('ime-v172-marquee-track'), 'La piste défilante initiale est absente.');
assert.strictEqual(images.length, 46, 'La piste doit contenir 23 logos et leur duplication.');

const first = images.slice(0, 23).map(match => match[1]);
const duplicate = images.slice(23).map(match => match[1]);
assert.deepStrictEqual(first, duplicate, 'La duplication nécessaire à la boucle continue est incorrecte.');
assert.strictEqual(new Set(first).size, 23, 'Un partenaire est présent en double dans la séquence principale.');

first.forEach(src => assert(fs.existsSync(src), `Logo absent : ${src}`));
assert(css.includes('width:160px;height:64px'), 'Les dimensions initiales 160 × 64 px ont été modifiées.');
assert(css.includes('animation-duration:107.4s'), 'La vitesse constante n’est pas correctement compensée.');

console.log('Partenaires V561 : 23 logos distincts, boucle continue et format 160 × 64 px validés.');
