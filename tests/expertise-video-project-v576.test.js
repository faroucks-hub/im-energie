const assert = require('assert');
const fs = require('fs');

const html = fs.readFileSync('expertise.html', 'utf8');
const translations = fs.readFileSync('js/ime-translations.js', 'utf8');

assert(html.includes('<em>PROJET</em>'));
assert(html.includes('Production industrielle'));
assert(html.includes('Coordination technique, suivi de production et accompagnement du projet.'));
assert(html.includes('Ouvrir la vidéo production industrielle'));
assert(!html.includes('<em>B2B</em>'));
assert(!html.includes('data-video-title="Collaborations industrielles"'));
assert(translations.includes('Industrial production'));

console.log('Vidéo Projet V576 : positionnement et traduction validés.');
