const assert = require('assert');
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const catalogue = fs.readFileSync(path.join(root, 'catalogue.js'), 'utf8');
const home = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const homeJs = fs.readFileSync(path.join(root, 'js/index.js'), 'utf8');

assert(catalogue.includes('function imeHandleDatasheet(p)'));
assert(!catalogue.includes('else{imeGeneratePdf(p);}'));
assert(catalogue.includes('content/catalogue/documents/elite-pro-series-fr.pdf'));
assert(catalogue.includes('Ce document n’est pas disponible dans cette langue. Veuillez contacter IM Énergie.'));
assert(catalogue.includes('This document is not available in English. Please contact IM Energie.'));
assert(home.includes('data-ime-fr="content/accueil/documents/catalogue-general-fr.pdf" data-ime-en="content/accueil/documents/catalogue-general-en.pdf"'));
assert(home.includes('data-ime-fr="content/accueil/documents/catalogue-commercial-fr.pdf" data-ime-en="content/accueil/documents/catalogue-commercial-en.pdf"'));
assert(homeJs.includes("function applyHomeDocuments(lang)"));
assert(homeJs.includes("link.classList.add('is-unavailable')"));

const modalStart = catalogue.indexOf('function openProductModal(index)');
const modalEnd = catalogue.indexOf('content.innerHTML = `', modalStart);
const modalSetup = catalogue.slice(modalStart, modalEnd);
assert(
  modalSetup.indexOf('const tr = imeModalTr;') < modalSetup.indexOf('tr("Télécharger la fiche technique")'),
  'La traduction doit être initialisée avant le libellé du document.'
);

console.log('Datasheet availability tests passed.');
