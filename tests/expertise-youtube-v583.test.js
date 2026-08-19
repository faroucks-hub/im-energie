const fs = require('fs');
const assert = require('assert');

const html = fs.readFileSync('expertise.html', 'utf8');
const js = fs.readFileSync('js/expertise.js', 'utf8');

const ids = [
  'z_34ECyeGNI', 'pCFZZrPZZVc',
  'Hvp-CJtxe6k', 'NY_XZ3z0Kcs',
  '_9aB-hIC96k', 'zh-JrBjiQC0',
  'FLzHDT7M-Sg', 'UqH88fTvN20'
];

ids.forEach(id => assert(html.includes(id), `ID YouTube manquant: ${id}`));
assert.strictEqual((html.match(/data-youtube-id-fr=/g) || []).length, 4);
assert.strictEqual((html.match(/data-youtube-id-en=/g) || []).length, 4);
assert(js.includes('https://www.youtube-nocookie.com/embed/'));
assert(js.includes("data-youtube-id-' + lang"));
assert(!js.includes('window.open(youtubeWatchUrl'));
assert(js.includes('referrerpolicy="strict-origin-when-cross-origin"'));
assert(html.includes('<meta name="referrer" content="strict-origin-when-cross-origin">'));
assert(!html.includes('.mp4'));

console.log('V583 YouTube FR/EN: OK');
