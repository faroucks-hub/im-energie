const assert = require('assert');
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname,'..');
const solutionsCss = fs.readFileSync(path.join(root,'css/pages/solutions-mobile.css'),'utf8');
const contactCss = fs.readFileSync(path.join(root,'css/pages/contact-mobile.css'),'utf8');
const solutionsHtml = fs.readFileSync(path.join(root,'solutions.html'),'utf8');
const contactHtml = fs.readFileSync(path.join(root,'contact.html'),'utf8');

assert(solutionsCss.includes('.sol-usecase{grid-template-columns:minmax(0,1fr)'));
assert(solutionsCss.includes('.sol-diff-grid{grid-template-columns:minmax(0,1fr)'));
assert(contactCss.includes('grid-template-columns:minmax(0,1fr)!important'));
assert(contactCss.includes('width:calc(100% - 24px)!important'));
assert(solutionsHtml.includes('css/pages/solutions-mobile.css?v=5442'));
assert(contactHtml.includes('css/pages/contact-mobile.css?v=5442'));

console.log('Mobile page layout tests passed.');
